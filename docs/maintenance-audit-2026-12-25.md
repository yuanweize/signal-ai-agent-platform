# Maintenance audit — 2026-12-25

Baseline v0.5.0, `4b67ab336f4c7d8427e96a6e32d49e688b3e07af`. The existing feature scope, license files and commercial permissions policy are unchanged.

## Findings and repairs

- npm audit: **19 → 0** findings, including one critical and five high at baseline. Compatible updates only, without `--force`.
- Frozen Python runtime audit: **13 → 8 records**, representing nine unique advisories at baseline and four remaining unique advisories. Patched langgraph-sdk 0.4.5 → 0.4.6, opentelemetry-api 1.44.0 → 1.45.2, PyJWT 2.14.0 → 2.15.0. All pinned packages resolved from their recorded public registry.
- First-run setup used to hide the generated TOTP secret by swapping to the login form. It now remains visible until successful login, never persisted to browser storage. Added regression coverage.
- Realtime SSE now connects when login occurs without remounting, aborts/reset on logout, and reconnects after clean stream EOF; stale streams cannot overwrite current connection state. Replay CORS now permits `Last-Event-ID`. Payload parsing errors no longer dump raw event contents.
- Startup logs no longer print entire Signal/database URLs; public database readiness failure returns a stable, sanitized error. Added API regression cases.
- Frontend Docker now uses Node 22 in line with CI and `npm ci`; backend CI and Docker dependency installation use the actual frozen uv lock rather than unconstrained resolution. Immutable caching is limited to versioned assets and retains security headers.

## Verified in isolated cloud checkout

- `npm ci`, compatible npm audit update and follow-up scan, production build and **27/27 frontend tests** pass; ESLint has zero errors and 37 existing warnings (not claimed as zero warnings).
- Frozen `uv sync`, **160/160 backend tests**, Ruff lint and format, Python compile, fresh SQLite migration and existing migration regressions all passed. Deterministic fake-provider evaluation: **32/32**, no model API call.
- Chromium actual built frontend via loopback Vite preview + real FastAPI/temporary SQLite: initial setup, generated TOTP retrieval, authenticated login, dashboard and SSE HTTP 200; desktop 1280×800/mobile 390×844, zero uncaught page errors. Signal listener and AI provider disabled in fixture.
- Current tracked source pattern scan detected no common private-key header/GitHub/AWS credential formats; not a full-history secret scan. No private data inspected.

## Release gates

- `orjson` 3.12.0 remains present through LangGraph SDK/LangSmith dependencies; PyPI vulnerability service currently lists PYSEC-2026-4403, 4404, 4405 and 4406 (two sets of four records due to platform markers), with **no fix version**. Do not mask the findings or remove AI capabilities merely to make the scan green. Verify upstream fixes or a reviewed dependency migration, then repeat security and regression checks before release. See https://pypi.org/project/orjson/ and https://github.com/ijl/orjson/security/advisories.
- Docker/Compose runtime was not executed: this cloud environment has no Docker daemon. Hosted GitHub Actions and production publishing are not asserted; main auto-publishes GHCR and is left unchanged. This branch is a reviewable draft; do not merge until the release gates are addressed.
- Review one-time administrator setup concurrency and legacy keyless-provider host matching in a separate compatibility-aware security step. No changes were made to live accounts, gateways, or provider credentials.
