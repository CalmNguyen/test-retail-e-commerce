// hooks/useSpeechToText.ts
import { useEffect, useRef } from 'react';

export default function useSpeechToText(onResult: (text: string) => void) {
    const recognitionRef = useRef<SpeechRecognition | null>(null);

    useEffect(() => {
        const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
        if (!SpeechRecognition) {
            console.error('Trình duyệt không hỗ trợ Speech Recognition');
            return;
        }

        const recognition = new SpeechRecognition();
        recognition.lang = 'vi-VN';
        recognition.interimResults = false;
        recognition.continuous = false;

        recognition.onresult = (event: any) => {
            const transcript = event.results[0][0].transcript;
            onResult(transcript);
        };

        recognitionRef.current = recognition;
    }, [onResult]);

    const start = () => recognitionRef.current?.start();
    const stop = () => recognitionRef.current?.stop();

    return { start, stop };
}
