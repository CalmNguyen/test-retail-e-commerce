"use client";

import React, { useState, useEffect } from "react";
import { Language, Voice, VoiceMap } from "./types";
import { Navigation } from "./Navigation";
import { TextInputSection } from "./TextInputSection";
import { VoiceControlsSection } from "./VoiceControlsSection";
import { FeatureSection } from "./FeatureSection";
import { Footer } from "./Footer";
import axios from "axios";
import { secureAxiosRequest } from "../utils/secureAxiosRequest";
import { LoadingSpinner, LoadingOverlay } from "../BaseComponents/LoadingSpinner";

function TextToSpeech() {
    const [text, setText] = useState<string>("");
    const [maxChars, setMaxChars] = useState<number>(10000);
    const [selectedLanguage, setSelectedLanguage] = useState<string>("");
    const [selectedVoice, setSelectedVoice] = useState<string>("");
    const [volume, setVolume] = useState<number>(0);
    const [speed, setSpeed] = useState<number>(1);
    const [pitch, setPitch] = useState<number>(0);
    const [audioUrl, setAudioUrl] = useState<string | null>(null);

    const [languages, setLanguages] = useState<Language[]>([]);
    const [voices, setVoices] = useState<Voice[]>([]);
    const [allVoice, setAllVoice] = useState<Voice[]>([]);

    const [isLoading, setIsLoading] = useState<boolean>(false);

    const fetchData = async () => {
        try {
            const [langRes, voiceRes] = await Promise.all([
                secureAxiosRequest("https://localhost:7295/api/common/getListLanguage"),
                secureAxiosRequest("https://localhost:7295/api/common/getListVoice"),
            ]);

            const langData = langRes.data.Data;
            const voiceData = voiceRes.data.Data;

            // Map ngôn ngữ
            const mappedLanguages: Language[] = langData.map((item: any) => ({
                id: item.Code,
                name: item.Name,
            }));

            const voiceMap: Voice[] = [];

            voiceData.forEach((voice: any) => {
                voiceMap.push({
                    id: voice.VoiceName,
                    name: voice.FreindlyName,
                    LanguageCode: voice.LanguageCode,
                    LanguageName: "",
                    FreindlyName: "",
                    Gender: "",
                    CountryName: "",
                    VoicePersonalities: "",
                });
            });

            setLanguages(mappedLanguages);
            setVoices(voiceMap);
            setAllVoice(voiceMap);
        } catch (error) {
            console.error("Error fetching data:", error);
        }
    };
    function getVoicesForLanguage(): Voice[] {
        return selectedLanguage
            ? allVoice.filter(v => v.LanguageCode === selectedLanguage)
            : [];
    }
    useEffect(() => {
        const fetchDataAsync = async () => {
            await fetchData();
        };

        fetchDataAsync();
    }, []);

    function isTextValid(): boolean {
        return text.length > 0 && text.length <= maxChars;
    }

    function handleGenerate() {
        // In a real implementation, this would call an API to generate the speech
        // For now, we'll just simulate it with a mock URL
        setIsLoading(true)
        if (isTextValid()) {
            // Mock audio URL - in a real app, this would come from your TTS API
            setAudioUrl("https://example.com/audio/sample.mp3");
        }
    }

    return (
        <div className="min-h-screen bg-blue text-stone-50">
            <Navigation />
            <main className="px-6 py-0 mx-auto my-12 max-w-screen-lg mt-20">

                {isLoading ? (
                    <div className="flex justify-center items-center mt-4">
                        <LoadingOverlay isLoading={isLoading} />
                        <span className="ml-2">Generating...</span>
                    </div>
                ) : (
                    ""
                )}
                <div className="grid gap-12 mb-16 grid-cols-[1fr_1fr]">
                    <TextInputSection
                        text={text}
                        maxChars={maxChars}
                        onTextChange={setText}
                    />

                    <VoiceControlsSection
                        selectedLanguage={selectedLanguage}
                        selectedVoice={selectedVoice}
                        volume={volume}
                        speed={speed}
                        pitch={pitch}
                        audioUrl={audioUrl}
                        languages={languages}
                        getVoicesForLanguage={getVoicesForLanguage}
                        isTextValid={isTextValid()}
                        onLanguageChange={setSelectedLanguage}
                        onVoiceChange={setSelectedVoice}
                        onVolumeChange={(val) => setVolume(parseFloat(val))}
                        onSpeedChange={(val) => setSpeed(parseFloat(val))}
                        onPitchChange={(val) => setPitch(parseFloat(val))}
                        onGenerate={handleGenerate}
                    />
                </div>

                <FeatureSection />
            </main>

            <Footer />
        </div>
    );
}

export default TextToSpeech;
