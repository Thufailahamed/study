# System architecture

The web Worker hosts the responsive App Router shell and public pages. Its same-origin route handler forwards API requests to a dedicated Hono Worker through a service binding. The API owns authorization, academic publication, and learner data. Local Node development forwards to a local Wrangler process. Cloudflare preview exercises the service binding.

D1 stores a shared academic catalogue and learner records. At scale, keep the versioned published catalogue authoritative and partition learner data by stable user shard. Carry immutable catalogue identifiers into learner partitions with explicit validation. Never rely on cross-D1 foreign keys or transactions. R2 stores licensed, immutable resource versions. Stream handles authorized playback. Queue producers use deterministic job IDs, and the jobs Worker acknowledges only after durable completion. Workflows can orchestrate multi-stage ingestion. KV is reserved for derived configuration and caches.

Vectorize is a candidate index, not the authority on visibility. Resolve matches against D1 publication state, syllabus version, locale and access before prompt construction. AI Gateway and Workers AI configuration stays outside learner input. Financial and usage events remain append-only, with D1 transactions for local changes and explicit reconciliation across provider boundaries.

See the [OpenNext adapter](https://developers.cloudflare.com/workers/framework-guides/web-apps/opennext/), [service bindings](https://opennext.js.org/cloudflare/bindings), and [Better Auth Workers guidance](https://better-auth.com/docs/guides/cloudflare).
