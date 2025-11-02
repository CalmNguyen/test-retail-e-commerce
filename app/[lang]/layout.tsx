import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "../globals.css";
// Quill theme
import "react-quill-new/dist/quill.snow.css";
// import { KEY_CLIENT_GA, KEY_CLIENT_GA_STATS } from "./lib/environment";
import { ToastContainer } from "react-toastify";
import { Navigation } from "./components/layout/Navigation";
import ScrollToTop from "../BaseComponents/ScrollToTop";
import { Footer } from "./components/layout/Footer";
import ShareMenu from "./components/shareButton/ShareMenu";
import { isLocale, Locale } from "../lib/i18n";
import { getSiteMetadata } from "../lib/metadata/layout";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// ✅ metadata theo lang (site-wide)
export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: Locale }>;
}): Promise<Metadata> {
  const { lang: rawLang } = await params;
  const lang = isLocale(rawLang) ? rawLang : "en";
  const temp = getSiteMetadata(lang);
  return temp;
}

export default async function LangLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}>) {
  const { lang: rawLang } = await params;             // ✅ await params
  const lang: Locale = isLocale(rawLang) ? (rawLang as Locale) : "en";

  return (
    <html lang={lang}>
      {/* <head>
        <meta name="google-adsense-account" content={KEY_CLIENT_GA} />

        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js"
          data-ad-client={KEY_CLIENT_GA}
        ></script>

        <script async src={`https://www.googletagmanager.com/gtag/js?id=${KEY_CLIENT_GA_STATS}`}></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${KEY_CLIENT_GA_STATS}',{
                page_path: window.location.pathname});
            `,
          }}
        />
      </head> */}

      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <ToastContainer position="top-right" autoClose={3000} />
        <div className="min-h-screen bg-blue text-stone-50">
          <Navigation lang={lang} />
          {children}
          <ScrollToTop />
          <Footer lang={lang} />
          <ShareMenu />
        </div>
      </body>
    </html>
  );
}