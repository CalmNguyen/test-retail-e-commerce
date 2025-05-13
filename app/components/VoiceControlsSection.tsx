import React from "react";
import { Language, Voice } from "./types";
import { SearchableSelect } from "./SearchableSelect";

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
                className="px-6 py-3 text-base rounded-lg transition-all border-[none] duration-[0.2s] font-[510]"
                disabled={!isTextValid}
                onClick={onGenerate}
                style={{
                    backgroundColor: isTextValid
                        ? "rgb(230, 230, 230)"
                        : "rgb(40, 40, 44)",
                    color: isTextValid ? "rgb(8, 9, 10)" : "rgb(138, 143, 152)",
                    cursor: isTextValid ? "pointer" : "not-allowed",
                }}
            >
                Generate
            </button>

            {audioUrl ? (
                <div className="flex flex-col gap-4 mt-6">
                    <audio className="w-full" controls src={audioUrl} />
                    <a
                        download="speech.mp3"
                        className="px-6 py-3 text-base text-center no-underline rounded-lg bg-zinc-800 font-[510] text-stone-50"
                        href={audioUrl}
                    >
                        Download MP3
                    </a>
                </div>
            ) : null}
        </div>
    );
}
