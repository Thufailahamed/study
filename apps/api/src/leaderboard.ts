import { createRoute, z } from "@hono/zod-openapi";
import { type Api, body, err, ok, params, pointsStudent, response } from "./http";

import { adUnits } from "./ad-rewards";

const security = [{ cookie: [] }];
const today = "date('now', '+05:30')";
const weekStart = "date('now', '+05:30', '-6 days', 'weekday 1')";
const awarded = z.object({ points: z.number().int().nonnegative() });
const trackedAction = z.enum(["daily_visit", "paper_download", "lesson_complete"]);
const action = z.enum([...trackedAction.options, "rewarded_ad"]);
const entry = z.object({ rank: z.number(), alias: z.string(), points: z.number(), isYou: z.boolean() });

type Action = z.infer<typeof action>;

export function recordPoints(db: D1Database, user: string, action: z.infer<typeof trackedAction>, key: string) {
  // Use the server calendar and award only against an action the server observed.
  const source = {
    daily_visit: `SELECT ${today} AS subject_key, ${today} AS day FROM input`,
    paper_download: `SELECT paper_id, date(served_at, '+05:30') FROM input
      JOIN paper_download_receipt ON user_id = input.owner AND paper_id = input.key AND claimed = 0`,
    lesson_complete: `SELECT input.key, ${today} FROM input WHERE NOT EXISTS (
      SELECT 1 FROM lesson_progress WHERE user_id = input.owner AND lesson_id = input.key
    )`,
  }[action];
  return db.prepare(`
    WITH input(owner, action, key) AS (VALUES (?, ?, ?)),
      qualifying(subject_key, day) AS (${source})
    INSERT INTO point_event(user_id, action, subject_key, points, earned_day)
    SELECT input.owner, rule.action, qualifying.subject_key, rule.points, qualifying.day
    FROM input JOIN point_rule rule ON rule.action = input.action CROSS JOIN qualifying
    WHERE (
      SELECT COUNT(*) FROM point_event
      WHERE user_id = input.owner AND action = input.action AND earned_day = qualifying.day
    ) < rule.daily_limit
    ON CONFLICT(user_id, action, subject_key) DO NOTHING
    RETURNING points
  `).bind(user, action, key);
}

