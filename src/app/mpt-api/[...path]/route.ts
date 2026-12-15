import { NextRequest } from "next/server";

// Server-side proxy: the browser calls /mpt-api/..., this route calls the real API
// with the Bearer token (same as Postman). No CORS, and the token never reaches the browser.
const UPSTREAM = process.env.API_URL ?? "https://uatadmin.momspopstots.com";
const TOKEN = process.env.API_TOKEN ?? "";

type Ctx = { params: Promise<{ path: string[] }> };

async function forward(req: NextRequest, ctx: Ctx, withBody: boolean) {
  const { path } = await ctx.params;
  const url = `${UPSTREAM}/${path.join("/")}${req.nextUrl.search}`;

  const headers: Record<string, string> = { Accept: "application/json", Authorization: `Bearer ${TOKEN}` };
  const contentType = req.headers.get("content-type");
  if (withBody && contentType) headers["Content-Type"] = contentType;

  const body = withBody ? await req.text() : undefined;

  // The API host is sometimes slow to accept a connection (Node gives up after 10s), so a timed-out
  // connect is retried before failing. Only the connect is retried, never a request that was sent.
  let res: Response | undefined;
  for (let attempt = 1; attempt <= 3 && !res; attempt++) {
    try {
      res = await fetch(url, { method: req.method, headers, body, cache: "no-store" });
    } catch (err) {
      const code = (err as { cause?: { code?: string } }).cause?.code;
      if (code !== "UND_ERR_CONNECT_TIMEOUT" || attempt === 3) {
        console.log(`[mpt-api] ${req.method} /${path.join("/")} failed (${code ?? err})`);
        return Response.json(
          { error: { code: "upstream_unreachable", message: "The API server could not be reached. Please try again." } },
          { status: 504 },
        );
      }
    }
  }
  if (!res) return Response.json({ error: { code: "upstream_unreachable", message: "The API server could not be reached." } }, { status: 504 });

  // pass the status through as is (201 created, 422 validation errors, ...)
  return new Response(await res.text(), {
    status: res.status,
    headers: { "Content-Type": res.headers.get("content-type") ?? "application/json" },
  });
}

export const GET = (req: NextRequest, ctx: Ctx) => forward(req, ctx, false);
export const POST = (req: NextRequest, ctx: Ctx) => forward(req, ctx, true);
