import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "../globals.css";
// Quill theme
import "react-quill-new/dist/quill.snow.css";
import { ToastContainer } from "react-toastify";
import { Navigation } from "./components/layout/Navigation";
import ScrollToTop from "../BaseComponents/ScrollToTop";
import { Footer } from "./components/layout/Footer";
import ShareMenu from "./components/shareButton/ShareMenu";
import { isLocale, Locale } from "../lib/i18n";
import { getSiteMetadata } from "../lib/metadata/layout";
import { KEY_CLIENT_GA, KEY_CLIENT_GA_STATS } from "../lib/environment";
import { FeedbackWidget } from "../BaseComponents/FeedbackWidget";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// ✅ metadata theo lang (site-wide)
// ❌ KHÔNG dùng Promise cho params
export async function generateMetadata(
  { params }: { params: { lang: Locale } }
): Promise<Metadata> {
  // const rawLang = params.lang;
  // const lang = isLocale(rawLang) ? rawLang : "en";
  const { lang } = await params;
  return getSiteMetadata(isLocale(lang) ? lang : "en");
}

export default async function LangLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: { lang: string };
}>) {
  // const rawLang = params.lang;
  // const lang: Locale = isLocale(rawLang) ? (rawLang as Locale) : "en";
  const { lang } = await params;
  const rawLang = isLocale(lang) ? lang : "en";
  return (
    <html lang={rawLang}>
      <head>
        <meta name="google-adsense-account" content={KEY_CLIENT_GA} />
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js"
          data-ad-client={KEY_CLIENT_GA}
        />
        <script async src={`https://www.googletagmanager.com/gtag/js?id=${KEY_CLIENT_GA_STATS}`} />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${KEY_CLIENT_GA_STATS}', { page_path: window.location.pathname });
            `,
          }}
        />
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <ToastContainer position="top-right" autoClose={3000} />
        <div className="min-h-screen bg-blue text-stone-50">
          <Navigation lang={rawLang} />
          {children}
          <ScrollToTop />
          <Footer lang={rawLang} />
          <ShareMenu />
          <FeedbackWidget lang={rawLang}/>
        </div>
      </body>
    </html>
  );
}