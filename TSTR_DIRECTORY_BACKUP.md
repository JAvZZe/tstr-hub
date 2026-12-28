# TSTR.directory — Complete Settings Backup & Migration Reference

**Created**: 2026-12-22
**Purpose**: Domain expires in a few days — this document captures ALL settings before loss
**New Primary Domain**: `tstrhub.com` (Cloudflare Pages project: `tstr-hub`)

---

## 1. DOMAIN REGISTRATION & EXPIRY

| Domain | Registrar | Status | Expires | Notes |
|--------|-----------|--------|---------|-------|
| `tstr.directory` | Cloudflare | **Renewed 2027-12-28** | 2027-12-31 | Legacy domain; redirect to tstrhub.com |
| `tstrhub.com` | Cloudflare | Active | 2027+ | Primary domain |
| `testersourcing.help` | Cloudflare | Active | 2027+ | Cold outreach (kept independent) |
| `tstr.site` | Cloudflare | Discarded | — | Old domain |

---

## 2. CLOUDFLARE DNS RECORDS — tstr.directory (Zone: `ee68a1fccf14db25bcbce0e6244f31c3`)

### 2.1 CNAME Records (7 total)

| Name | Target | Proxy | Comment |
|------|--------|-------|---------|
| `tstr.directory` | `tstr-hub.pages.dev` | ✅ Proxied | Main site |
| `www.tstr.directory` | `tstr-hub.pages.dev` | ✅ Proxied | WWW |
| `fin.tstr.directory` | `5naisj.books.cs.zohohost.com` | DNS only | Zoho Books |
| `lcfh.tstr.directory` | `lchf-site.pages.dev` | ✅ Proxied | LCHF site |
| `lchf.tstr.directory` | `lchf-site.pages.dev` | ✅ Proxied | LCHF site |
| `mailflare-test.tstr.directory` | `mailflare-tstr.your_subdomain.workers.dev` | ✅ Proxied | Mailflare test |
| `upmind.tstr.directory` | `custom-domain.upmind.app` | ✅ Proxied | Upmind integration |

### 2.2 MX Records (82 total) — Key Patterns

**Cloudflare Email Routing (3 MX per subdomain, 27 subdomains):**
- `route1.mx.cloudflare.net` (priority 26)
- `route2.mx.cloudflare.net` (priority 50)
- `route3.mx.cloudflare.net` (priority 91)

**Subdomains with Cloudflare MX:**
admin, adminfin, ai, blogs, certification, compliance, finance, fin, forums, industry, laboratories, labs, learning, mail, marketplace, newsletters, news, pressoffice, procurement, quality, qual, salesmark, services, staging, talent

**Root Domain MX (tstr.directory):**
| Priority | Target | Notes |
|----------|--------|-------|
| 7 | `mailflare.testersourcing.help` | Mailflare (5 min TTL) |
| 10 | `mx.zoho.com` | Zoho (10 min TTL) |
| 20 | `mx2.zoho.com` | Zoho (10 min TTL) |
| 50 | `mx3.zoho.com` | Zoho (10 min TTL) |

**Amazon SES (send subdomains):**
- `send.tstr.directory` → `feedback-smtp.us-east-1.amazonses.com` (priority 10)
- `send.adminfin.tstr.directory` → `feedback-smtp.eu-west-1.amazonses.com` (priority 10)

### 2.3 TXT Records (39 total) — Critical for Email Auth

**SPF Records:**
- Root: `v=spf1 include:_spf.resend.com ~all` (5 min TTL) — **Resend**
- Root: `v=spf1 include:_spf.google.com include:zohomail.com ~all` (1 hr TTL) — **Google + Zoho**
- All subdomains: `v=spf1 include:_spf.mx.cloudflare.net ~all` — Cloudflare Email Routing
- `send.tstr.directory`: `v=spf1 include:amazonses.com ~all` — Amazon SES
- `send.adminfin.tstr.directory`: `v=spf1 include:amazonses.com ~all` — Amazon SES

