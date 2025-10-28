import React from "react";
import SpeechToText from "./component/SpeechToText";
import { FeatureSectionSTT } from "./component/FeatureCardSTT";
import FeatureSection from "../BaseComponents/FeatureSectionBase";
import { sttFaq, sttFeatures } from "../content/stt.content";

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
    <div className="mx-auto max-w-5xl px-4 py-10 text-black">

      <section className="mb-24 text-center">
        <h1 className="mb-6 text-4xl font-[510] text-stone-950">
          Speech to Text — Free Online Voice Typing
        </h1>
        <p className="mx-auto max-w-[680px] text-lg text-stone-950">
          Convert your <strong>voice into text instantly</strong> using your
          browser microphone. Supports <strong>70+ languages</strong> including
          English and Vietnamese. Perfect for dictation, transcription, and accessibility.
        </p>
      </section>
      <SpeechToText />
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
    </div>
  );
}
