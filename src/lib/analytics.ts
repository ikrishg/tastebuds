/** Google Analytics 4 measurement ID. Unset means no analytics code is loaded at all. */
export const gaId: string | undefined = import.meta.env.VITE_GA_ID || undefined;

/**
 * Loads gtag. /callback carries a one-time Last.fm login token in its query string, so nothing loads
 * there, and other pages report their address and referrer without the query string.
 */
export const gaInit = (id: string) => `if(location.pathname!=="/callback"){
window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}
gtag("js",new Date());
gtag("config",${JSON.stringify(id)},{page_location:location.origin+location.pathname,page_referrer:document.referrer.split(/[?#]/)[0]});
var s=document.createElement("script");s.async=true;s.src="https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}";document.head.appendChild(s)}`;