export function registerLeaderboard(api: Api) {
  api.openapi(createRoute({ method: "post", path: "/points/daily-visit", security, responses: response(awarded) }), async (c) => {
    const user = await pointsStudent(c.env, c.req.raw.headers);
    const award = await recordPoints(c.env.DB, user.id, "daily_visit", "").first<{ points: number }>();
    return c.json({ points: award?.points ?? 0 }, 200);
  });

  api.openapi(createRoute({ method: "post", path: "/points/papers/{id}", security, request: { params }, responses: response(awarded) }), async (c) => {
    const user = await pointsStudent(c.env, c.req.raw.headers);
    const paper = c.req.valid("param").id;
    const db = c.env.DB;
    const [receipt, award] = await db.batch<{ points: number }>([
      db.prepare("SELECT 0 AS points FROM paper_download_receipt WHERE user_id = ? AND paper_id = ?").bind(user.id, paper),
      recordPoints(db, user.id, "paper_download", paper),
      db.prepare("UPDATE paper_download_receipt SET claimed = 1 WHERE user_id = ? AND paper_id = ? AND claimed = 0").bind(user.id, paper),
    ]);
    if (!receipt.results.length) throw err(409, "The paper download could not be verified.");
    return c.json({ points: award.results[0]?.points ?? 0 }, 200);
  });

  api.openapi(createRoute({ method: "get", path: "/points", security, responses: response(z.object({
    total: z.number(), weekPoints: z.number(), alias: z.string().nullable(), visible: z.boolean(),
    rules: z.array(z.object({ action, points: z.number(), dailyLimit: z.number().nullable() })),
    adRewards: z.object({ enabled: z.boolean() }),
    activity: z.array(z.object({ action, points: z.number(), day: z.string() })),
    daily: z.array(z.object({ day: z.string(), points: z.number() })),
  })) }), async (c) => {
    const user = await pointsStudent(c.env, c.req.raw.headers);
    const db = c.env.DB;
    const [summary, activity, rules, daily] = await Promise.all([
      db.prepare(`
        SELECT COALESCE((SELECT points FROM leaderboard_score WHERE period = 'all' AND user_id = ?1), 0) AS total,
          COALESCE((SELECT points FROM leaderboard_score WHERE period = ${weekStart} AND user_id = ?1), 0) AS weekPoints,
          (SELECT alias FROM leaderboard_profile WHERE user_id = ?1) AS alias,
          COALESCE((SELECT visible FROM leaderboard_profile WHERE user_id = ?1), 0) AS visible
      `).bind(user.id).first<{ total: number; weekPoints: number; alias: string | null; visible: number }>(),
      db.prepare(`
        SELECT action, points, earned_day AS day FROM point_event WHERE user_id = ?
        ORDER BY created_at DESC, action, subject_key LIMIT 20
      `).bind(user.id).all<{ action: Action; points: number; day: string }>(),
      db.prepare(`
        SELECT action, points, CASE WHEN action != 'rewarded_ad' THEN daily_limit END AS dailyLimit
        FROM point_rule ORDER BY rowid
      `).all<{ action: Action; points: number; dailyLimit: number | null }>(),
      db.prepare(`
        SELECT earned_day AS day, SUM(points) AS points FROM point_event
        WHERE user_id = ? AND earned_day >= date(${today}, '-13 days')
        GROUP BY earned_day ORDER BY earned_day
      `).bind(user.id).all<{ day: string; points: number }>(),
    ]);
    const { total = 0, weekPoints = 0, alias = null, visible = 0 } = summary ?? {};
    return c.json({
      total, weekPoints, alias, visible: Boolean(visible), activity: activity.results,
      daily: daily.results,
      rules: rules.results, adRewards: { enabled: adUnits(c.env).length > 0 },
    }, 200);
  });

  api.openapi(createRoute({ method: "put", path: "/leaderboard/visibility", security,
    request: { body: body(z.object({ visible: z.boolean() })) }, responses: response(ok) }), async (c) => {
    const user = await pointsStudent(c.env, c.req.raw.headers);
    const { visible } = c.req.valid("json");
    await c.env.DB.prepare(`
      INSERT INTO leaderboard_profile(user_id, visible) VALUES (?, ?)
      ON CONFLICT(user_id) DO UPDATE SET visible = excluded.visible
    `).bind(user.id, Number(visible)).run();
    return c.json({ ok: true }, 200);
  });

  api.openapi(createRoute({ method: "get", path: "/leaderboard", security,
    request: { query: z.object({ period: z.enum(["week", "all"]).default("week") }) },
    responses: response(z.object({ entries: z.array(entry), you: entry.nullable(), participants: z.number() })) }), async (c) => {
    const user = await pointsStudent(c.env, c.req.raw.headers);
    const { period } = c.req.valid("query");
    const { results } = await c.env.DB.prepare(`
      WITH standings AS (
        SELECT RANK() OVER (ORDER BY s.points DESC) AS rank, p.alias, s.points, s.user_id = ? AS isYou
        FROM leaderboard_score s
        JOIN leaderboard_profile p ON p.user_id = s.user_id AND p.visible = 1
        WHERE s.period = CASE WHEN ? = 'all' THEN 'all' ELSE ${weekStart} END
          AND NOT EXISTS (SELECT 1 FROM account_suspension WHERE user_id = s.user_id)
      ), top AS (
        SELECT * FROM standings ORDER BY rank, alias LIMIT 50
      )
      SELECT *, 1 AS listed, (SELECT COUNT(*) FROM standings) AS participants FROM top
      UNION ALL
      SELECT *, 0 AS listed, (SELECT COUNT(*) FROM standings) AS participants FROM standings WHERE isYou = 1 AND alias NOT IN (SELECT alias FROM top)
      ORDER BY rank, alias
    `).bind(user.id, period).all<{
      rank: number; alias: string; points: number; isYou: number; listed: number; participants: number;
    }>();
    const toEntry = ({ rank, alias, points, isYou }: typeof results[number]) => ({ rank, alias, points, isYou: Boolean(isYou) });
    const you = results.find((row) => row.isYou);
    return c.json({
      entries: results.filter((row) => row.listed).map(toEntry), you: you ? toEntry(you) : null,
      participants: results[0]?.participants ?? 0,
    }, 200);
  });
}
