import { OpenAPIHono, z } from "@hono/zod-openapi";
import { HTTPException } from "hono/http-exception";
import { authFor } from "@study/auth";

export type Env = Parameters<typeof authFor>[0] & {
  DB: D1Database;
  RESOURCES?: R2Bucket;
  PAPERS?: R2Bucket;
  STREAM?: {video(id:string):{generateToken(options:{expiresAt:number;downloadable:boolean}):Promise<string>}};
  STREAM_CUSTOMER?: string;
  AI?: import("@study/ai").Model;
  AI_MODEL?: string;
  AI_GATEWAY?: string;
  AI_DAILY_BUDGET?: string;
  ADMOB_REWARDED_AD_UNITS?: string;
};
export type App = { Bindings: Env; Variables: { requestId: string } };
export const err = (status: 400 | 401 | 403 | 404 | 409 | 429 | 503, message: string) => new HTTPException(status, { message });
export const id = z.string().min(1).max(100).regex(/^[a-zA-Z0-9_-]+$/);
export const locale = z.enum(["en", "si", "ta"]);
export const params = z.object({ id });
export const requestKey = z.uuid();
export const response = <T extends z.ZodType>(schema: T) => ({ 200: { description: "Successful response", content: { "application/json": { schema } } } });
export const body = <T extends z.ZodType>(schema: T) => ({ required: true as const, content: { "application/json": { schema } } });
export const ok = z.object({ ok: z.boolean() });
export const string = z.string();


export async function session(env: Env, headers: Headers) {
  if (!headers.has("cookie")) return null;
  const result = await authFor(env).api.getSession({ headers });
  if (!result) return null;
  const suspended = await env.DB.prepare("SELECT user_id FROM account_suspension WHERE user_id=?").bind(result.user.id).first();
  if (suspended) throw err(403, "This account is suspended.");
  return result;
}
export async function student(env: Env, headers: Headers) {
  const current = await session(env, headers);
  if (!current) throw err(401, "Sign in to continue.");
  return current.user;
}

export async function pointsStudent(env: Env, headers: Headers) {
  const user = await student(env, headers);
  const expected = headers.get("X-Luma-Account");
  if (expected && expected !== user.id) throw err(401, "Your signed-in account changed.");
  return user;
}

export type Api = OpenAPIHono<App>;
