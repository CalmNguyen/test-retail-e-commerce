import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Navigation } from "./components/layout/Navigation";
import { Footer } from "./components/layout/Footer";
import ShareMenu from "./components/shareButton/ShareMenu";
// Quill theme
import "react-quill-new/dist/quill.snow.css";
import { KEY_CLIENT_GA, KEY_CLIENT_GA_STATS } from "./lib/environment";
import { ToastContainer } from "react-toastify";
import ScrollToTop from "./BaseComponents/ScrollToTop";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://ttsforfree.com"),
  title: {
    default: "Free Text-to-Speech (TTS) Online | TTS For Free",
    template: "%s | TTS For Free",
  },
  description:
    "Convert text to natural-sounding speech online for free. No sign-up, fast rendering, multilingual voices (English, Vietnamese, and more).",
  keywords: [
    "TTS For Free",
    "free text to speech",
    "TTS online",
    "AI voice generator",
    "convert text to speech",
    "text to mp3",
    "natural voices",
    "Vietnamese TTS",
    "English TTS"
  ],
  alternates: {
    canonical: "https://ttsforfree.com/", // giữ thống nhất có slash
    // languages: { vi: "https://ttsforfree.com/vi/", en: "https://ttsforfree.com/" } // thêm khi có i18n
  },
  openGraph: {
    title: "Free Text-to-Speech (TTS) Online | TTS For Free",
    description:
      "Free, fast and multilingual text-to-speech. Create natural voices with no sign-up.",
    url: "https://ttsforfree.com/",
    siteName: "TTS For Free",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "https://ttsforfree.com/images/ttsforfree-og.jpg",
        width: 1200,
        height: 630,
        alt: "TTS For Free – Free Online Text-to-Speech",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Free Text-to-Speech (TTS) Online | TTS For Free",
    description:
      "Convert text to speech online for free. Fast, no sign-up, multilingual voices.",
    images: ["https://ttsforfree.com/images/ttsforfree-og.jpg"],
    // site: "@yourhandle", // thêm nếu có
  },
  icons: {
    icon: [
      { url: "/ico/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/ico/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/ico/favicon.ico" }, // fallback multi-size
    ],
    apple: [{ url: "/ico/apple-touch-icon.png", sizes: "180x180" }],
    shortcut: "/ico/favicon.ico",
  },
  applicationName: "TTS For Free",
  robots: {
    index: true,
    follow: true,
    // tăng hiển thị preview ảnh lớn trên Google
    // @ts-ignore
    "max-image-preview": "large",
  },
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {/* ✅ Meta Google AdSense */}
        <meta name="google-adsense-account" content={KEY_CLIENT_GA} />

        {/* ✅ Script Google AdSense */}
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js"
          data-ad-client={KEY_CLIENT_GA}
        ></script>

        {/* <!-- Google tag (gtag.js) --> */}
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
      </head>

      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <ToastContainer position="top-right" autoClose={3000} />
        <div className="min-h-screen bg-blue text-stone-50">
          <Navigation />
          {children}
          <ScrollToTop />
          <Footer />
          <ShareMenu />
        </div>
      </body>
    </html>
  );
}
