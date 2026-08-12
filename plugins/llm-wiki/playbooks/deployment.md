# Deployment

Status: draft

Before deploy, link the release to an immutable commit or artifact, confirm migrations and rollback behavior, and check required environment variable names without printing values.

1. Put the release behind a staging or maintenance boundary.
2. Apply backward-compatible migrations first.
3. Start the new version and wait for health checks.
4. Run smoke tests against the public contract and critical write path.
5. Shift traffic gradually when supported.
6. Record release ID, time, operator, result, and follow-up work.

Rollback application code to the last known-good immutable artifact. Handle destructive database recovery through its documented procedure instead of an automatic code rollback.
