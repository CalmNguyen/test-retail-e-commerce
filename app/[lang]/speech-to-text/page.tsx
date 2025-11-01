import React from "react";
import SpeechToText from "./component/SpeechToText";
import { FeatureSectionSTT } from "./component/FeatureCardSTT";
import FeatureSection from "../../BaseComponents/FeatureSectionBase";
import { sttFaq, sttFeatures } from "../content/stt.content";
import Script from "next/script";

export const metadata = {
  title: "Speech to Text — Free Online Voice Typing | TTSForFree",
  description:
    "Convert your voice to text instantly using your browser microphone. Supports 70+ languages including English and Vietnamese. Upload audio files for transcription. Free, no sign-up.",
  alternates: {
    canonical: "https://ttsforfree.com/speech-to-text",
  },
  openGraph: {
    title: "Speech to Text — Free Online Voice Typing | TTSForFree",
    description:
      "Turn speech into text in real time. Free, accurate, and supports 70+ languages. Use your mic or upload an audio file.",
    url: "https://ttsforfree.com/speech-to-text",
    siteName: "TTSForFree",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Free Speech to Text Converter | TTSForFree",
    description:
      "Instantly convert voice to text online. No registration required. Multi-language support.",
  },
  keywords: [
    "speech to text",
    "voice to text",
    "voice typing",
    "speech recognition",
    "online transcription",
    "convert voice to text",
    "microphone to text",
    "free speech to text",
    "English Vietnamese speech recognition",
    "TTSForFree speech to text",
  ],
};

export default function Page() {
  return (
    <div className="mx-auto max-w-5xl px-4 text-black">
      <SpeechToText />
      {/* ✅ NEW: About Section */}
      <section className="max-w-4xl mx-auto mt-10 px-4 mb-8">
        <div className="text-center mb-10">
          <h2 className="text-3xl sm:text-4xl font-semibold text-stone-950 mb-4">
            What is Speech-to-Text?
          </h2>
          <p className="text-lg text-stone-600 max-w-2xl mx-auto">
            Speech-to-Text (STT), or voice typing, is an AI technology that converts spoken audio into written text in real-time. It helps users save time when writing notes, captions, essays, or meeting minutes — and supports accessibility for the hearing-impaired.
          </p>
        </div>

        <div className="space-y-6 text-stone-700 leading-relaxed text-justify">
          <p>
            With <strong>TTS For Free</strong>, you can dictate using your microphone and instantly watch your speech turn into displayable text — no installation required. It supports more than{" "}
            <strong>70 languages</strong> including English and Vietnamese, making it useful for global users and multilingual transcription.
          </p>
          <p>
            This tool helps students, journalists, content creators, office workers, and accessibility users become more productive by speaking instead of typing. You can even use it for YouTube subtitles, online learning, and automatic notes from meetings or presentations.
          </p>

          {/* Internal Links SEO */}
          <p className="text-sm text-stone-600">
            👉 Try our other tools:{" "}
            <a href="/" className="text-blue-600 underline">
              Text to Speech
            </a>{" "}
            and{" "}
            <a href="/ocr/" className="text-blue-600 underline">
              Image to Text (OCR)
            </a>.
          </p>
        </div>
      </section>

      {/* ✅ NEW: How-To Section */}
      <section className="mt-12 max-w-3xl mx-auto px-4 mb-8">
        <h2 className="text-2xl font-semibold mb-3 text-stone-900">
          How to convert speech to text online
        </h2>
        <ol className="list-decimal pl-6 space-y-2 text-stone-800">
          <li>Click the microphone button to start recording.</li>
          <li>Speak clearly close to your microphone.</li>
          <li>Click again to stop and copy the converted text.</li>
        </ol>
      </section>
      <FeatureSection
        title="Speech to Text — Free Online Voice Typing"
        subtitle={
          <>
            Convert your <strong>voice into text instantly</strong> using your browser microphone. Supports{" "}
            <strong>70+ languages</strong> including English and Vietnamese. Perfect for dictation, transcription,
            note-taking, and accessibility.
          </>
        }
        features={sttFeatures}
        faq={sttFaq}
        withJsonLd
        jsonLdId="ld-faq-stt" // id riêng cho STT để tránh trùng với TTS
      />
      <Script
        id="howto-stt"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "HowTo",
            name: "How to convert speech to text online",
            step: [
              { "@type": "HowToStep", text: "Click the microphone button." },
              { "@type": "HowToStep", text: "Speak clearly into the microphone." },
              { "@type": "HowToStep", text: "Stop recording and copy your text." },
            ],
          }),
        }}
      />
    </div>
  );
}
