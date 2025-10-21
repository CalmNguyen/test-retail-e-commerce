"use client";

import React, { useState } from "react";
import { Play } from "lucide-react";

interface VoiceOption {
  id: string;
  name: string;
  Gender?: "Male" | "Female";
  language?: string;
  previewUrl?: string;
}

interface VoiceSelectProps {
  options: any[];
  value: string;
  onChange: (id: string) => void;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
}

export function VoiceSelect({
  options,
  value,
  onChange,
  placeholder = "Select Voice",
  disabled = false,
  className = "",
}: VoiceSelectProps) {
  const [search, setSearch] = useState("");
  const [audio, setAudio] = useState<HTMLAudioElement | null>(null);

  const filtered = options.filter((o) =>
    o.name.toLowerCase().includes(search.toLowerCase())
  );

  const playPreview = (url?: string) => {
    if (!url) return;
    if (audio) audio.pause();
    const newAudio = new Audio(url);
    newAudio.play();
    setAudio(newAudio);
  };

  return (
    <div className={`w-full ${className} text-gray-700`}>
      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search voice..."
        className="w-full mb-2 p-2 border border-gray-200 rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-gray-400"
        disabled={disabled}
      />
      <div className="max-h-60 overflow-y-auto flex flex-col gap-2 scrollbar-thin scrollbar-thumb-gray-300">
        {filtered.length > 0 ? (
          filtered.map((o) => (
            <div
              key={o.id}
              className={`flex items-center justify-between px-4 py-2 text-sm transition w-full rounded-lg border border-gray-200
        ${o.id === value ? "bg-blue-100 border-blue-400" : "bg-white"}
        ${disabled ? "opacity-50 cursor-not-allowed" : "hover:bg-gray-100 cursor-pointer"}
      `}
            >
              <button
                type="button"
                disabled={disabled}
                onClick={() => onChange(o.id)}
                className="flex flex-col items-start w-full text-left"
              >
                <div className="flex items-center gap-2">
                  <span>
                    {o.Gender === "Male" ? "👨" : o.Gender === "Female" ? "👩" : "🗣️"}
                  </span>
                  <span className="font-medium">{o.name}</span>

                </div>

                <div className="flex items-center justify-between mt-1">

                  <div
                    // type="button"
                    // onClick={(e) => {
                    //   e.stopPropagation();
                    //   playPreview(o.previewUrl);
                    // }}
                    className="p-1 hover:bg-gray-200 rounded flex inrow gap-1 items-center text-xs text-gray-600 bg-amber-100"
                    tabIndex={-1}
                  >
                    <Play size={14} />
                    Play preview
                  </div>
                  {o.VoicePersonalities && (
                    <div className="text-xs text-gray-500 font-normal ml-2">
                      {o.VoicePersonalities}
                    </div>
                  )}
                  <div
                    title="Total uses in the last 7 days"
                    className="text-xs text-gray-500 font-normal ml-2">({o.TotalRequests} uses)</div>
                </div>
              </button>
            </div>
          ))
        ) : (
          <div className="px-4 py-2 text-gray-400 text-sm">
            No voices found
          </div>
        )}
      </div>
    </div>
  );
}