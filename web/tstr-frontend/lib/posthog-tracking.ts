// Re-export shim so `../../lib/posthog-tracking` resolves from src/components/
export {
  track,
  trackListingView,
  trackRfqFormOpened,
  trackRfqFormSubmitted,
  trackRfqFormSuccess,
  trackRfqFormError,
} from '../src/lib/posthog-tracking';
