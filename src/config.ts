export const SITE_URL = "https://crewquest.ardasnturk.com";
export const SUPPORT_EMAIL = "support@ardasnturk.com";

/**
 * App Store ID. `null` until App Store Connect has created the app.
 * While null, every App Store button renders as a disabled "Coming soon" state and the
 * invite page does not redirect to the App Store.
 */
export const APP_STORE_ID: string | null = "6844613955";

export const APP_STORE_URL: string | null = APP_STORE_ID ? `https://apps.apple.com/app/id${APP_STORE_ID}` : null;

/** Custom URL scheme fallback, used by the "Open in app" button on the invite page. */
export const APP_SCHEME = "heartquest";

/** Apple's standard EULA, referenced by the terms and the subscription screens. */
export const EULA_URL = "https://www.apple.com/legal/internet-services/itunes/dev/stdeula/";
