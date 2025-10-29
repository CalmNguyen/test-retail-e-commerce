// app/components/ClientScripts.tsx
"use client";
import { KEY_CLIENT_GA, KEY_CLIENT_GA_STATS } from "@/app/lib/environment";
import Script from "next/script";

const ADS_CLIENT = KEY_CLIENT_GA_STATS;
const GA_ID = KEY_CLIENT_GA;

export default function ClientScripts() {
  return (
    <>
      {/* Google AdSense (client only) */}
      {ADS_CLIENT ? (
        <Script
          id="adsense"
          strategy="afterInteractive"
          async
          src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADS_CLIENT}`}
          crossOrigin="anonymous"
        />
      ) : null}

      {/* Google Analytics */}
      {GA_ID ? (
        <>
          <Script
            id="ga-src"
            strategy="afterInteractive"
            src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
          />
          <Script
            id="ga-init"
            strategy="afterInteractive"
            dangerouslySetInnerHTML={{
              __html: `
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${GA_ID}', { page_path: window.location.pathname });
              `,
            }}
          />
        </>
      ) : null}
    </>
  );
}
