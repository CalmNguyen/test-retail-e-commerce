import "react-toastify/dist/ReactToastify.css";
import TextToSpeechClient from './components/tts/TextToSpeechClient';
import { FeatureSection } from './components/tts/FeatureSection';
// export const metadata = {
//   title: "TTS for Free – Free Online Text to Speech (AI Voices)",
//   description: "Convert text to speech for free with realistic AI voices. Download MP3 instantly.",
//   alternates: { canonical: "https://ttsforfree.com/" },
// };
export const metadata = {
  title: "TTS for Free – Free Online Text to Speech (AI Voices)",
  description:
    "Convert text to speech for free with realistic AI voices. Download MP3 instantly.",
  alternates: { canonical: "https://ttsforfree.com" },
  keywords: [
    "text to speech",
    "free TTS",
    "AI voice generator",
    "text to mp3",
    "online speech converter",
    "ttsforfree",
  ],
  openGraph: {
    title: "Free Text to Speech (AI Voices) | TTSForFree",
    description:
      "Convert text into realistic AI voice online. Fast, simple, and multilingual.",
    url: "https://ttsforfree.com",
    siteName: "TTSForFree",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/images/ttsforfree-og.jpg",
        width: 1200,
        height: 630,
        alt: "Free Text to Speech | TTSForFree",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "TTS for Free – Free Online Text to Speech",
    description:
      "Free, fast, and multilingual AI voice generator. Convert text to speech instantly.",
    images: ["/images/ttsforfree-og.jpg"],
  },
};

export default function Home() {
  return (
    <>
      <main className="px-6 py-0 mx-auto my-12 max-w-6xl mt-20">
            <TextToSpeechClient />
            <FeatureSection />
        </main>
    </>
  )
}