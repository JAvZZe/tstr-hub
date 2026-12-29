# TSTR Hub — PostHog Measurement & RFQ Funnel

## Purpose

Distinguish zero traffic from unrecorded traffic by instrumenting listing views and the RFQ (request-for-quote) funnel on tstr.directory.

## Events

| Event                 | When it fires                                     | Key properties                                                                        |
| --------------------- | ------------------------------------------------- | ------------------------------------------------------------------------------------- |
| `listing_view`        | Buyer loads a listing detail page                 | listing_id, listing_name, listing_slug, industry, region, standard, verified, claimed |
| `listing_search_view` | Buyer loads a standard/region search results page | industry, standard, region, listing_count                                             |
| `rfq_form_opened`     | RFQ contact modal opens (incl. `#rfq` hash)       | listing_id, listing_name, standard, industry                                          |
| `rfq_form_submitted`  | Buyer submits the RFQ form                        | listing_id, listing_name, buyer_email, standard                                       |
| `rfq_form_success`    | RFQ accepted by `/api/form` API                   | listing_id, listing_name                                                              |
| `rfq_form_error`      | RFQ submission fails                              | error, listing_id                                                                     |

All events are captured via the typed helpers in `src/lib/posthog-tracking.ts`. Calls are safe no-ops when PostHog is not loaded (key missing, consent denied, or script failed to fetch), so instrumentation never breaks the page.

## Implementation notes

- PostHog initializes in `src/components/PostHog.astro` (rendered in `BaseLayout.astro`), consent-gated via `tstr-consent`; key/host read from a hidden `<div id="tstr-posthog-config">` node (build-time `PUBLIC_POSTHOG_KEY` / `PUBLIC_POSTHOG_HOST` from Cloudflare Pages env vars).
- Listing/search-view values are passed server-side via hidden data-node attributes (`tstr-listing-view-config`, `tstr-search-view-config`) and read from `dataset` in plain client JS — `<script is:inline>` does not support Astro interpolation.
- RFQ funnel calls live in `src/components/ContactLabModal.tsx`: opened on modal open, submitted on form submit, success after `setIsSuccess`, error in the `catch` block.

## Dashboard / report (PostHog)

Create a PostHog Insights dashboard "TSTR Hub — RFQ Funnel" with:

1. **Listing views over time** — Trends insight: `listing_view` events, broken down by `industry` and `region`.
2. **RFQ funnel** — Funnel insight with steps:
   - Step 1: `listing_view` (qualified buyer session)
   - Step 2: `rfq_form_opened`
   - Step 3: `rfq_form_submitted`
   - Step 4: `rfq_form_success`
3. **RFQ conversion rate** — Insights query: `rfq_form_success` count ÷ unique sessions with ≥1 `listing_view`.

## RFQs per 100 qualified buyer sessions

**Calculation:** `(rfq_form_success events ÷ unique sessions with ≥1 listing_view event) × 100`

- Numerator: count of `rfq_form_success` events in the period.
- Denominator: count of distinct `session_id` values that have at least one `listing_view` event in the period (a "qualified buyer session" = a session that viewed at least one listing).
- Result: RFQs per 100 qualified buyer sessions. A value of 0 means either zero traffic or zero RFQs — use `listing_view` volume to distinguish the two.

## Verification

- PostHog loads on live site: `posthog.init` called with `PUBLIC_POSTHOG_KEY` (check via browser console / `window.posthog`).
- Test submission: submit an RFQ → `rfq_form_success` appears in PostHog events explorer.
