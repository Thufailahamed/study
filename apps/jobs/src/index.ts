export interface Env {
  DB?: D1Database;
}

export interface JobMessage {
  kind: "sync_mock_windows" | "cleanup_expired_auth";
  triggeredAt?: string;
}

async function syncMockWindows(db: D1Database, nowIso: string) {
  await db.batch([
    db.prepare("UPDATE mock_exam SET status='live' WHERE status='scheduled' AND starts_at <= ? AND ends_at > ?").bind(nowIso, nowIso),
    db.prepare("UPDATE mock_exam SET status='ended' WHERE status IN ('scheduled','live') AND ends_at <= ?").bind(nowIso),
  ]);
}

async function cleanupExpiredAuth(db: D1Database, nowIso: string) {
  await db.batch([
    db.prepare("DELETE FROM session WHERE expiresAt < ?").bind(nowIso),
    db.prepare("DELETE FROM verification WHERE expiresAt < ?").bind(nowIso),
  ]);
}

const worker = {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    if (url.pathname === "/health") {
      return Response.json({ status: "ok", dbBound: Boolean(env.DB) });
    }
    return new Response(null, { status: 404 });
  },

  async scheduled(_controller: ScheduledController, env: Env): Promise<void> {
    if (!env.DB) return;
    const nowIso = new Date().toISOString();
    await syncMockWindows(env.DB, nowIso);
    await cleanupExpiredAuth(env.DB, nowIso);
  },

  async queue(batch: MessageBatch<JobMessage>, env: Env): Promise<void> {
    if (!env.DB) {
      batch.ackAll();
      return;
    }
    const nowIso = new Date().toISOString();
    for (const message of batch.messages) {
      try {
        if (message.body.kind === "sync_mock_windows") {
          await syncMockWindows(env.DB, nowIso);
        } else if (message.body.kind === "cleanup_expired_auth") {
          await cleanupExpiredAuth(env.DB, nowIso);
        }
        message.ack();
      } catch {
        message.retry();
      }
    }
  },
} satisfies ExportedHandler<Env, JobMessage>;

export default worker;
