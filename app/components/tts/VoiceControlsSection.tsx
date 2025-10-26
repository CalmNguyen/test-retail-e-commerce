import React, { useEffect, useRef, useState } from "react";
import { SearchableSelect } from "./SearchableSelect";
import AudioPlayer from 'react-audio-player';
import { Language, Voice } from "../../model/tts.model";
import { VoiceSelect } from "./VoiceSelect";
import { logEvent } from "@/app/lib/ga";

interface VoiceControlsSectionProps {
    selectedLanguage: string;
    selectedVoice: string;
    volume: number;
    speed: number;
    pitch: number;
    audioUrl: string | null;
    languages: Language[];
    getVoicesForLanguage: () => Voice[];
    isTextValid: boolean;
    onLanguageChange: (language: string) => void;
    onVoiceChange: (voice: string) => void;
    onVolumeChange: (volume: string) => void;
    onSpeedChange: (speed: string) => void;
    onPitchChange: (pitch: string) => void;
    onReviewAudioChange: (pitch: string) => void;
    onGenerate: () => void;
}

export function VoiceControlsSection({
    selectedLanguage,
    selectedVoice,
    volume,
    speed,
    pitch,
    audioUrl,
    languages,
    getVoicesForLanguage,
    isTextValid,
    onLanguageChange,
    onVoiceChange,
    onVolumeChange,
    onSpeedChange,
    onPitchChange,
    onReviewAudioChange,
    onGenerate,
}: VoiceControlsSectionProps) {
    const audioRef = useRef<HTMLAudioElement | null>(null);
    const [speedClient, setSpeedClient] = useState(1.0);
    const [volumeClient, setVolumeClient] = useState(100); // %

    // Khi audioUrl đổi → load file mới và phát
    useEffect(() => {
        if (!audioRef.current || !audioUrl) return;

        const audio = audioRef.current;

        audio.src = audioUrl;
        audio.load();
        audio.playbackRate = speedClient;  // giữ theo speedClient hiện tại
        audioRef.current.volume = Math.min(1, Math.max(0, volumeClient / 100));

        (audio as any).preservesPitch = true;
        (audio as any).mozPreservesPitch = true;
        (audio as any).webkitPreservesPitch = true;

        const playAudio = async () => {
            try {
                await audio.play();
                console.log("🎵 Audio is playing:", audioUrl);
            } catch (err) {
                console.error("Error playing audio:", err);
            }
        };

        playAudio();
        return () => audio.pause();
    }, [audioUrl]);

    // Khi user đổi speed → cập nhật playbackRate
    //   useEffect(() => {
    //     if (!audioRef.current) return;
    //     audioRef.current.playbackRate = speed;
    //   }, [speed]);
    useEffect(() => {
        if (!audioRef.current) return;
        audioRef.current.playbackRate = speedClient;
    }, [speedClient]);

    // useEffect volume
    useEffect(() => {
        if (!audioRef.current) return;
        audioRef.current.volume = Math.min(1, Math.max(0, volumeClient / 100));
    }, [volumeClient]);

    useEffect(() => {
        const s = localStorage.getItem("audioSpeed");
        const v = localStorage.getItem("audioVolume");
        if (s) setSpeedClient(parseFloat(s));
        if (v) setVolumeClient(parseInt(v, 10));
    }, []);
    useEffect(() => { localStorage.setItem("audioSpeed", String(speedClient)); }, [speedClient]);
    useEffect(() => { localStorage.setItem("audioVolume", String(volumeClient)); }, [volumeClient]);
    const [showSettings, setShowSettings] = useState(false);
    return (
        <div className="flex flex-col gap-6">
            <SearchableSelect
                options={[{ id: "", name: "Select Language" }, ...languages]}
                value={selectedLanguage}
                onChange={onLanguageChange}
                placeholder="Select Language"
                ariaLabel="Select language"
            />

            {/* <SearchableSelect
                options={[{ id: "", name: "Select Voice" }, ...getVoicesForLanguage()]}
                value={selectedVoice}
                onChange={onVoiceChange}
                placeholder="Select Voice"
                disabled={!selectedLanguage}
                style={{
                    opacity: selectedLanguage ? 1 : 0.5,
                }}
                ariaLabel="Select voice"
            /> */}
            <VoiceSelect
                options={getVoicesForLanguage()}
                value={selectedVoice}
                onChange={onVoiceChange}
                onReviewAudioChange={onReviewAudioChange}
                placeholder="Select Voice"
                disabled={!selectedLanguage}
                className={selectedLanguage ? "" : "opacity-50 pointer-events-none"}
            />

            <div className="flex flex-col gap-4">
                <label className="text-sm text-neutral-400">
                    <span>Pitch: </span>
                    <span>{pitch}</span>
                    <span> %</span>
                    <input
                        type="range"
                        min="-100"
                        max="100"
                        step="5"
                        className="mt-2 w-full"
                        value={pitch}
                        onChange={(event) => onPitchChange(event.target.value)}
                        aria-label="Pitch control"
                    />
                </label>
            </div>
            <div className="flex flex-col gap-3">
                <div className="flex items-center gap-3 mt-2">
                    {/* Trái: Toggle Settings (≈30%) */}
                    <button
                        type="button"
                        className={`flex items-center justify-center gap-2 py-4 rounded-xl text-base font-medium border transition-all duration-200
      border-neutral-300 text-neutral-600 bg-white hover:bg-neutral-50 hover:border-neutral-400
      ${showSettings ? "shadow-sm ring-1 ring-neutral-200 overflow-visible" : ""}
      flex-[4]`}  // 👈 quan trọng
                        aria-expanded={showSettings}
                        aria-controls="tts-settings-panel"
                        onClick={() => setShowSettings((v) => !v)}
                    >
                        <span className="text-lg">⚙️</span>
                        <span>{showSettings ? "Hide Settings" : "Settings"}</span>
                    </button>

                    {/* Phải: Nút Generate (≈70%) */}
                    <button
                        className={`py-4 text-base rounded-xl font-semibold tracking-wide transition-all duration-200 shadow-md
      ${isTextValid
                                ? "bg-neutral-900 text-neutral-300 hover:bg-neutral-700 hover:text-white cursor-pointer"
                                : "bg-[#e6e6e6] text-[#888] cursor-not-allowed"}
      flex-[6]`}  // 👈 quan trọng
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
                    className={`overflow-hidden transition-all duration-300 ease-in-out ${showSettings
                        ? "max-h-[240px] opacity-100 mt-3"
                        : "max-h-0 opacity-0 pointer-events-none"
                        }`}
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


            <div className="flex flex-col gap-4 mt-6 w-full max-w-full overflow-hidden">
                {
                    audioUrl &&
                    <audio
                        ref={audioRef}
                        src={audioUrl}
                        controls
                        className="w-full max-w-full"
                    />
                }
            </div>

        </div>
    );
}
