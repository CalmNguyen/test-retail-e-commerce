"use client";

import React, { useState } from "react";
import { logEvent } from "@/app/lib/ga";

interface TTSGenerateProps {
  isTextValid: boolean;
  onGenerate: () => void;
}

const TTSGenerate: React.FC<TTSGenerateProps> = ({ isTextValid, onGenerate }) => {
  const [showSettings, setShowSettings] = useState(false);
  const [speedClient, setSpeedClient] = useState(1.0); // chỉ lưu nội bộ
  const [volumeClient, setVolumeClient] = useState(100); // chỉ lưu nội bộ

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-3 mt-2">
        {/* Toggle Settings (≈30%) */}
        <button
          type="button"
          className={[
            "flex items-center justify-center gap-2 py-4 rounded-xl text-base font-medium border transition-all duration-200",
            "border-neutral-300 text-neutral-600 bg-white hover:bg-neutral-50 hover:border-neutral-400",
            showSettings ? "shadow-sm ring-1 ring-neutral-200 overflow-visible" : "",
            "flex-[4]",
          ].join(" ")}
          aria-expanded={showSettings}
          aria-controls="tts-settings-panel"
          onClick={() => setShowSettings((v) => !v)}
        >
          <span className="text-lg">⚙️</span>
          <span>{showSettings ? "Hide Settings" : "Settings"}</span>
        </button>

        {/* Generate (≈70%) */}
        <button
          className={[
            "py-4 text-base rounded-xl font-semibold tracking-wide transition-all duration-200 shadow-md",
            isTextValid
              ? "bg-neutral-900 text-neutral-300 hover:bg-neutral-700 hover:text-white cursor-pointer"
              : "bg-[#e6e6e6] text-[#888] cursor-not-allowed",
            "flex-[6]",
          ].join(" ")}
          disabled={!isTextValid}
          onClick={async () => {
            logEvent("generate_tts", "tts", "Generate button clicked");
            await onGenerate();
          }}
        >
          Generate
        </button>
      </div>

      {/* Panel Settings ẩn/hiện */}
      <div
        id="tts-settings-panel"
        className={[
          "overflow-hidden transition-all duration-300 ease-in-out",
          showSettings ? "max-h-[240px] opacity-100 mt-3" : "max-h-0 opacity-0 pointer-events-none",
        ].join(" ")}
      >
        <div className="p-4 rounded-lg border border-neutral-200 bg-neutral-50 space-y-4">
          <label className="block text-sm text-neutral-500">
            <div className="flex justify-between">
              <span>Speed</span>
              <span>{speedClient.toFixed(1)}×</span>
            </div>
            <input
              type="range"
              min="0.5"
              max="2"
              step="0.1"
              className="mt-2 w-full"
              value={speedClient}
              onChange={(e) => setSpeedClient(parseFloat(e.target.value))}
            />
          </label>

          <label className="block text-sm text-neutral-500">
            <div className="flex justify-between">
              <span>Volume</span>
              <span>{volumeClient}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              step="1"
              className="mt-2 w-full"
              value={volumeClient}
              onChange={(e) => setVolumeClient(parseInt(e.target.value, 10))}
            />
          </label>
        </div>
      </div>
    </div>
  );
};

export default React.memo(TTSGenerate);
