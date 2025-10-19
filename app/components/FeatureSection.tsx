import React from "react";
import Script from "next/script";
interface FeatureCardProps {
    title: string;
    description: string;
}
const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Can I create a video from very long text?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. You can log in to generate longer text (up to 100,000 characters)."
      }
    },
    {
      "@type": "Question",
      name: "How do I use the Text-to-Speech service?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Paste your text, choose a voice and click Generate to download the audio."
      }
    },
    // … các Q&A khác
  ]
};
function FeatureCard({ title, description }: FeatureCardProps) {
    return (
        <article className="p-8 rounded-2xl border border-solid bg-stone-200 border-stone-400 border-opacity-10 text-stone-950">
            <h3 className="mb-4 text-xl font-[510]">{title}</h3>
            <p className="text-base text-stone-600">{description}</p>
        </article>
    );
}

export function FeatureSection() {
    return (
        <>
            <Script
        id="ld-faq"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
      />
            <section className="mb-24 text-center">
                <h1 className="mb-6 text-4xl font-[510] text-stone-950">
                    Text to Speech For Free
                </h1>
                <p className="mx-auto my-0 text-lg max-w-[600px] text-stone-950">
                    Access over 70+ natural-sounding voices in multiple languages.
                    Perfect for creating voiceovers, educational content, and
                    accessibility solutions.
                </p>
            </section>

            {/* <div className="grid gap-8 mb-16 grid-cols-[repeat(3,1fr)]"> */}
            <div className="grid gap-8 mb-16 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
                <FeatureCard
                    title="1560+ Voices"
                    description="Choose from a wide selection of natural-sounding voices across multiple languages and accents."
                />
                <FeatureCard
                    title="Free to Use"
                    description="Convert text to speech without any cost. Perfect for personal and small business use."
                />
                <FeatureCard
                    title="Easy to Use"
                    description="Simple interface with customizable voice settings. Just paste your text and generate high-quality audio."
                />
            </div>
            <section className="mt-12 mb-24 max-w-6xl mx-auto px-4 text-stone-950">
        <h2 className="text-2xl font-[510] mb-6 text-center">Frequently Asked Questions</h2>

        <div className="space-y-6">
            <div>
            <p className="font-[600]">Q: Can I create a video from very long text (e.g., 100,000 characters)?</p>
            <p className="text-sm text-neutral-600 mt-1">
              A: Yes. You can login to try generate more characters
            </p>
          </div>
          <div>
            <p className="font-[600]">Q: How do I use the Text-to-Speech service?</p>
            <p className="text-sm text-neutral-600 mt-1">
              A: Paste or type your text, choose a voice and language, then click "Generate" to
              create the audio. Download options will appear after generation.
            </p>
          </div>

          <div>
            <p className="font-[600]">Q: Are the voices free for commercial use?</p>
            <p className="text-sm text-neutral-600 mt-1">
              A: Most voices are free for personal use. For commercial use, please check our terms
              of service or contact support for licensing details.
            </p>
          </div>

          <div>
            <p className="font-[600]">Q: What languages and accents are supported?</p>
            <p className="text-sm text-neutral-600 mt-1">
              A: We support 70+ voices across many languages and accents. You can browse the voice
              list from the voice selector in the app.
            </p>
          </div>

          <div>
            <p className="font-[600]">Q: How can I download the generated audio?</p>
            <p className="text-sm text-neutral-600 mt-1">
              A: After generating, a download button will appear. Click it to save the audio file to
              your device.
            </p>
          </div>

          <div>
            <p className="font-[600]">Q: Do you offer an API for developers?</p>
            <p className="text-sm text-neutral-600 mt-1">
              A: We provide an API for integration. Visit the Developers/Docs page or contact us to
              get API access and documentation.
            </p>
          </div>

          <div>
            <p className="font-[600]">Q: How is my text data used or stored?</p>
            <p className="text-sm text-neutral-600 mt-1">
              A: We retain generated audio and text temporarily for processing. See our Privacy
              Policy for details on retention and data handling.
            </p>
          </div>
        </div>
      </section>
        </>
    );
}
