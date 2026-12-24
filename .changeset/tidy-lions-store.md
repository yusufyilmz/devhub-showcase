---
"@mystudio/services": minor
---

Add `@mystudio/services/storage` (safe local and session storage, versioned Zustand persistence and an account preference session) and `@mystudio/services/user` (`createUserStore`, a per-app display cache of the signed-in user). The host passes the app name, version and event name. `zustand` is a new optional peer dependency.
