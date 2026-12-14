# Security and threat model

The browser is untrusted. The web Worker exposes only the documented same-origin API proxy and the API Worker still independently validates sessions, permissions, account state and resource scope. Public read queries gate publication at each curriculum boundary. Private records derive their owner from the session. Use prepared statements and render authored text as text.

| Surface | Threat | Control / release gate |
| --- | --- | --- |
| Account | Credential stuffing and privilege escalation | Better Auth controls, verified email, Turnstile and edge rate limiting; enforce current-session MFA for privileged production access |
| Learner records | ID guessing or shared cache exposure | Session-derived ownership; private no-store; tests for cross-account isolation |
| Content | Unlicensed publication, stored script or poisoned indexing | Attributed review and immutable versions; validated content blocks; re-check retrieval authorization |
| Exams | Early disclosure and replay | Server-side scoring; immutable question versions; deadline validation; atomic idempotent submissions |
| Integrations | Queue redelivery, forged webhooks, cost abuse | Idempotent keys, provider verification, quotas, cost alarms and dead-letter procedures |
| Minors | Exposure of personal data | Minimize collection, scope guardian views, avoid open messaging, review consent and retention before launch |

Operational response starts by removing affected access, preserving action records, and rotating credentials as necessary. Reconcile state and validate recovery in staging before reopening.
