import React from "react";

interface FeatureCardProps {
    title: string;
    description: string;
}

function FeatureCard({ title, description }: FeatureCardProps) {
    return (
        <article className="p-8 rounded-2xl border border-solid bg-stone-200 border-stone-400 border-opacity-10 text-stone-950">
            <h3 className="mb-4 text-xl font-[510]">{title}</h3>
            <p className="text-base text-neutral-400 text-stone-600">{description}</p>
        </article>
    );
}

export function FeatureSection() {
    return (
        <>
            <section className="mb-24 text-center">
                <h2 className="mb-6 text-4xl font-[510]">
                    Professional Text to Speech
                </h2>
                <p className="mx-auto my-0 text-lg max-w-[600px] text-neutral-400 text-stone-950">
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
        </>
    );
}
