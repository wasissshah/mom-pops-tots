# ============================================================
#  MPT - upload the "deploy" folder to the hosting over FTP
#  Run it with ftp-upload.bat (double-click).
#  Uses only curl.exe, which is built into Windows 10/11 - nothing to install.
#  Only files that changed since the last successful upload are sent
#  (tracked in ftp-manifest.json). Login details live in ftp-settings.ini.
# ============================================================

$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $root

$settingsFile = Join-Path $root "ftp-settings.ini"
$manifestFile = Join-Path $root "ftp-manifest.json"
$deployDir = Join-Path $root "deploy"
$batchSize = 40   # files per curl call
$parallel = 4     # files uploaded at the same time inside each call (most shared hosts allow 4-8 FTP connections)
$attempts = 4     # tries per batch before giving up (the server sometimes aborts a transfer with 421/451)

function Fail($msg) {
    Write-Host ""
    Write-Host "FAILED - $msg" -ForegroundColor Red
    exit 1
}

# ---- 1. settings file (created on first run) ----
if (-not (Test-Path $settingsFile)) {
    @"
# FTP login for the hosting. Fill in the values, save, then run ftp-upload.bat again.
# This file stays on your computer only (it is in .gitignore).

# ftpes = FTP with TLS encryption (recommended), ftp = plain FTP
PROTOCOL=ftpes
HOST=
PORT=21
USERNAME=
PASSWORD=

# Folder of the app on the server, as the FTP account sees it.
# If your FTP account opens in /home/momspopstots, this is usually /public_html/uat.momspopstots.com
REMOTE_PATH=/public_html/uat.momspopstots.com

# Set to yes only if the upload fails with a certificate error (common on shared hosting)
ALLOW_INVALID_CERT=no
"@ | Set-Content -Path $settingsFile -Encoding UTF8
    Write-Host "Created ftp-settings.ini - fill in your FTP details, save it, then run ftp-upload.bat again." -ForegroundColor Yellow
    Start-Process notepad.exe $settingsFile
    exit 1
}

$cfg = @{}
foreach ($line in Get-Content $settingsFile) {
    $t = $line.Trim()
    if ($t -eq "" -or $t.StartsWith("#")) { continue }
    $i = $t.IndexOf("=")
    if ($i -gt 0) { $cfg[$t.Substring(0, $i).Trim().ToUpper()] = $t.Substring($i + 1).Trim() }
}
foreach ($key in "PROTOCOL", "HOST", "USERNAME", "PASSWORD", "REMOTE_PATH") {
    if (-not $cfg[$key]) { Start-Process notepad.exe $settingsFile; Fail "$key is empty in ftp-settings.ini." }
}
$protocol = $cfg["PROTOCOL"].ToLower()
if ($protocol -notin "ftp", "ftpes") { Fail "PROTOCOL must be ftp or ftpes." }
$port = if ($cfg["PORT"]) { $cfg["PORT"] } else { "21" }
$remote = "/" + $cfg["REMOTE_PATH"].Trim("/")

# ---- 2. checks ----
if (-not (Test-Path (Join-Path $deployDir "server.js"))) {
    Fail "the deploy folder is missing or incomplete. Run build-deploy.bat first."
}
$curl = Join-Path $env:SystemRoot "System32\curl.exe"
if (-not (Test-Path $curl)) { Fail "curl.exe was not found (it ships with Windows 10 version 1803 and later)." }

# ---- 3. work out which files changed since the last upload ----
$manifest = @{}
if (Test-Path $manifestFile) {
    (Get-Content $manifestFile -Raw | ConvertFrom-Json).PSObject.Properties | ForEach-Object { $manifest[$_.Name] = $_.Value }
}
# a different server or folder means a fresh upload
$target = "$($cfg['HOST'])$remote"
if ($manifest["__target"] -ne $target) { $manifest = @{ "__target" = $target } }

