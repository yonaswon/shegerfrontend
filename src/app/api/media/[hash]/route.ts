import { gebetaApiBase } from "@/lib/gebeta-api";

const allowedTypes = new Set(["image/jpeg", "image/png", "image/webp"]);

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ hash: string }> },
) {
  const { hash } = await params;
  if (!/^[0-9a-f]{64}$/.test(hash)) {
    return new Response("Not found", { status: 404 });
  }

  let upstream: Response;
  try {
    upstream = await fetch(`${gebetaApiBase()}/public/media/${hash}`, {
      cache: "no-store",
      signal: AbortSignal.timeout(7000),
    });
  } catch {
    return new Response("Image unavailable", { status: 503 });
  }
  if (!upstream.ok) return new Response("Not found", { status: 404 });

  const type = upstream.headers.get("content-type") || "";
  if (!allowedTypes.has(type)) return new Response("Not found", { status: 404 });
  const bytes = await upstream.arrayBuffer();
  if (bytes.byteLength === 0 || bytes.byteLength > 700_000) {
    return new Response("Image unavailable", { status: 502 });
  }
  return new Response(bytes, {
    status: 200,
    headers: {
      "Content-Type": type,
      "Content-Length": String(bytes.byteLength),
      "Cache-Control": "public, max-age=31536000, immutable",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
