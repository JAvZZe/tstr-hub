/**
 * TSTR PostHog tracking helpers.
 *
 * All calls are safe no-ops when PostHog is not loaded (key missing, consent
 * denied, or script failed to fetch). This lets us instrument the site without
 * risking breakage for visitors who never load PostHog.
 *
 * Event schema:
 *   listing_view        — A buyer viewed a listing detail page
 *   rfq_form_opened     — RFQ contact modal was opened
 *   rfq_form_submitted  — Buyer submitted the RFQ form
 *   rfq_form_success    — RFQ submission was accepted by the API
 *   rfq_form_error      — RFQ submission failed (validation / network)
 */

/** Safely capture a PostHog event. No-op if posthog isn't available. */
export function track(eventName: string, properties?: Record<string, unknown>): void {
  try {
    const ph = (
      window as unknown as {
        posthog?: { capture: (name: string, props?: Record<string, unknown>) => void };
      }
    ).posthog;
    if (ph && typeof ph.capture === 'function') {
      ph.capture(eventName, properties ?? {});
    }
  } catch {
    // fail silently — analytics must never break the app
  }
}

/** A buyer viewed a listing detail page. */
export function trackListingView(props: {
  listingId: string;
  listingName: string;
  slug: string;
  industry?: string;
  region?: string;
  standard?: string;
  verified?: boolean | null;
  claimed?: boolean | null;
}): void {
  track('listing_view', {
    listing_id: props.listingId,
    listing_name: props.listingName,
    listing_slug: props.slug,
    industry: props.industry ?? null,
    region: props.region ?? null,
    standard: props.standard ?? null,
    verified: props.verified ?? null,
    claimed: props.claimed ?? null,
  });
}

/** RFQ contact modal was opened. */
export function trackRfqFormOpened(props?: {
  listingId?: string;
  listingName?: string;
  standard?: string;
  industry?: string;
}): void {
  track('rfq_form_opened', {
    listing_id: props?.listingId ?? null,
    listing_name: props?.listingName ?? null,
    standard: props?.standard ?? null,
    industry: props?.industry ?? null,
  });
}

/** Buyer submitted the RFQ form. */
export function trackRfqFormSubmitted(props?: {
  listingId?: string;
  listingName?: string;
  buyerEmail?: string;
  standard?: string;
}): void {
  track('rfq_form_submitted', {
    listing_id: props?.listingId ?? null,
    listing_name: props?.listingName ?? null,
    buyer_email: props?.buyerEmail ?? null,
    standard: props?.standard ?? null,
  });
}

/** RFQ submission was accepted by the API. */
export function trackRfqFormSuccess(props?: { listingId?: string; listingName?: string }): void {
  track('rfq_form_success', {
    listing_id: props?.listingId ?? null,
    listing_name: props?.listingName ?? null,
  });
}

/** RFQ submission failed. */
export function trackRfqFormError(props?: { error?: string; listingId?: string }): void {
  track('rfq_form_error', {
    error: props?.error ?? null,
    listing_id: props?.listingId ?? null,
  });
}
