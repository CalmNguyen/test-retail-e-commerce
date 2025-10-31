"use client";

import React, { useState } from "react";
import { Play } from "lucide-react";
import { Voice } from "@/app/model/tts.model";

interface VoiceSelectProps {
  options: Voice[];
  value: string;
  onChange: (id: string) => void;
  onReviewAudioChange: (id: string) => void;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
}

// ...imports

function VoiceSelect({ ...props }: VoiceSelectProps) {
  const { options, value, onChange, onReviewAudioChange, placeholder = "Select Voice", disabled = false, className = "" } = props;
  const [search, setSearch] = useState("");

  const filtered = options.filter((o) =>
    o.name.toLowerCase().includes(search.toLowerCase())
  );
  console.log("voice select")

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
          filtered.map((o) => {
            // const isUpgrade = o.name?.toLowerCase().includes("wavenet"); // hoặc o.isPremium
            const isUpgrade = o.MustUpgrade; // hoặc o.isPremium
            const selected = o.id === value;
            // const itemDisabled = disabled || isUpgrade;
            // const itemDisabled = disabled || isUpgrade || !o.IsAllow;
            const itemDisabled = disabled || isUpgrade || !o.IsAllow;


            const isLimited = !isUpgrade && !o.IsAllow
            return (
              <div
                key={o.id}
                role="button"
                tabIndex={itemDisabled ? -1 : 0}
                onClick={() => !itemDisabled && onChange(o.id)}
                onKeyDown={(e) => {
                  if (itemDisabled) return;
                  if (e.key === "Enter" || e.key === " ") onChange(o.id);
                }}
                className={`flex items-center justify-between px-4 py-2 text-sm transition w-full rounded-lg border
                  ${selected ? "bg-blue-100 border-blue-400" : "bg-white border-gray-200"}
                  ${itemDisabled ? "opacity-50 cursor-not-allowed" : "hover:bg-gray-100 cursor-pointer"}
                `}
                aria-pressed={selected}
              >
                <div className="flex flex-col items-start w-full text-left">
                  <div className="flex items-center gap-2">
                    <span>
                      {o.Gender === "Male" ? "👨" : o.Gender === "Female" ? "👩" : "🗣️"}
                    </span>
                    <span className="font-medium">{o.name}</span>
                    {isUpgrade && (
                      <span className="ml-2 text-xs font-semibold text-amber-700 bg-amber-100 px-2 py-0.5 rounded-full">
                        Upgrade
                      </span>
                    )}
                    {isLimited && (
                      <span className="ml-2 text-xs font-semibold text-amber-700 bg-amber-100 px-2 py-0.5 rounded-full">
                        Limited
                      </span>
                    )}
                  </div>

                  <div className="flex items-center justify-between mt-1 w-full">
                    {/* <button
                      type="button"
                      onClick={(e) => {
                        if(o.ReviewAudio == null || o.ReviewAudio === "") return;
                        e.stopPropagation(); // ⛔️ không kích hoạt chọn item
                        onReviewAudioChange(o.ReviewAudio); // hoặc gọi playPreview(o.ReviewAudio)
                      }}
                      className="p-1 hover:bg-gray-200 rounded flex gap-1 items-center text-xs text-gray-600 bg-amber-100"
                      disabled={disabled || !o.ReviewAudio}
                    >
                      <Play size={14} />
                      Play preview
                    </button> */}
                    <button
                      type="button"
                      onClick={(e) => {
                        if (!o.ReviewAudio) return; // ngắn gọn
                        e.stopPropagation();
                        onReviewAudioChange(o.ReviewAudio);
                      }}
                      disabled={disabled || !o.ReviewAudio}
                      className={`p-1 rounded flex gap-1 items-center text-xs 
    ${disabled || !o.ReviewAudio
                          ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                          : "bg-amber-100 text-gray-700 hover:bg-amber-200"
                        }`}
                    >
                      <Play size={14} />
                      Play preview
                    </button>


                    {o.VoicePersonalities && (
                      <div className="text-xs text-gray-500 font-normal ml-2 truncate">
                        {o.VoicePersonalities}
                      </div>
                    )}
                    <div
                      title="Total uses in the last 7 days"
                      className="text-xs text-gray-500 font-normal ml-2"
                    >
                      ({o.TotalRequests} uses)
                    </div>
                  </div>
                </div>
              </div>
            );
          })
        ) : (
          <div className="px-4 py-2 text-gray-400 text-sm">No voices found</div>
        )}
      </div>
    </div>
  );
}
export default React.memo(VoiceSelect)