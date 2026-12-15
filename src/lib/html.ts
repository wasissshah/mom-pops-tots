// Helpers for rich-text (HTML) fields sent by the CMS/API.

// true when the string contains HTML tags or entities
export function hasHtml(text: string): boolean {
  return /<\/?[a-z][\s\S]*?>|&[a-z#0-9]+;/i.test(text);
}

// Light sanitizer: removes scripts/embeds, inline event handlers and javascript: urls
export function sanitizeHtml(html: string): string {
  return html
    .replace(/<(script|style|iframe|object|embed|form|input|button|textarea|select|meta|link)\b[\s\S]*?(<\/\1>|\/?>)/gi, "")
    .replace(/\son[a-z]+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, "")
    .replace(/\s(href|src)\s*=\s*("|')?\s*(javascript|vbscript|data):[^"'\s>]*\2?/gi, "");
}
