import React from "react";
import Script from "next/script";

interface FeatureCardProps {
  title: string;
  description: string;
}

type FaqItem = { q: string; a: string };

// Single source of truth for FAQ (render + JSON-LD)
const faqData: FaqItem[] = [
  {
    q: "Can I create a video from very long text (e.g., 20,000 characters)?",
    a: "Yes. Log in to generate longer text (up to 20,000 characters).",
  },
  {
    q: "How do I use the Text-to-Speech service?",
    a: 'Paste or type your text, choose a voice and language, then click "Generate" to create the audio. Download options will appear after generation.',
  },
  {
    q: "Are the voices free for commercial use?",
    a: "Most voices are free for personal use. For commercial use, please review our Terms of Service or contact support for licensing details.",
  },
  {
    q: "What languages and accents are supported?",
    a: "We support 70+ languages and 1,500+ natural-sounding voices across various accents. You can browse all available voices in the voice selector.",
  },
  {
    q: "How can I download the generated audio?",
    a: "After generating, click the download button to save the audio file to your device.",
  },
  {
    q: "Do you offer an API for developers?",
    a: "Yes. We provide an API for integration. Visit the Developers/Docs page or contact us to get API access and documentation.",
  },
  {
    q: "How is my text data used or stored?",
    a: "We temporarily retain generated audio and text for processing. See our Privacy Policy for retention and data handling details.",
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

function FeatureCard({ title, description }: FeatureCardProps) {
  return (
    <article className="p-8 rounded-2xl border border-stone-400/10 bg-stone-200 text-stone-950">
      <h3 className="mb-4 text-xl font-[510]">{title}</h3>
      <p className="text-base text-stone-600">{description}</p>
    </article>
  );
}

export function FeatureSection() {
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
          Text to Speech For Free
        </h1>
        <p className="mx-auto max-w-[680px] text-lg text-stone-950">
          Access over <strong>70+ languages</strong> and{" "}
          <strong>1,500+ natural-sounding AI voices</strong>. Perfect for
          voiceovers, learning content, or accessibility tools.
        </p>
      </section>

      {/* Features */}
      <div className="grid gap-8 mb-16 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        <FeatureCard
          title="1,500+ Voices"
          description="Choose from a wide selection of natural-sounding voices across multiple languages and accents."
        />
        <FeatureCard
          title="Free to Use"
          description="Convert text to speech at no cost. Great for personal projects and small businesses."
        />
        <FeatureCard
          title="Easy to Use"
          description='Simple interface with customizable voice settings. Just paste your text and click "Generate" for high-quality audio.'
        />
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
