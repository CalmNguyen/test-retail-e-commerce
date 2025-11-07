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
    const copyToClipboard = async (text: string) => {
        try {
            await navigator.clipboard.writeText(text);
            // toast?.success?.("Copied!");
            console.log("Copied!");
        } catch {
            console.error("Copy failed");
            // toast?.error?.("Copy failed");
        }
    };
    const userLines = messages.filter((m) => m.startsWith("🧑: "));
    const userPlainText = userLines.map((m) => m.replace(/^🧑:\s?/, "")).join("\n");
    const lastUserLine = (() => {
        for (let i = messages.length - 1; i >= 0; i--) {
            if (messages[i].startsWith("🧑: ")) return messages[i].replace(/^🧑:\s?/, "");
        }
        return "";
    })();

    return (
        <div className="p-4 text-black max-w-6xl mx-auto mt-5">
            <h1 className="text-xl font-bold mb-2">🎙️ AI Chat Voice</h1>

            {/* Action bar nhỏ để copy nhanh các câu của bạn */}
            <div className="flex gap-2 mb-2">
                <button
                    className="bg-gray-200 hover:bg-gray-300 px-3 py-1 rounded text-sm"
                    onClick={() => copyToClipboard(userPlainText)}
                    disabled={userLines.length === 0}
                    title="Copy all my lines"
                >
                    📋 Copy My Lines
                </button>
                <button
                    className="bg-gray-200 hover:bg-gray-300 px-3 py-1 rounded text-sm"
                    onClick={() => copyToClipboard(lastUserLine)}
                    disabled={!lastUserLine}
                    title="Copy my last line"
                >
                    ⏪ Copy Last
                </button>
            </div>

            {/* Chat box */}
            <div className="relative border rounded p-2 h-60 overflow-y-scroll mb-2 bg-white">
         {messages.map((msg, i) => {
  const isUser = msg.startsWith("🧑: ");
  const plain = isUser ? msg.replace(/^🧑:\s?/, "") : msg;

  return (
    <div key={i} className="group mb-1 flex items-start justify-between gap-2">
      <textarea
        defaultValue={msg}
        readOnly={!isUser} // chỉ cho sửa nếu là câu của bạn
        className={`w-full border rounded p-1 text-sm resize-none overflow-hidden ${
          isUser ? "bg-white" : "bg-gray-50"
        }`}
        rows={1}
        onInput={(e) => {
          // auto resize chiều cao
          e.currentTarget.style.height = "auto";
          e.currentTarget.style.height = e.currentTarget.scrollHeight + "px";
        }}
      />
      {isUser && (
        <button
          onClick={() => navigator.clipboard.writeText(plain)}
          className="opacity-0 group-hover:opacity-100 transition bg-gray-100 hover:bg-gray-200 text-xs px-2 py-0.5 rounded shrink-0"
          title="Copy this line"
        >
          📋 Copy
        </button>
      )}
    </div>
  );
})}

            </div>

            <button
                className="bg-blue-500 text-white px-4 py-2 rounded"
                onClick={() => {
                    logEvent("start_speech_to_text", "speech-to-text", "Start speech to text");
                    start();
                }}
            >
                🎤 Talk
            </button>
        </div>
    );
}