Write-Host "Checking which files changed..." -ForegroundColor Cyan
$sha = [System.Security.Cryptography.SHA1]::Create()
$files = Get-ChildItem $deployDir -Recurse -Force -File
$changed = @()
foreach ($f in $files) {
    $rel = $f.FullName.Substring($deployDir.Length + 1).Replace("\", "/")
    $stream = [System.IO.File]::OpenRead($f.FullName)
    try { $hash = [BitConverter]::ToString($sha.ComputeHash($stream)) } finally { $stream.Dispose() }
    if ($manifest[$rel] -ne $hash) { $changed += [pscustomobject]@{ Rel = $rel; Path = $f.FullName; Hash = $hash } }
}
Write-Host "$($changed.Count) of $($files.Count) files to upload."

# ---- 4. upload in batches with curl ----
function Esc($s) { $s.Replace("\", "\\").Replace('"', '\"') }                     # value inside a curl config file
function UrlPath($p) { ($p.Split("/") | ForEach-Object { [Uri]::EscapeDataString($_) }) -join "/" }

$baseUrl = "ftp://$($cfg['HOST']):$port" + (UrlPath $remote)
$common = @(
    "user = `"$(Esc ($cfg['USERNAME'] + ':' + $cfg['PASSWORD']))`"",
    "ftp-create-dirs",
    "globoff",
    "silent",
    "show-error",
    "fail-early",
    "connect-timeout = 30",
    "parallel",
    "parallel-max = $parallel",
    # curl itself retries a single file on temporary FTP errors (4xx such as 451) and timeouts
    "retry = 3",
    "retry-delay = 3",
    "retry-connrefused"
)
if ($protocol -eq "ftpes") { $common += "ssl-reqd" }
if ($cfg["ALLOW_INVALID_CERT"] -eq "yes") { $common += "insecure" }

function Save-Manifest {
    $manifest | ConvertTo-Json -Depth 2 | Set-Content -Path $manifestFile -Encoding UTF8
}

function Invoke-CurlBatch($items) {
    $lines = $common.Clone()
    foreach ($it in $items) {
        $lines += "upload-file = `"$(Esc ($it.Path.Replace('\', '/')))`""
        $lines += "url = `"$(Esc ($baseUrl + '/' + (UrlPath $it.Rel)))`""
    }
    $configFile = Join-Path $env:TEMP ("mpt-ftp-" + [guid]::NewGuid().ToString("N") + ".txt")
    try {
        $lines | Set-Content -Path $configFile -Encoding ASCII
        & $curl -K $configFile
        return $LASTEXITCODE
    } finally {
        Remove-Item $configFile -Force -ErrorAction SilentlyContinue # holds the password
    }
}

$done = 0
for ($i = 0; $i -lt $changed.Count; $i += $batchSize) {
    $batch = @($changed[$i..([Math]::Min($i + $batchSize, $changed.Count) - 1)])
    $code = 1
    for ($try = 1; $try -le $attempts; $try++) {
        $code = Invoke-CurlBatch $batch
        if ($code -eq 0 -or $code -in 6, 7, 60, 67) { break } # success, or an error a retry cannot fix
        Write-Host "  server interrupted the upload (curl error $code), retrying in 5 seconds ($try/$attempts)..." -ForegroundColor Yellow
        Start-Sleep -Seconds 5
    }
    if ($code -ne 0) {
        Save-Manifest # keep what already went up, so a re-run continues from here
        if ($code -eq 60) { Fail "the server's TLS certificate is not trusted (normal on shared hosting). Set ALLOW_INVALID_CERT=yes in ftp-settings.ini, save, and run again." }
        if ($code -eq 67) { Fail "login refused. Check USERNAME and PASSWORD in ftp-settings.ini." }
        if ($code -in 6, 7) { Fail "could not reach the FTP server. Check HOST and PORT in ftp-settings.ini and your internet connection." }
        if ($code -eq 18) { Fail "the server kept aborting transfers (error 451). Wait a minute and run again - it continues where it stopped. If it keeps happening, check the hosting disk quota is not full." }
        Fail "upload stopped (curl error $code). Check the FTP details in ftp-settings.ini, then run again - it continues where it stopped."
    }
    foreach ($it in $batch) { $manifest[$it.Rel] = $it.Hash }
    $done += $batch.Count
    Write-Host ("  uploaded {0} / {1}" -f $done, $changed.Count)
}
Save-Manifest

# ---- 5. restart the Node app: upload tmp/restart.txt ----
$restartFile = Join-Path $env:TEMP "restart.txt"
Set-Content -Path $restartFile -Value (Get-Date -Format o) -Encoding ASCII
$code = Invoke-CurlBatch @([pscustomobject]@{ Rel = "tmp/restart.txt"; Path = $restartFile })
if ($code -ne 0) { Fail "files uploaded, but restarting the app failed (curl error $code). Touch tmp/restart.txt on the server by hand." }

Write-Host ""
Write-Host "============================================================" -ForegroundColor Green
Write-Host " DONE. $done file(s) uploaded and the app was told to restart." -ForegroundColor Green
Write-Host " Open https://uat.momspopstots.com to check." -ForegroundColor Green
Write-Host "============================================================" -ForegroundColor Green

# ---- 6. save the source code to GitHub: git add, commit, push origin main ----
# node_modules, deploy, ss and *.zip are left out by .gitignore. A git problem never undoes the upload above.
Write-Host ""
Write-Host "Saving the code to GitHub..." -ForegroundColor Cyan
Push-Location $PSScriptRoot
try {
    git add -A
    $staged = @(git diff --cached --name-only)
    if ($staged.Count -eq 0) {
        Write-Host "  nothing new to commit." -ForegroundColor Yellow
    } else {
        # message: date/time, how many files, and the first few file names
        $names = ($staged | Select-Object -First 5 | ForEach-Object { Split-Path $_ -Leaf }) -join ", "
        if ($staged.Count -gt 5) { $names += ", +$($staged.Count - 5) more" }
        $msg = "Deploy {0}: {1} file(s) - {2}" -f (Get-Date -Format "yyyy-MM-dd HH:mm"), $staged.Count, $names
        git commit -q -m $msg
        if ($LASTEXITCODE -ne 0) { throw "git commit failed" }
        Write-Host "  committed: $msg"
    }
    git push origin main
    if ($LASTEXITCODE -ne 0) { throw "git push failed (check your internet / GitHub login, then run: git push origin main)" }
    Write-Host "  pushed to origin main." -ForegroundColor Green
} catch {
    Write-Host "  GitHub step skipped: $_" -ForegroundColor Yellow
} finally {
    Pop-Location
}
exit 0
