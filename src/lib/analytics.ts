/** Google Analytics 4 measurement ID. Unset means no analytics code is loaded at all. */
export const gaId: string | undefined = import.meta.env.VITE_GA_ID || undefined;

/**
 * Inline gtag setup. page_location leaves out the query string, because /callback carries a
 * one-time Last.fm login token there.
 */
export const gaInit = (id: string) => `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("js",new Date());gtag("config",${JSON.stringify(id)},{page_location:location.origin+location.pathname});`;
