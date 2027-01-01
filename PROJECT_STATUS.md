# TSTRHUB.COM - PROJECT STATUS

> **SINGLE SOURCE OF TRUTH** for agents. Prefer this file over chat memory.
> **Last Updated**: 2026-12-31 21:07 UTC
> **Updated By**: javz74
> **Live**: https://tstrhub.com (migrated from `tstr.directory` in `b83363f` and `dddbb09`). Debug `/api/debug-env` and `/api/debug-full` return 404.
> **Strategy flag**: IAF CertSearch **DEFERRED** until first client payment (stub client, no key, no $499 plan).
> **Repo flag**: Pushing PostHog instrumentation (`3d0a3cc`, `5eefc37`, `ContactLabModal.tsx`) and `tstrhub.com` doc updates to `origin/main`.

---

## Do next (ordered)

1. **Secret rotation** still open. Checklist: `docs/active/SECRET_ROTATION_CHECKLIST.md` (and `docs/active/LIVE_CREDENTIAL_EXPOSURE_REMEDIATION_PLAN.md`). Re-count GitHub secret-scanning alerts with `gh` before treating "19" as current.
2. **Sync agent skill files** (`agents/tstr-*.md` and `~/.hermes/profiles/tstr-hub_pm/skills/tstr-*/SKILL.md`) from `tstr.directory` to `tstrhub.com` once approved.
3. **AdSense**: docs still say waiting since 2025-10-29. Check the Google account; update or archive `docs/active/ADSENSE_APPROVAL_WAITING.md`.
4. **Verify `ai-search.ts` key hygiene**: confirm whether `web/tstr-frontend/src/pages/api/ai-search.ts` still uses `SUPABASE_SERVICE_ROLE_KEY` or anon key.
5. **IAF work**: do not start until a paying client exists.

---

## Overnight verify

| Night | Verdict | Note |
|-------|---------|------|
| 2026-10-10 | PASS | Live 200, SSR build ~78s, lint 0, secrets CLEAN |
| 2026-10-05 … 2026-10-09 | PASS | Same pattern |
| 2026-10-04 | Mixed | History/links/audit fails; build/live still OK |

Recurring warning only: unpushed commits (since Oct 5).

---

## Git reality (verified 2026-10-10)

### Ahead of origin (4 commits)

| SHA | What it actually contains |
|-----|---------------------------|
| `65bd86c` | Path/doc updates under agents + automation docs; supabase `.temp` cleanup. **Does not change `ai-search.ts`.** Message claims an ai-search fix; file list does not. |
| `0dce6c0` | Ubuntu-26 layout path migration across docs/scripts |
| `4e8f24f` | `europe-pseo.astro`, `hydrogen_scraper.py` skeleton, IAF deferred docs |
| *(tip)* | This `PROJECT_STATUS.md` correction (v2.6.6) |

Real code in that tip vs origin: Europe PSEO page, hydrogen scraper skeleton, plus a few scraper helper path edits.

### Still dirty (selected)

- `web/tstr-frontend/src/pages/api/ai-search.ts`: service-role → anon (uncommitted)
- Dozens of path/doc files from the Ubuntu-26 migration leftover vs what was already committed
- Untracked noise: plans, `audiences/`, `newsletters/`, `_ARCHIVE/tstr_verify_*`, one listing-logo migration SQL

### Stale branches (do not merge blindly)

| Branch | Note |
|--------|------|
| `hydrogen-standards` | Stale since 2026-03-19; high conflict |
| `feat/astro-6-migration` | Stale since 2026-03-24; later phase |

---

## Project overview

| Field | Value |
|-------|-------|
| Name | TSTR Hub (tstrhub.com) |
| Type | Testing services directory |
| Stack | Astro 5.x + React 18 + Supabase + Python scrapers |
| Deploy | Cloudflare Pages (frontend) + OCI (scrapers) |
| Listings | 783 active (homepage, 2026-10-10) |
| Categories | 33+ specialized (+3 Hydrogen) |
| Maps | Google Maps Static + Interactive |

---

## Geographic expansion

- [x] Europe (EA): ScopeMatch.eu scaled (54+ labs). PSEO page local in unpushed `4e8f24f`.
- [x] Middle East (ARAC): GAC + manual seeding (25+ labs). Saudi Energy hub seeded (GCC Lab, Al-Hoty, ETLCO).
- [ ] APAC: NATA blocked; further scale waits on IAF (deferred).

### IAF CertSearch (deferred)

Paused until first subscription payment. No API key. No plan purchased. Client stub only. See `docs/active/IAF_API_INTEGRATION_PLAN.md`. Lead-gen pays first; verification is a claim/value-add, not a pre-revenue cost.

---

## Security snapshot

| Item | State (2026-10-10) |
|------|--------------------|
| Public debug routes | Contained (404 in production) |
| Repo plaintext redaction + pre-commit secret scan | Present (`scripts/secret_scan.py`) |
| `ai-search.ts` key type | **Still service-role on HEAD/origin**; anon fix only in working tree |
| Credential rotation | Incomplete; follow `docs/active/SECRET_ROTATION_CHECKLIST.md`. Older notes claimed 19 open GitHub alerts; re-verify with `gh` before acting on that number. |

---

## Done (context only)

- Unified form handler (claim/submit/contact/RFQ) on main history
- Scraper BaseNicheScraper standardization + international location parsing
- Scraper Telegram alerting with cooldown
- ShellCheck gate in pre-commit + CI
- Consent-gated analytics + Cloudflare Web Analytics live
- Invalid URL scan 2026-08-10: one confirmed malformed (`ABIOMED HIGIENE`); full dead-link re-scan must run from OCI (dev box outbound false positives)

---

## Links

- Live: https://tstrhub.com (legacy: `tstr.directory`)
- GitHub: https://github.com/JAvZZe/tstr-site
- Supabase: https://haimjeaetrsaauitrhfy.supabase.co

---

## Changelog

- **v2.6.7 (2026-12-30)**: Updated active project docs from `tstr.directory` to `tstrhub.com` following the frontend and email migration (`b83363f`, `dddbb09`). Kept DB lookup tags (`TSTR.directory`) and historical logs/archives unchanged.
- **v2.6.6 (2026-10-10)**: Critique pass. Fixed false claim that `ai-search` anon-key landed in `65bd86c`. Separated verified git facts from aspirational commit messages. Replaced missing `CREDENTIAL_ROTATION_RUNBOOK.md` pointer. Softened unverified “19 alerts” count. Collapsed history into actionable “Do next”.
- **v2.6.5 (2026-10-10)**: First refresh after stale Oct 4 ledger (overnight PASS streak, unpushed list, listing count).