**DKIM Records:**
- `cf2024-1._domainkey.tstr.directory` — Cloudflare DKIM 2024 (2048-bit RSA)
- `google._domainkey.tstr.directory` — Google Workspace DKIM
- `resend._domainkey.tstr.directory` — Resend DKIM
- `resend._domainkey.adminfin.tstr.directory` — Resend DKIM (adminfin)
- `zmail._domainkey.tstr.directory` — Zoho Mail DKIM

**DMARC Records:**
- `_dmarc.tstr.directory`: `v=DMARC1; p=quarantine; rua=mailto:dmarc@testersourcing.help` (5 min TTL) — **Current**
- `_dmarc.tstr.directory`: `v=DMARC1; p=none; rua=mailto:al@tstr.directory; ruf=mailto:al@tstr.directory; sp=none; adkim=r; aspf=r` (10 min TTL) — Old

**Verification Records:**
- `zoho-verification=zb21945631.zmverify.zoho.com`
- `google-site-verification=u0VLuFwlwKkzQrqomV6-L8xzb-GGeJo7MS99cQYwZCs`
- `google-site-verification=I4t3iaRrepqTQl3dsrIb1avpc0wFXvRo7SPo8_AAbAg`

---

## 3. CLOUDFLARE PAGES — Project: `tstr-hub`

| Setting | Value |
|---------|-------|
| Project Name | `tstr-hub` |
| GitHub Repo | `JAvZZe/tstr-site` (branch: `main`) |
| Build Command | `npm run build` (in `web/tstr-frontend/`) |
| Output Directory | `dist` |
| Framework | Astro SSR (`output: 'server'`) |
| Node.js Compat | ✅ Enabled (required for Supabase) |
| Custom Domains | `tstrhub.com`, `www.tstrhub.com` (Active, SSL: Google CA) |
| Build Env Vars | `PUBLIC_BASE_URL=https://tstrhub.com` (production + preview) |
| Preview Env Vars | Same as production |
| Limits (Free Tier) | 100k req/day, 128MB memory, 3MB Worker bundle, 30s CPU |

---

## 4. ENVIRONMENT VARIABLES (Cloudflare Pages)

| Variable | Production | Preview | Notes |
|----------|------------|---------|-------|
| `PUBLIC_BASE_URL` | `https://tstrhub.com` | `https://tstrhub.com` | Used in config.ts fallback |
| `PUBLIC_ADSENSE_ID` | `ca-pub-7003918988204966` | Same | AdSense publisher ID |
| `PUBLIC_RESEND_API_KEY` | [REDACTED] | Same | Resend API key |
| `RESEND_API_KEY` | [REDACTED] | Same | Server-side Resend key |
| `RESEND_FROM_EMAIL` | `noreply@mail.tstrhub.com` | Same | From address |
| `SUPABASE_URL` | `https://haimjeaetrsaauitrhfy.supabase.co` | Same | Supabase project URL |
| `SUPABASE_ANON_KEY` | [REDACTED] | Same | Client-side key |
| `SUPABASE_SERVICE_ROLE_KEY` | [REDACTED] | Same | Server-side key (NEVER in frontend) |
| `INTERNAL_API_SECRET` | [REDACTED] | Same | Internal API auth |
| `OPENROUTER_API_KEY` | [REDACTED] | Same | AI search (Gemini Flash) |

---

## 5. SUPABASE — Project: `haimjeaetrsaauitrhfy`

| Setting | Old Value | **New Value (Required)** |
|---------|-----------|--------------------------|
| Site URL | `https://tstr.directory` | **`https://tstrhub.com`** |
| Redirect URLs | `https://tstr.directory/**` | **`https://tstrhub.com/**`** (add, then remove old) |
| Auth Providers | Email, GitHub, Google | Unchanged |
| RLS Policies | Enabled on all tables | Unchanged |

**Database**: PostgreSQL (Free tier: 500MB / 50K rows)
**Tables**: listings, categories, certifications, form_submissions, sales_leads, search_logs, newsletter_subs, users (auth)

