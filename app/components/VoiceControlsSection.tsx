import React, { useEffect, useRef } from "react";
import { Language, Voice } from "./types";
import { SearchableSelect } from "./SearchableSelect";
import AudioPlayer from 'react-audio-player';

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
    onGenerate,
}: VoiceControlsSectionProps) {
    const audioRef = useRef<HTMLAudioElement | null>(null);

    useEffect(() => {
        if (audioRef.current && audioUrl) {
            // Đặt src mới và gọi play
            audioRef.current.load(); // reset lại nếu cần
            audioRef.current.play().catch((error) => {
                console.warn("Autoplay was prevented:", error);
            });
        }
    }, [audioUrl]);
    return (
        <div className="flex flex-col gap-6">
            <SearchableSelect
                options={[{ id: "", name: "Select Language" }, ...languages]}
                value={selectedLanguage}
                onChange={onLanguageChange}
                placeholder="Select Language"
                ariaLabel="Select language"
            />

            <SearchableSelect
                options={[{ id: "", name: "Select Voice" }, ...getVoicesForLanguage()]}
                value={selectedVoice}
                onChange={onVoiceChange}
                placeholder="Select Voice"
                disabled={!selectedLanguage}
                style={{
                    opacity: selectedLanguage ? 1 : 0.5,
                }}
                ariaLabel="Select voice"
            />

            <div className="flex flex-col gap-4">
                <label className="text-sm text-neutral-400">
                    <span>Volume: </span>
                    <span>{volume}</span>
                    <span> %{volume != -100 ? '' : ' (Silent)'}</span>
                    <input
                        type="range"
                        min="-100"
                        max="300"
                        step="5"
                        className="mt-2 w-full"
                        value={volume}
                        onChange={(event) => onVolumeChange(event.target.value)}
                        aria-label="Volume control"
                    />
                </label>

                <label className="text-sm text-neutral-400">
                    <span>Speed: </span>
                    <span>{speed}</span>
                    <span> x</span>
                    <input
                        type="range"
                        min="0.1"
                        max="4"
                        step="0.1"
                        className="mt-2 w-full"
                        value={speed}
                        onChange={(event) => onSpeedChange(event.target.value)}
                        aria-label="Speed control"
                    />
                </label>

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

            <button
                className={`px-6 py-3 text-base rounded-lg transition-all duration-200 font-[510] 
    ${isTextValid ? "bg-neutral-900 text-neutral-400 hover:bg-neutral-700 hover:text-white cursor-pointer" : "bg-[#e6e6e6] text-[#08090a] cursor-not-allowed"}`}
                disabled={!isTextValid}
                onClick={onGenerate}
            >
                Generate
            </button>

            <div className="flex flex-col gap-4 mt-6">
                {audioUrl ? (
                    <>
                        {/* <AudioPlayer src={audioUrl} controls /> */}
                        <audio ref={audioRef} src={audioUrl} controls />
                    </>
                ) : (
                    <p>Loading audio...</p>
                )}
            </div>



        </div>
    );
}
