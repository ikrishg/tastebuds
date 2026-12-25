// @refresh reload
import { createHandler, StartServer } from "@solidjs/start/server";
import { gaId, gaInit } from "~/lib/analytics";

const SITE = "https://tastebuds.krishg.com";
const TITLE = "Tastebuds: your Last.fm music taste in one line";
const DESCRIPTION =
  "Log in with Last.fm and get your music taste summed up in a few words, rated out of 10. See your top songs and artists, and compare with a friend.";
const JSON_LD = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Tastebuds",
  url: `${SITE}/`,
  description: DESCRIPTION,
  applicationCategory: "EntertainmentApplication",
  operatingSystem: "Any",
  browserRequirements: "The AI vibe line needs Chrome on desktop.",
  isAccessibleForFree: true,
  author: { "@type": "Person", name: "Krish Gupta", url: "https://krishg.com" },
});

export default createHandler(() => (
  <StartServer
    document={({ assets, children, scripts }) => (
      <html lang="en">
        <head>
          <meta charset="utf-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1" />
          <link rel="icon" href="/favicon.ico" />
          <link
            href="https://cdn.jsdelivr.net/npm/reseter.css@2.0.0/css/reseter.min.css"
            rel="stylesheet"
          />
          <title>{TITLE}</title>
          <meta name="description" content={DESCRIPTION} />
          <link rel="canonical" href={`${SITE}/`} />
          <meta property="og:type" content="website" />
          <meta property="og:site_name" content="Tastebuds" />
          <meta property="og:url" content={`${SITE}/`} />
          <meta property="og:title" content={TITLE} />
          <meta property="og:description" content={DESCRIPTION} />
          <meta property="og:image" content={`${SITE}/cover.png`} />
          <meta property="og:image:width" content="1920" />
          <meta property="og:image:height" content="1080" />
          <meta property="og:image:alt" content="Tastebuds, in pixel lettering over a pixel-art lipstick" />
          <meta name="twitter:card" content="summary_large_image" />
          <meta name="theme-color" content="#07686b" />
          <link rel="icon" type="image/png" href="/favicon-96x96.png" sizes="96x96" />
          <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
          <meta name="apple-mobile-web-app-title" content="Tastebuds" />
          <script type="application/ld+json" innerHTML={JSON_LD} />
          {gaId && (
            <>
              <script async src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`} />
              <script innerHTML={gaInit(gaId)} />
            </>
          )}
          {assets}
        </head>
        <body>
          <div id="app">{children}</div>
          {scripts}
        </body>
      </html>
    )}
  />
));
