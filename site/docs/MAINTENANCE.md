# Maintenance Procedures

## Routine tasks
- Dependencies: Review and update monthly (`npm outdated`, `npm audit` in dev only).
- Database:
  - Run pending Prisma migrations on deploy (`prisma migrate deploy`).
  - Periodically vacuum/optimize depending on provider.
- Environment variables:
  - Keep `.env.example` current; rotate secrets when staff changes.
- Logs and monitoring:
  - Check Vercel logs for API errors and webhook delivery results.
  - Monitor Stripe dashboard for payment issues.

## Backup strategy
- Database:
  - For Turso/SQLite: enable provider backups or export snapshots on a schedule.
  - Keep at least 7 daily and 4 weekly backups.
- Config and assets:
  - Version control `data/` and `public/` in Git.

## Migrations checklist
- Before deploy:
  - Ensure schema changes are backward compatible with current app version.
  - Generate and commit migration (`prisma migrate dev --name <desc>`).
- Deploy:
  - `prisma migrate deploy` runs in the build step.
- Rollback:
  - Revert commit and redeploy; restore DB from latest backup if needed.

## Secret rotation
- Rotate `AUTH_COOKIE_SECRET`, Stripe keys when necessary.
- Update Vercel environment and redeploy.

## Incident response
- Temporarily disable checkout by setting a maintenance flag (feature toggle pattern) if needed.
- Communicate ETA and status on your status page or site banner.

## Housekeeping
- Remove stale completed orders older than a retention window if policy allows.
- Index review: confirm Prisma indexes align with query patterns.


