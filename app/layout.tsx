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

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// export const metadata: Metadata = {
//   title: "Free Online Text to Speech Converter | TTSForFree",
//   description: "Convert text to speech online for free. No signup needed. Supports many languages and natural voices.",
//   icons: {
//     icon: "/ico/logo.ico", // hoặc "/logo-yellow.png"
//   },
//   openGraph: {
//     title: "Free Text to Speech | TTSForFree",
//     description: "Convert your text into voice for free online. Simple, fast, and multilingual.",
//     url: "https://ttsforfree.com",
//     siteName: "TTSForFree",
//     locale: "en_US",
//     type: "website",
//   },
//   twitter: {
//     card: "summary",
//     title: "Free Text to Speech Online | TTSForFree",
//     description: "Free, fast, and multilingual text-to-speech converter.",
//   },
// };
export const metadata: Metadata = {
  metadataBase: new URL("https://ttsforfree.com"),
  title: {
    default: "Free Online Text to Speech Converter | TTSForFree",
    template: "%s | TTSForFree",
  },
  description:
    "Convert text to speech online for free. No signup needed. Supports many languages and natural voices.",
  keywords: [
    "tts for free",
    "text to speech",
    "free tts online",
    "ai voice generator",
    "convert text to audio",
    "vietnamese tts",
    "english tts",
  ],
  alternates: {
    canonical: "https://ttsforfree.com",
  },
  openGraph: {
    title: "Free Text to Speech | TTSForFree",
    description:
      "Convert your text into voice for free online. Simple, fast, and multilingual.",
    url: "https://ttsforfree.com/",
    siteName: "TTSForFree",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/images/ttsforfree-og.jpg",
        width: 1200,
        height: 630,
        alt: "TTSForFree – Text to Speech Online",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Free Text to Speech Online | TTSForFree",
    description: "Free, fast, and multilingual text-to-speech converter.",
    images: ["/images/ttsforfree-og.jpg"],
  },
  icons: {
    icon: "/ico/logo.ico",
    shortcut: "/favicon.ico",
    apple: "/images/logo.webp",
  },
  applicationName: "TTSForFree",
  robots: { index: true, follow: true },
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
        {/* <script async src={`https://www.googletagmanager.com/gtag/js?id=${KEY_CLIENT_GA_STATS}`}></script>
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
        /> */}
      </head>

      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <ToastContainer position="top-right" autoClose={3000} />
        <div className="min-h-screen bg-blue text-stone-50">
          <Navigation />
          {children}
          <Footer />
          <ShareMenu />
        </div>
      </body>
    </html>
  );
}
