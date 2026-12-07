/**
 * Decides whether Google Tag Manager, and with it GA4 and Clarity, may load for a visitor.
 *
 * The site never talks to GA4 or Clarity directly: it loads the GTM container, which holds the tags (see `gtm/README.md`).
 * Two regimes, picked by the visitor's country (see `needsOptIn`):
 * - opt-in (EEA, UK, Switzerland, or country unknown): a bar asks first, and GTM loads only after "Accept".
 * - everywhere else: no bar; GTM loads on every visit and the privacy notice explains what runs.
 * A choice made in the bar is kept in localStorage under `storageKey`.
 */

/** GTM container ID. Empty disables GTM and the consent bar. */
export const gtmId = 'GTM-PTCLG76';

/** Bumped from `consent.v1` when the stored value changed shape, so older choices are asked again. */
export const storageKey = 'consent.v2';

/** ISO country codes where tracking needs consent first: the EEA, the United Kingdom and Switzerland. */
const optInCountries = new Set(
  'AT BE BG HR CY CZ DK EE FI FR DE GR HU IE IT LV LT LU MT NL PL PT RO SK SI ES SE IS LI NO GB CH'.split(' '),
);

/** True where nothing may load before the visitor accepts. An unknown country counts as opt-in. */
export const needsOptIn = (country: string | null): boolean => !country || optInCountries.has(country);

/** Reads the country code from the body of Cloudflare's `/cdn-cgi/trace`; null when it is not there. */
export const parseCountry = (trace: string): string | null => /^loc=([A-Z]{2})$/m.exec(trace)?.[1] ?? null;

/** Reads a stored choice: true accepted, false declined, null when there is none (or it is malformed). */
export const parseChoice = (raw: string | null): boolean | null =>
  raw === 'accepted' ? true : raw === 'declined' ? false : null;

/** The value to store for a choice. */
export const storeChoice = (accepted: boolean): string => (accepted ? 'accepted' : 'declined');

/** Whether the tags load: a stored choice wins, otherwise they load only outside opt-in countries. */
export const tagsAllowed = (choice: boolean | null, optIn: boolean): boolean => choice ?? !optIn;

/** Google Consent Mode v2 state sent whenever GTM loads: measurement allowed, advertising never (the site runs no ad tags). */
export const googleConsent = {
  analytics_storage: 'granted',
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied',
} as const;

/** `dataLayer` values the Clarity tags pass to Clarity's own consent API, which has no Consent Mode. */
export const layerConsent = { consent_analytics: 'granted', consent_ads: 'denied' } as const;
