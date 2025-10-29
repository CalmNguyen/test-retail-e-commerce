import "react-toastify/dist/ReactToastify.css";
import TextToSpeechClient from './components/tts/TextToSpeechClient';
import FeatureSection from "./BaseComponents/FeatureSectionBase";
import { ttsFaq, ttsFeatures } from "./content/tts.content";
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
        <FeatureSection
          title="Text to Speech For Free"
          subtitle={
            <>Access over <strong>70+ languages</strong> and <strong>1,500+ natural-sounding AI voices</strong>. Perfect for voiceovers, learning content, or accessibility tools.</>
          }
          features={ttsFeatures}
          faq={ttsFaq}
          withJsonLd // page này có FAQ => bật JSON-LD
        />
        {/* About Text-to-Speech Section */}
        <section className="max-w-5xl mx-auto mt-20 px-4">
          <div className="text-center mb-10">
            <h2 className="text-3xl sm:text-4xl font-semibold text-stone-950 mb-4">
              What is Text-to-Speech?
            </h2>
            <p className="text-lg text-stone-600 max-w-2xl mx-auto">
              Text-to-Speech (TTS) technology converts written text into spoken voice using AI.
              It helps creators, students, and businesses produce professional audio in seconds —
              no microphone required.
            </p>
          </div>

          <div className="grid gap-10 items-center">
            <div className="space-y-6 text-stone-700 leading-relaxed">
              <p>
                At <strong>TTS For Free</strong>, you can generate high-quality speech in{" "}
                <strong>70+ languages</strong> with <strong>1,500+ realistic voices</strong>.
                Perfect for YouTube videos, voiceovers, e-learning, presentation audio,
                or accessibility support.
              </p>
              <p>
                Simply enter your text, select a language and voice, and click
                <strong> Generate</strong>. You can preview, edit, and download your audio
                as <strong>MP3</strong> instantly — all for free.
              </p>
              <p>
                We continuously improve our platform to deliver smoother speech, faster
                processing, and better usability for everyone.
              </p>

              {/* Internal Links for SEO */}
              <p className="text-stone-600 text-sm">
                👉 Also try our{" "}
                <a href="/books/" className="text-blue-600 underline">
                  Search books in library
                </a>{" "}
                <a href="/ocr/" className="text-blue-600 underline">
                  Image to Text (OCR)
                </a>{" "}
                and{" "}
                <a href="/speech-to-text/" className="text-blue-600 underline">
                  Speech to Text
                </a>{" "}
                tools.
              </p>
            </div>
          </div>
        </section>

      </main>
    </>
  )
}