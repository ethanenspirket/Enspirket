# Contributing

## Code style
- TypeScript strict, readable names, early returns
- Avoid unnecessary try/catch; add meaningful error handling
- Keep comments focused on non-obvious rationale

## Branching and commits
- Branch from `main`: `feat/*`, `fix/*`, `docs/*`
- Conventional commit style (recommended): `feat:`, `fix:`, `docs:`, `refactor:`

## Pull requests
- Keep PRs focused and small
- Include tests or E2E updates where applicable
- Describe changes and any migration steps

## Testing
- Run `npm run build` to ensure production build
- Run `npm run test:e2e` for end-to-end tests (Chromium default)


