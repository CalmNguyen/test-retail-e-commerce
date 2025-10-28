// app/content/tts.content.ts
import { FaqItem, Feature } from "@/app/model/base.model";

export const ttsFeatures: Feature[] = [
    { title: "1,500+ Voices", description: "Choose from a wide selection of natural-sounding voices across multiple languages and accents." },
    { title: "Free to Use", description: "Convert text to speech at no cost. Great for personal projects and small businesses." },
    { title: "Easy to Use", description: 'Simple interface with customizable voice settings. Just paste your text and click "Generate".' },
];

export const ttsFaq: FaqItem[] = [
    { q: "Can I create a video from very long text (e.g., 20,000 characters)?", a: "Yes. Log in to generate longer text (up to 20,000 characters)." },
    { q: "How do I use the Text-to-Speech service?", a: 'Paste/Type, choose a voice & language, then click "Generate".' },
    { q: "Are the voices free for commercial use?", a: "Most voices are free for personal use. Check Terms for commercial licensing." },
    { q: "What languages and accents are supported?", a: "70+ languages and 1,500+ voices. Browse all in the selector." },
    { q: "How can I download the generated audio?", a: "After generating, click the download button." },
    { q: "Do you offer an API for developers?", a: "Yes. See Developers/Docs or contact us." },
    { q: "How is my text data used or stored?", a: "Temporarily retained for processing. See Privacy Policy." },
];
