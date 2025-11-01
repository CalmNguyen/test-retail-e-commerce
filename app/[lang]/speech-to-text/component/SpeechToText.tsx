// app/chat/page.tsx
'use client';

import { useEffect, useState } from 'react';
import * as signalR from '@microsoft/signalr';
import useSpeechToText from '../../../hooks/useSpeechToText';
import { logEvent } from '@/app/lib/ga';

export default function SpeechToText() {
    const [messages, setMessages] = useState<string[]>([]);
    const [connection, setConnection] = useState<signalR.HubConnection | null>(null);

    const handleResult = (text: string) => {
        setMessages((prev) => [...prev, `🧑: ${text}`]);
        connection?.invoke('SendMessage', text);
    };

    const { start } = useSpeechToText(handleResult);

    // useEffect(() => {
    //     const newConnection = new signalR.HubConnectionBuilder()
    //         .withUrl('http://localhost:5000/chathub') // Thay bằng URL backend của bạn
    //         .withAutomaticReconnect()
    //         .build();

    //     setConnection(newConnection);

    //     newConnection
    //         .start()
    //         .then(() => {
    //             // console.log('Connected to SignalR');

    //             newConnection.on('ReceiveMessage', (message: string) => {
    //                 setMessages((prev) => [...prev, `🤖: ${message}`]);
    //             });
    //         })
    //         .catch(console.error);

    //     return () => {
    //         newConnection.stop();
    //     };
    // }, []);

    return (
        <div className="p-4  text-black max-w-6xl mx-auto mt-20">
            <h1 className="text-xl font-bold mb-2">🎙️ AI Chat Voice</h1>
            <div className="border rounded p-2 h-60 overflow-y-scroll mb-2">
                {messages.map((msg, i) => (
                    <div key={i} className="mb-1">{msg}</div>
                ))}
            </div>
            <button
                className="bg-blue-500 text-white px-4 py-2 rounded"
                onClick={()=>{
                    logEvent("start_speech_to_text", "speech-to-text", "Start speech to text");
                    start();
                }}
            >
                🎤 Talk
            </button>
        </div>
    );
}
