# Deployment

| Environment | Operation |
| --- | --- |
| Local | `pnpm setup` and `pnpm dev`. Wrangler emulates the single D1 database. |
| Preview | Build OpenNext and run with the API Worker registered in the same local Wrangler process. |
| Staging | Allocate separate account resources, bind a staging D1 and API service, and use staging-only secrets. Requires provisioning. |
| Production | Separate account resources, reviewed migrations, configured auth and external providers, verified content, release approval and recovery rehearsal. Requires provisioning. |

Run the Hono and jobs Wrangler builds and the OpenNext build before provisioning. The checked-in database identifier belongs to local simulation. Use environment-specific configuration files and actual binding identifiers for authorized remote setup. Configure the API Worker as a private service and expose only the web Worker. Keep D1 and optional AI bindings on the API.

Set `APP_ORIGIN` consistently on both Workers to the true HTTPS web origin. Set a strong `BETTER_AUTH_SECRET`, provider secrets, Turnstile and mail service configuration on the API. Set `NEXT_PUBLIC_SITE_URL` and optionally `NEXT_PUBLIC_APP_NAME` at web build time. The mail interface expects a bearer-authenticated POST receiving `{to, template, url}`. Use a provider adapter or service you operate. The web production Turnstile, password recovery and verification flows still require release work. Remote editorial access is unavailable until privileged session assurance has been implemented.

For eligible deployments configure `AI` binding, `AI_MODEL`, `AI_GATEWAY` and a positive `AI_DAILY_BUDGET` with a JSON-mode-compatible model. Keep gateway logging and caching disabled for private input. See the [Workers AI integration](https://developers.cloudflare.com/ai-gateway/usage/providers/workersai/) and [OpenNext adapter](https://developers.cloudflare.com/workers/framework-guides/web-apps/opennext/).

Use additive migrations, back up before schema changes and verify a preview migration on a database copy. Roll back a Worker version only if it remains compatible with the deployed schema. CI runs local builds and tests. No deployment credentials or remote infrastructure have been configured.

## Local Cloudflare runtime preview

After `pnpm setup`, build the frontend with `pnpm --filter @study/web build:worker`. Run the following from `apps/web` with port 3000 free for authentication checks.

```sh
pnpm exec wrangler dev -c wrangler.jsonc -c ../api/wrangler.jsonc --ip 127.0.0.1 --port 3000 --persist-to ../api/.wrangler/state
```

The first config serves the app and the secondary Worker supplies the private API service binding. See [Cloudflare’s local multi-Worker guide](https://developers.cloudflare.com/workers/local-development/multi-workers/).

For document delivery, bind a private R2 bucket as `RESOURCES`, record the approved content type and access, and verify attribution at publication. Local setup uploads one original demonstration document into the Wrangler R2 simulator. For video, configure the native `STREAM` binding and `STREAM_CUSTOMER` customer code and set the source video to require signed URLs. Current playback is for registered users and issues 30-minute tokens without downloads. Provisioning, publisher upload validation, paid entitlements, playback metering and live playback tests remain pending. See [Cloudflare’s signed Stream playback guide](https://developers.cloudflare.com/stream/viewing-videos/securing-your-stream/).
