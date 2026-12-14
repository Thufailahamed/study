import { createPublicKey, verify, type KeyObject } from "node:crypto";
import { createRoute, z } from "@hono/zod-openapi";
import { type Api, type Env, body, err, ok, pointsStudent, response } from "./http";

const unitId = /^ca-app-pub-\d+\/(\d+)$/;
const keyUrl = "https://www.gstatic.com/admob/reward/verifier-keys.json";
const keysSchema = z.object({ keys: z.array(z.object({ keyId: z.number().int(), pem: z.string() })).min(1) });
const security = [{ cookie: [] }];
const ticketId = z.uuid();
const ticketLifetime = 65 * 60;

let keys = new Map<number, KeyObject>();
let refreshedAt = 0;
let refresh: Promise<void> | undefined;

export function adUnits(env: Env) {
  return (env.ADMOB_REWARDED_AD_UNITS ?? "").split(",").map((unit) => unit.trim()).filter((unit) => unitId.test(unit) && !unit.startsWith("ca-app-pub-3940256099942544/"));
}

async function googleKey(id: number) {
  const age = Date.now() - refreshedAt;
  if (age >= 60 * 60_000 || (!keys.has(id) && age >= 30_000)) {
    refresh ??= (async () => {
      const res = await fetch(keyUrl, { signal: AbortSignal.timeout(3500) });
      if (!res.ok) throw new Error("AdMob keys unavailable");
      const payload = keysSchema.parse(await res.json());
      keys = new Map(payload.keys.map(({ keyId, pem }) => [keyId, createPublicKey(pem)]));
      refreshedAt = Date.now();
    })().finally(() => { refresh = undefined; });
    try {
      await refresh;
    } catch {
      throw err(503, "Ad verification is temporarily unavailable.");
    }
  }
  return keys.get(id);
}

export async function verifyAdMobCallback(url: string) {
  const raw = new URL(url).search.slice(1);
  // Match the AdMob verifier: keep the field order and decode the signed prefix once.
  const suffix = /&signature=([A-Za-z0-9_%-]+={0,2})&key_id=(\d{1,12})$/.exec(raw);
  if (!suffix || raw.length > 4096) throw err(400, "Invalid AdMob callback.");
  const encoded = raw.slice(0, suffix.index);
  // Keep the verified and parsed field boundaries identical.
  if (/%(?:26|3d)/i.test(encoded)) throw err(400, "Invalid AdMob callback.");
  let signed: string;
  try {
    signed = decodeURIComponent(encoded);
  } catch {
    throw err(400, "Invalid AdMob encoding.");
  }
  const params = new URLSearchParams(encoded);
  for (const field of ["custom_data", "transaction_id", "ad_unit"]) {
    if (params.getAll(field).length > 1) throw err(400, "Invalid AdMob callback.");
  }
  const signature = new URLSearchParams(suffix[0].slice(1)).get("signature") ?? "";
  if (!/^[A-Za-z0-9_-]{80,110}={0,2}$/.test(signature)) throw err(400, "Invalid AdMob signature.");
  const key = await googleKey(Number(suffix[2]));
  if (!key || !verify("sha256", Buffer.from(signed), key, Buffer.from(signature, "base64url"))) {
    throw err(403, "Invalid AdMob signature.");
  }
  return params;
}

export function registerAdRewards(api: Api) {
  api.openapi(createRoute({ method: "post", path: "/points/rewarded-ads", security,
    request: { body: body(z.object({ adUnit: z.string().max(100).regex(unitId) })) },
    responses: response(z.object({ ticket: ticketId.nullable() })),
  }), async (c) => {
    const user = await pointsStudent(c.env, c.req.raw.headers);
    const { adUnit } = c.req.valid("json");
    if (!adUnits(c.env).includes(adUnit)) return c.json({ ticket: null }, 200);
    const ticket = crypto.randomUUID();
    const db = c.env.DB;
    await db.batch([
      db.prepare(`DELETE FROM rewarded_ad_ticket WHERE id IN (
        SELECT id FROM rewarded_ad_ticket WHERE expires_at < unixepoch() - 172800 ORDER BY expires_at LIMIT 50
      )`),
      db.prepare("INSERT INTO rewarded_ad_ticket(id, user_id, ad_unit, expires_at) VALUES (?, ?, ?, unixepoch() + ?)")
        .bind(ticket, user.id, unitId.exec(adUnit)![1], ticketLifetime),
    ]);
    return c.json({ ticket }, 200);
  });

  api.openapi(createRoute({ method: "get", path: "/points/rewarded-ads/{id}", security,
    request: { params: z.object({ id: ticketId }) },
    responses: response(z.object({ status: z.enum(["pending", "verified", "expired"]), points: z.number() })),
  }), async (c) => {
    const user = await pointsStudent(c.env, c.req.raw.headers);
    const ticket = c.req.valid("param").id;
    const result = await c.env.DB.prepare(`
      SELECT CASE WHEN t.transaction_id IS NOT NULL THEN 'verified'
        WHEN t.expires_at >= unixepoch() THEN 'pending' ELSE 'expired' END AS status,
        COALESCE(p.points, 0) AS points
      FROM rewarded_ad_ticket t LEFT JOIN point_event p
        ON p.user_id = t.user_id AND p.subject_key = t.id AND p.action = 'rewarded_ad'
      WHERE t.id = ? AND t.user_id = ?
    `).bind(ticket, user.id).first<{ status: "pending" | "verified" | "expired"; points: number }>();
    if (!result) throw err(404, "Ad reward not found.");
    return c.json(result, 200);
  });

  api.openapi(createRoute({ method: "get", path: "/ads/admob/reward", responses: response(ok) }), async (c) => {
    const params = await verifyAdMobCallback(c.req.url);
    const ticket = ticketId.safeParse(params.get("custom_data"));
    const unit = params.get("ad_unit");
    if (!ticket.success || !adUnits(c.env).some((ad) => unitId.exec(ad)?.[1] === unit)) {
      return c.json({ ok: true }, 200);
    }
    const transaction = params.get("transaction_id")?.toLowerCase();
    if (!transaction || !/^[a-f0-9]{1,128}$/.test(transaction)) throw err(400, "Invalid AdMob transaction.");
    await c.env.DB.prepare(`
      UPDATE rewarded_ad_ticket SET transaction_id = ?
      WHERE id = ? AND ad_unit = ? AND expires_at >= unixepoch() AND transaction_id IS NULL
        AND NOT EXISTS (SELECT 1 FROM rewarded_ad_ticket WHERE transaction_id = ?)
    `).bind(transaction, ticket.data, unit, transaction).run();
    return c.json({ ok: true }, 200);
  });
}
