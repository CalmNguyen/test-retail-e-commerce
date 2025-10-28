// app/content/stt.content.ts
import { Feature, FaqItem } from "@/app/model/base.model";

export const sttFeatures: Feature[] = [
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

export const sttFaq: FaqItem[] = [
    {
        q: "What is Speech to Text and how does it work?",
        a: "Speech to Text converts spoken words into written text in real time. Click the mic icon, allow access, and start speaking.",
    },
    {
        q: "How can I use the Speech to Text feature online?",
        a: "Click the microphone button, grant mic permission, and speak near your device. You can stop anytime and copy/download the text.",
    },
    {
        q: "Does it support English and other languages?",
        a: "Yes. It supports English, Vietnamese, and many other languages/accents. Choose your language for better accuracy.",
    },
    {
        q: "Which browsers support Speech to Text best?",
        a: "Chrome and Edge offer the most reliable Web Speech API support; others may be limited or use server fallback.",
    },
    {
        q: "Is the Speech to Text service free?",
        a: "Yes. Basic recognition is free without registration. Premium/API plans provide advanced features.",
    },
    {
        q: "Is my voice data stored or shared?",
        a: "Audio is processed securely and kept temporarily to generate the transcription. See the Privacy Policy.",
    },
    {
        q: "Can developers integrate Speech to Text into their apps?",
        a: "Yes. We offer a developer API for speech recognition and transcription.",
    },
];