---

## 6. RESEND (Email Service)

| Setting | Old | **New (To Configure)** |
|---------|-----|------------------------|
| Domain | `tstr.directory` | **`mail.tstrhub.com`** |
| From Address | `noreply@tstr.directory` | **`noreply@mail.tstrhub.com`** |
| Sales Address | `sales@tstr.directory` | **`sales@mail.tstrhub.com`** |
| Support Address | `support@tstr.directory` | **`support@mail.tstrhub.com`** |
| Admin Address | `admin@tstr.directory` | **`admin@mail.tstrhub.com`** |
| DKIM Selector | `resend` | To be generated |
| SPF | `include:_spf.resend.com` | To be generated |
| DMARC | `p=none` | To be generated |

**Status**: Resend account under review — will create new under `tstrdirectory.com` email

---

## 7. POSTHOG (Analytics)

| Setting | Value |
|---------|-------|
| Project | TSTR Hub |
| Allowed Domains | `tstrhub.com` (added), `tstr.directory` (remove after migration) |
| Session Replay | Enabled (consent-gated) |
| Autocapture | Enabled |

---

## 8. GOOGLE SEARCH CONSOLE

| Property | Status |
|----------|--------|
| `tstr.directory` | Verified (DNS) — **Will lose when domain expires** |
| `tstrhub.com` | **Need to add & verify** |
| Sitemap | `https://tstr.directory/sitemap.xml` → **`https://tstrhub.com/sitemap.xml`** |
| Change of Address | **Required after redirects work** |

**Verification Methods Used**:
- DNS TXT: `google-site-verification=u0VLuFwlwKkzQrqomV6-L8xzb-GGeJo7MS99cQYwZCs`
- DNS TXT: `google-site-verification=I4t3iaRrepqTQl3dsrIb1avpc0wFXvRo7SPo8_AAbAg`

---

## 9. GOOGLE ADSENSE

| Setting | Value |
|---------|-------|
| Publisher ID | `ca-pub-7003918988204966` |
| Site | `tstr.directory` → **Update to `tstrhub.com`** (later, not urgent) |
| ads.txt | Served via `_headers` / Worker |

---

## 10. CLOUDFLARE WEB ANALYTICS

| Setting | Value |
|---------|-------|
| Site | `tstr.directory` → **Update to `tstrhub.com`** |
| Script | Auto-injected via Cloudflare |

---

## 11. REDIRECT RULES (Cloudflare)

### 11.1 tstr.directory Zone (`ee68a1fccf14db25bcbce0e6244f31c3`)

**Current Rule (NEEDS FIX — not preserving paths):**
- **Expression**: `(http.host eq "tstr.directory" or http.host eq "www.tstr.directory")`
- **Action**: Dynamic Redirect → `https://tstrhub.com` (ROOT ONLY ❌)
- **Status**: 301
- **Preserve Query String**: Unknown

**Required Fix:**
- **Target URL**: `https://tstrhub.com${http.request.uri.path}${http.request.uri.query}`
- **Preserve Query String**: ✅ Yes

### 11.2 testersourcing.help Zone (`e7bda039fefcbe625da6899bb73a2d9a`)

**Policy**: **NO REDIRECT** — kept independent for cold outreach reputation protection

---

## 12. SUBDOMAINS ON tstr.directory (Cloudflare Email Routing)

**27 subdomains with Cloudflare MX + SPF:**
admin, adminfin, ai, blogs, certification, compliance, finance, fin, forums, industry, laboratories, labs, learning, mail, marketplace, newsletters, news, pressoffice, procurement, quality, qual, salesmark, services, staging, talent, send, send.adminfin

**Each has:**
- 3 MX records (route1/2/3.mx.cloudflare.net)
- SPF: `v=spf1 include:_spf.mx.cloudflare.net ~all`

---

## 13. CODEBASE CHANGES (Migrated to tstrhub.com)

