# Google Tag Manager

The site only loads GTM (`src/components/Tracking.astro`). GA4 and Clarity live in the container. `container.json` is the published container, ready to import.

## When GTM loads

The site picks one of two regimes from the visitor's country (`needsOptIn` in `src/consent.ts`, read from Cloudflare's `/cdn-cgi/trace`):

| | EEA, UK, Switzerland, or country unknown | Everywhere else |
| --- | --- | --- |
| Consent bar | Accept / Decline | None |
| GTM, GA4, Clarity | Load only after "Accept" | Load on every visit |
| Undo | "Cookie settings" in the footer | Not offered |

Declining after the tags started reloads the page, because GA4 and Clarity keep sending from a page where they already run; the next load deletes their cookies.

Never load Clarity before "Accept" in an opt-in country: loading its tag is enough for Microsoft to set its own cookies (`CLID`, `MUID`, `SM`), whatever is passed to its consent API. This is why the site holds back GTM itself instead of relying on the tags' consent settings.

## What the site sends

| dataLayer | When | Used by |
| --- | --- | --- |
| Consent Mode v2 `default`: `analytics_storage` granted, the three `ad_*` signals denied | Before GTM loads | GA4 tags, through their consent setting |
| `consent_analytics: granted`, `consent_ads: denied` | Before GTM loads | Clarity tags, which pass them to Clarity's consent API |
| `contact_click` with `method` (`email`, `copy_email`, `linkedin`, `github`) | Contact link clicked | GA4 event; mark as key event |
| `feed_filter` with `filter_type`, `filter_value` | Lab filter chip clicked | GA4 event |

New tracked links only need `data-track="<event>"` and `data-track-<param>` attributes. In GTM, each event gets its own trigger and GA4 event tag (copy "GA4 - Event - contact_click"), sending only that event's parameters: data layer variables keep their last value on the page, so a shared tag would attach one event's parameters to another.

## Container notes

- GA4 tags require `analytics_storage` (Advanced settings → Consent settings → Require additional consent). The site always grants it when GTM loads, so this is a second lock, not the one that decides.
- "GA4 - Google tag" must stay on "Once per event": with "Once per page" a tag blocked by consent at Initialization does not fire again when consent arrives.
- The `consent_update` trigger and "Clarity - Consent update" tag are left over from the earlier bar with switches. The site no longer pushes that event.

## Changing the container

Edit `container.json`, replace the two placeholder IDs in a copy, then GTM → Admin → Import container → new workspace → **Overwrite**. Check that the preview lists only the changes you made, then Submit → Publish.

## First setup

1. Create a GTM web container for `ericramos.com.br`, a GA4 property (web stream on `https://ericramos.com.br`) and a Clarity project.
2. GTM → Admin → Import container → `container.json`, workspace "Default", option **Merge** → "Rename conflicting".
3. Variables: set **GA4 Measurement ID** (`G-…`) and **Clarity Project ID**.
4. Admin → Container settings → enable **Consent overview**. In the consent overview, mark Clarity tags as needing no extra consent (they read `consent_*` themselves).
5. Preview with Tag Assistant, then Submit → Publish.
6. Put the container ID (`GTM-…`) in `gtmId` in `src/consent.ts` and deploy.
7. GA4 → Admin → Events: mark `contact_click` as a key event. Register `method`, `filter_type` and `filter_value` as event-scoped custom dimensions.
8. Clarity → Settings → Setup: link the GA4 property (optional, lets you filter replays by GA4 segments).

## Adding an ad platform later

The site sends every advertising signal as denied, and outside opt-in countries nobody is asked anything. An ad platform changes both:

- Grant the `ad_*` signals in `googleConsent` (`src/consent.ts`) and decide whether visitors outside opt-in countries should now be asked too.
- **Google Ads:** use the built-in Conversion Tracking tag; Consent Mode handles it.
- **Meta Pixel, LinkedIn Insight:** add the template tag, then under Advanced settings → Consent settings require `ad_storage`. Use the event triggers (for example "Event - contact_click") for conversions.
- Update the privacy notice (`src/components/PrivacyPage.astro`) when a new platform goes live.
