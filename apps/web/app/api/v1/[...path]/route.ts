import { getCloudflareContext } from "@opennextjs/cloudflare";

export const dynamic = "force-dynamic";

type ApiBinding = { fetch(request: Request): Promise<Response> };

async function proxy(request: Request) {
  const url = new URL(request.url);
  const configuredOrigin = process.env.APP_ORIGIN;
  if (request.method !== "GET") {
    const origin = request.headers.get("origin");
    if (origin !== (configuredOrigin ?? url.origin)) {
      return Response.json({ error: "This request must come from the study app." }, { status: 403 });
    }
  }
  const headers = new Headers(request.headers);
  headers.delete("host");
  const requestBody = request.body ? { body: request.body, duplex: "half" } : {};
  const init = { method: request.method, headers, redirect: "manual" as const, ...requestBody };
  try {
    let binding: ApiBinding | undefined;
    try {
      const { env } = getCloudflareContext();
      binding = (env as { API?: ApiBinding }).API;
    } catch {
      // The plain Next.js development server uses the local Wrangler API URL.
    }
    if (binding) return await binding.fetch(new Request(`${configuredOrigin ?? url.origin}${url.pathname}${url.search}`, init));
    const localApi = process.env.STUDY_LOCAL_API ?? (process.env.NODE_ENV === "development" ? "http://127.0.0.1:8787" : undefined);
    if (localApi) {
      headers.set("cf-connecting-ip", "127.0.0.1");
      return await fetch(new URL(url.pathname + url.search, localApi), { ...init, cache: "no-store" });
    }
  } catch {
    return Response.json({ error: "The learning service is temporarily unavailable." }, { status: 503 });
  }
  return Response.json({ error: "The learning service is unavailable." }, { status: 503 });
}

export { proxy as GET, proxy as POST, proxy as PUT, proxy as PATCH, proxy as DELETE };