### 13.1 Central Config
- **File**: `web/tstr-frontend/src/lib/config.ts`
- **Exports**: `BASE_URL` (fallback: `https://tstrhub.com`), `SITE_NAME`, `OG_IMAGE`

### 13.2 Files Updated (27+ files)
| Category | Files |
|----------|-------|
| Layouts | `BaseLayout.astro` |
| Pages | `index.astro`, `[category]/index.astro`, `[category]/[region]/index.astro`, `[category]/[standard]/[region]/index.astro`, `company/[slug].astro`, `listing/[slug].astro`, `standards/*.astro`, `testing/[industry]/[slug].astro`, `cv.astro`, `login.astro`, `signup.astro`, `privacy.astro`, `terms.astro`, `waitlist.astro` |
| API Routes | `form.ts`, `outreach-email.ts`, `seo/ping-indexnow.ts`, `badge/[id].ts`, `claim.ts`, `rfq.ts`, `contact.ts` |
| Lib | `email.ts`, `indexnow.ts`, `contacts.ts`, `seo.ts`, `monetization.ts`, `config.ts` |
| Components | `ContactLabModal.tsx` |
| Static | `public/security.txt`, `public/robots.txt` |

### 13.3 Branding Changes
| Old | New |
|-----|-----|
| `TSTR.directory` | `TSTR Hub` |
| `tstr.directory` (URLs) | `tstrhub.com` |
| `@tstr.directory` (emails) | `@tstrhub.com` for human mail; `@mail.tstrhub.com` only for Resend outbound |
| `BRAND_NAME` in SEO | `TSTR Hub` |

---

## 14. MIGRATION CHECKLIST — BEFORE tstr.directory EXPIRES

| Task | Status | Owner |
|------|--------|-------|
| ✅ Code migrated (all refs to tstrhub.com) | Done | Agent |
| ✅ tstrhub.com + www on Cloudflare Pages | Done | Agent |
| ✅ mail.tstrhub.com CNAME for Resend | Done | Agent |
| ✅ PUBLIC_BASE_URL in Pages env vars | Done | Agent |
| ✅ PostHog allowed domains | Done | User |
| ⚠️ Fix tstr.directory redirect (path preservation) | **URGENT** | User (Dashboard) |
| ⚠︅ Supabase Auth: Site URL + Redirect URLs | **URGENT** | User (Dashboard) |
| ⏳ Resend: Verify mail.tstrhub.com | Pending account | User |
| ⏳ Google Search Console: Add tstrhub.com | After redirect | User |
| ⏳ GSC: Change of Address | After redirect | User |
| ⏳ AdSense: Update site | Later | User |
| ⏳ Cloudflare Web Analytics: Update site | Later | User |
| ⏳ Remove tstr.directory from PostHog | After migration | User |

---

## 15. ROLLBACK PLAN (If Critical Issues)

1. Restore `tstr.directory` as primary custom domain in Cloudflare Pages and remove `tstrhub.com`
2. `git revert <migration-commit> && git push origin main`
3. **Estimated time**: <15 minutes

---

## 16. KEY CONTACTS & CREDENTIALS (Store Securely)

| Service | Account | Access Method |
|---------|---------|---------------|
| Cloudflare | Alber van Zyl | Dashboard / API Token |
| Supabase | Project: `haimjeaetrsaauitrhfy` | Dashboard / PAT `[REDACTED Supabase personal access token]` |
| Resend | tstrdirectory.com email | Dashboard |
| GitHub | JAvZZe/tstr-site | SSH / HTTPS |
| Google Search Console | al@tstr.directory | GSC Dashboard |
| Google AdSense | ca-pub-7003918988204966 | AdSense Dashboard |
| PostHog | TSTR Hub project | PostHog Dashboard |
| Zoho Mail | Admin console | Zoho Dashboard |
| Amazon SES | send.tstr.directory | AWS Console |

---

## 17. NOTES FOR FUTURE MIGRATIONS

