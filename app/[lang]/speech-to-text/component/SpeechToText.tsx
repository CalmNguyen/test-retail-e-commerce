// app/chat/page.tsx
"use client";

import { useEffect, useRef, useState } from "react";
import * as signalR from "@microsoft/signalr";
import useSpeechToText from "../../../hooks/useSpeechToText";
import { logEvent } from "@/app/lib/ga";
import { secureAxiosRequestClient } from "@/app/utils/secureAxiosRequest.client";
import { BASE_URL } from "@/app/lib/api";
import { toast } from "react-toastify";

export default function SpeechToText() {
  const [messages, setMessages] = useState<string[]>([]);
  const [isSending, setIsSending] = useState(false);
  const [connectionId, setConnectionId] = useState<string>("");
  const connectionRef = useRef<signalR.HubConnection | null>(null);

  // ==== SignalR init ====
  // useEffect(() => {
  //   const conn = new signalR.HubConnectionBuilder()
  //     .withUrl(`${BASE_URL}/chathub`) // đổi đúng URL Hub của bạn
  //     .withAutomaticReconnect()
  //     .build();

  //   connectionRef.current = conn;

  //   conn
  //     .start()
  //     .then(() => {
  //       // lưu connectionId (nếu server bật)
  //       setConnectionId(conn.connectionId ?? "");

  //       // nhận tin nhắn từ server (ví dụ server gọi Clients.All.SendAsync("ReceiveMessage", msg))
  //       conn.on("ReceiveMessage", (message: string) => {
  //         setMessages((prev) => [...prev, `🤖: ${message}`]);
  //       });
  //     })
  //     .catch((err) => console.error("SignalR start error:", err));

  //   return () => {
  //     conn.stop().catch(() => {});
  //   };
  // }, []);

  // ==== Helpers ====
  const userLines = messages.filter((m) => m.startsWith("🧑: "));
  const userPlainText = userLines.map((m) => m.replace(/^🧑:\s?/, "")).join("\n");
  const lastUserLine = (() => {
    for (let i = messages.length - 1; i >= 0; i--) {
      if (messages[i].startsWith("🧑: ")) return messages[i].replace(/^🧑:\s?/, "");
    }
    return "";
  })();

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      console.log("Copied!");
    } catch {
      console.error("Copy failed");
    }
  };

  // ==== Call your API ====
  // Gửi câu gần nhất lên API (kèm history & connectionId để server có thể push về qua SignalR)
  const sendToApi = async (text: string) => {
    try {
      setIsSending(true);
      const payload = {
        text, // câu người dùng vừa nói/gõ
        userText: text,
        history: userPlainText, // toàn bộ câu của user (tùy nhu cầu)
        connectionId, // để server biết push về client nào (SignalR)
      };

      const res = await secureAxiosRequestClient(`${BASE_URL}/api/openai/talk`, {
        method: "POST",
        data: payload,
      });

      // Nếu API trả về message ngay (ngoài phần push realtime qua SignalR), append luôn
      const serverReply =
        res?.data;
      if (serverReply) {
        setMessages((prev) => [...prev, `🤖: ${serverReply}`]);
      }
    } catch (err: any) {
      // Bắt lỗi 429
      if (err?.response?.status === 429) {
        toast.error("Your free trial quota has expired. Please try again later or upgrade.");
        setMessages((prev) => [...prev, "🤖: (Quota limit reached)"]);
      } else {
        toast.error("An error occurred while calling the API.");
        console.error("sendToApi error:", err);
        setMessages((prev) => [...prev, "🤖: (Error calling API)"]);
      }
    } finally {
      setIsSending(false);
    }
  };

  // ==== Mic result ====
  const handleResult = (text: string) => {
    // append ngay câu của user
    setMessages((prev) => [...prev, `🧑: ${text}`]);

    // gửi lên SignalR (tuỳ server bạn xử lý)
    connectionRef.current?.invoke("SendMessage", text).catch(() => { });

    // gọi API để lấy phản hồi
    sendToApi(text);
  };

  const { start } = useSpeechToText(handleResult);

  return (
    <div className="p-4 text-black max-w-6xl mx-auto mt-5">
      <h1 className="text-xl font-bold mb-2">🎙️ AI Chat Voice</h1>
        <p className="mb-4 text-sm text-gray-500">
          Please log in to start chatting with the AI voice assistant.
        </p>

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

        {/* Gửi lại câu gần nhất lên API */}
        <button
          className="bg-indigo-600 text-white px-3 py-1 rounded text-sm disabled:opacity-50"
          onClick={() => lastUserLine && sendToApi(lastUserLine)}
          disabled={!lastUserLine || isSending}
          title="Send my last line to API"
        >
          📤 Send Last to API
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
                className={`w-full border rounded p-1 text-sm resize-none overflow-hidden ${isUser ? "bg-white" : "bg-gray-50"
                  }`}
                rows={1}
                onInput={(e) => {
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

      <div className="flex items-center gap-2">
        <button
          className="bg-blue-500 text-white px-4 py-2 rounded disabled:opacity-50"
          onClick={() => {
            logEvent("start_speech_to_text", "speech-to-text", "Start speech to text");
            start();
          }}
          disabled={isSending}
        >
          🎤 Talk
        </button>

        <span className="text-sm text-gray-500">
          {/* {connectionId ? `Connected: ${connectionId}` : "Connecting SignalR..."} */}
          {isSending ? " • Sending..." : ""}
        </span>
      </div>
    </div>
  );
}
