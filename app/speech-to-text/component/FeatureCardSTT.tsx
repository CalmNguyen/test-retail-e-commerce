import React from "react";
import Script from "next/script";
import FeatureCard from "@/app/BaseComponents/FeatureCard";
import { FaqItem, Feature } from "@/app/model/base.model";

const sttFeatures: Feature[] = [
    {
        title: "Real-Time Transcription",
        description:
            "Convert your voice into text instantly using your browser microphone. Perfect for dictation, note-taking, or captioning.",
    },
    {
        title: "Supports 70+ Languages",
        description:
            "Recognize speech in English, Vietnamese, Spanish, French, and more. Choose your language for the best accuracy.",
    },
    {
        title: "Free & Easy to Use",
        description:
            "Start speaking with one click — no sign-up required. Just allow mic access and watch your speech turn into text.",
    },
];

// Single source of truth for FAQ (render + JSON-LD)
const faqData: FaqItem[] = [
    {
        q: "What is Speech to Text and how does it work?",
        a: "Speech to Text (voice recognition) converts spoken words into written text in real time. Simply click the microphone icon, allow access to your mic, and start speaking — your speech will automatically appear as editable text.",
    },
    {
        q: "How can I use the Speech to Text feature online?",
        a: "Click the microphone button, grant permission for microphone access, and begin speaking clearly near your device. You can pause or stop anytime, then copy or download the recognized text afterward.",
    },
    {
        q: "Does it support English and other languages?",
        a: "Yes. The tool supports English, Vietnamese, and many other languages and accents. Choose your preferred language before starting to ensure better recognition accuracy.",
    },
    {
        q: "Which browsers support Speech to Text best?",
        a: "Google Chrome and Microsoft Edge provide the most reliable support for the Web Speech API. Other browsers may have limited functionality or require fallback through our server-based recognition.",
    },
    {
        q: "Can I upload an audio file instead of using the microphone?",
        a: "Yes. You can upload recorded audio files (such as MP3, WAV, or M4A) and our system will transcribe them into text automatically. Longer recordings may take more time to process.",
    },
    {
        q: "Is the Speech to Text service free?",
        a: "Yes. Basic speech recognition is completely free to use without registration. For advanced features like API access or higher accuracy, premium plans are available.",
    },
    {
        q: "Is my voice data stored or shared?",
        a: "Your audio is processed securely and only kept temporarily to generate the transcription. We do not share or permanently store recordings. Please see our Privacy Policy for more details.",
    },
    {
        q: "Can developers integrate Speech to Text into their apps?",
        a: "Yes. We offer a developer API that supports speech recognition and transcription. Visit the Developers page or contact us for API documentation and access.",
    },
];


const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqData.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
};

export function FeatureSectionSTT() {
    return (
        <>
            {/* FAQ JSON-LD (SSR-safe) */}
            <Script
                id="ld-faq"
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
            />

            {/* Hero */}
            <section className="mb-24 text-center">
                <h1 className="mb-6 text-4xl font-[510] text-stone-950">
                    Speech to Text — Free Online Voice Typing
                </h1>
                <p className="mx-auto max-w-[680px] text-lg text-stone-950">
                    Convert your <strong>voice into text instantly</strong> using your browser microphone.
                    Supports <strong>70+ languages</strong> including English and Vietnamese.
                    Perfect for dictation, transcription, note-taking, and accessibility.
                </p>
            </section>


            {/* Features */}
            <div className="grid gap-8 mb-16 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
                {sttFeatures.map((f, i) => (
                    <FeatureCard key={i} title={f.title} description={f.description} />
                ))}
            </div>

            {/* FAQ */}
            <section className="mt-12 mb-24 max-w-6xl mx-auto px-4 text-stone-950">
                <h2 className="text-2xl font-[510] mb-6 text-center">
                    Frequently Asked Questions
                </h2>
                <div className="space-y-6">
                    {faqData.map((item) => (
                        <div key={item.q}>
                            <p className="font-[600]">Q: {item.q}</p>
                            <p className="text-sm text-neutral-600 mt-1">A: {item.a}</p>
                        </div>
                    ))}
                </div>
            </section>
        </>
    );
}
