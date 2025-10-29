// app/content/tts.content.ts
import { FaqItem, Feature } from "@/app/model/base.model";

export const ttsFeatures: Feature[] = [
    { title: "1,500+ Voices", description: "Choose from a wide selection of natural-sounding voices across multiple languages and accents." },
    { title: "Free to Use", description: "Convert text to speech at no cost. Great for personal projects and small businesses." },
    { title: "Easy to Use", description: 'Simple interface with customizable voice settings. Just paste your text and click "Generate".' },
];

export const ttsFaq: FaqItem[] = [
    {
        q: "How does Text-to-Speech work?",
        a: "Text-to-Speech (TTS) converts written text into spoken audio using artificial intelligence. It analyzes sentence structure, punctuation and language rules to produce smooth and natural-sounding speech. This technology is used for voiceovers, accessibility, e-learning and more."
    },
    {
        q: "Is this tool free to use?",
        a: "Yes, TTS For Free allows you to generate high-quality speech for personal use at no cost. Some advanced voices or commercial use may require reviewing the provider’s license. Please see our Terms and Privacy Policy for more details."
    },
    {
        q: "What languages and voices are supported?",
        a: "We currently provide over 1,500 AI voices across more than 70 languages and regional accents. New voices are frequently added to support global creators."
    },
    {
        q: "Can I use the generated audio for YouTube videos?",
        a: "Yes, you can use your exported audio for creative projects like YouTube or social media. If your content is monetized or commercial-grade, make sure the chosen voice complies with its licensing terms."
    },
    {
        q: "How do I create the best-sounding speech?",
        a: "Write short sentences with proper punctuation, avoid excessive line breaks, and choose a voice that matches your content style. You can preview the voice before generating to ensure the best results."
    },
    {
        q: "How long are my files saved?",
        a: "We temporarily store your audio to help with playback and download reliability. Content may be removed automatically after a short period for security and performance reasons. See our Privacy Policy for full data details."
    },
    {
        q: "Can I generate long audio or multiple files?",
        a: "Yes. Logged-in users can generate longer text and process multiple files more efficiently. For large projects or automation, you can explore our API options."
    },
    {
        q: "Do you provide an API?",
        a: "Yes, developers can integrate voice generation into their applications. Visit our Developer Docs or contact support for API access information."
    }
];