1. **Cold outreach domains** (testersourcing.help, future ones) → **NO REDIRECTS** to main domain
2. **Always use `PUBLIC_BASE_URL` env var** + config.ts fallback — never hardcode domains
3. **Centralize all domain references** in `src/lib/config.ts`
4. **Email subdomain pattern**: `mail.<primary-domain>.com` for transactional
5. **Document DNS before expiry** — this document is the template

## 18. EMAIL AND SUBDOMAIN PLAN (2026-12-28)

### 18.1 Zoho addresses

| Address | Use | Routing |
|---|---|---|
| `alber@tstrhub.com` | Owner/main general business; replaces `alber@tstr.directory` | Owner mailbox |
| `al@tstrhub.com` | TSTR-specific admin/owner; separate mailbox, not an alias | Owner mailbox |
| `sales@tstrhub.com` | Quotes, orders, claims, payment proof | Sales mailbox |
| `support@tstrhub.com` | Customer support/technical/general | Support mailbox |
| `admin@tstrhub.com` | Admin/operations/partnerships/legal | Admin mailbox |
| `fin@tstrhub.com` | Finance/billing/payments | Restricted finance mailbox |
| `enquiries@tstrhub.com` | New customer enquiries / form front door | Route to `support@` |
| `security@tstrhub.com` | Vulnerability/security reports | Owner/security |
| `abuse@tstrhub.com` | Abuse/complaints | Security/owner |
| `privacy@tstrhub.com` | POPIA/data/privacy requests | Owner/admin |
| `postmaster@tstrhub.com` | Bounces/mail admin | Alias to `admin@` |

Optional aliases: `clients@` (or alias support), `press@` (alias admin), `billing@` (alias fin), `partners@` (alias admin), `careers@` (only when hiring). Do not recreate all 27 legacy subdomains.

### 18.2 Resend / sending

- `mail.tstrhub.com` is Resend sending-only. No MX on `mail.tstrhub.com` for receiving.
- From: `noreply@mail.tstrhub.com` for automated mail. Human replies should go to `alber@tstrhub.com`, `sales@tstrhub.com`, or `support@tstrhub.com`.
- Code must not route human enquiries to `@mail.tstrhub.com`; that is a sending subdomain, not a mailbox.

### 18.3 Subdomains

- CV/jobseeking: `avz.tstrhub.com` is acceptable for a landing/PDF CV for now. Use lowercase; canonical to `avz.tstrhub.com`; separate Search Console property; no `tstrhub.com` canonical. Contact `alber@tstrhub.com` or a separate `alber@avz.tstrhub.com` mailbox if separation is required. A separate personal domain is better if this becomes a long-term personal brand/portfolio.
- Health/LCHF: `lchf.tstrhub.com` is acceptable for early content; use lowercase, not `lcfh`. Separate Pages project, separate Search Console/analytics, newsletter from `news@lchf.tstrhub.com` or a separate domain, contact `alber@lchf.tstrhub.com` or `alber@tstrhub.com`. If it becomes an income asset or health-claim business, move to a separate domain. Standardise `lchf.tstr.directory` / `lcfh.tstr.directory` with 301s.
- Each subdomain needs its own SPF/DKIM/DMARC (or clear subdomain policy). Do not share human mail with `mail.tstrhub.com`.
- Use a separate Cloudflare Pages project per subdomain so content and routing stay separate; do not add them as custom domains to the main `tstr-hub` project unless the content is path-based.

## 19. ROLLBACK FOR EMAIL/SUBDOMAIN CHANGES

1. Keep old `tstr.directory` forwarding/aliases live until 60–90 days.
2. If a new address is wrong, change the Zoho alias/routing; no site redeploy is needed.
3. If a code email route is wrong, redeploy the previous commit; DNS changes are separate and slower.
4. Do not remove `tstr.directory` or `testersourcing.help` until their redirects/dependencies are verified.

---

**End of Backup Document**
*Generated from live Cloudflare DNS, Pages config, and codebase state on 2026-12-22*