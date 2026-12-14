import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const dynamic = "force-dynamic";

export async function GET(request:Request,{params}:{params:Promise<{paper:string}>}) {
  const host = request.headers.get("host") ?? "";
  const {paper} = await params;
  if (process.env.NODE_ENV !== "development" ||
    !/^al-chemistry-en-202[0-6]$/.test(paper) ||
    !/^(?:localhost|127\.0\.0\.1)(?::\d+)?$/.test(host) ||
    request.headers.get("sec-fetch-site") !== "same-origin") {
    return new Response(null,{status:404});
  }
  try {
    const pdf = await readFile(join(process.cwd(),".local-papers",`${paper}.pdf`));
    return new Response(new Uint8Array(pdf),{headers:{
      "Content-Type":"application/pdf",
      "Cache-Control":"no-store",
    }});
  } catch {
    return new Response(null,{status:404});
  }
}
