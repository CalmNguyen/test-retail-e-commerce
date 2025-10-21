"use client";
import { useEffect, useRef, useState } from "react";
import { secureAxiosRequestClient } from "../../utils/secureAxiosRequest.client";
import { Language, Voice } from "../../model/tts.model";
import * as signalR from '@microsoft/signalr';
import { BASE_URL } from "../../lib/api";
import { LoadingOverlay } from "../../BaseComponents/LoadingSpinner";
import { TextInputSection } from "./TextInputSection";
import { VoiceControlsSection } from "./VoiceControlsSection";
import TTSHistory from "./TTSHistory";

function TextToSpeechClient() {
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

    const connectionRef = useRef<signalR.HubConnection | null>(null);
    const [connectionId, setConnectionId] = useState<string>("");

    const hostUrl = BASE_URL

    function genFullUrlAudio(filePath: string): string {
        return `${hostUrl}/api/tts/streamFile?filename=${encodeURIComponent(filePath)}`;
    }

    const handlePlayAndDownload = async (
        e: React.MouseEvent<HTMLButtonElement> | null,
        filePath: string
    ) => {
        const audioUrl = genFullUrlAudio(filePath);

        setAudioUrl(audioUrl);

        // Phát audio ngay lập tức
        // const audioElement = new Audio(audioUrl);
        try {
            //await audioElement.play();
            console.log("Audio is playing.");
        } catch (error) {
            console.error("Error playing audio:", error);
        }
    };


    useEffect(() => {
        const connectSignalR = async () => {
            const connection = new signalR.HubConnectionBuilder()
                .withUrl(`${hostUrl}/notificationHub`)
                .configureLogging(signalR.LogLevel.Information)
                .build();

            connectionRef.current = connection;

            connection.onclose(async () => {
                await startConnection(connection);
            });

            await startConnection(connection);
        };

        const startConnection = async (connection: signalR.HubConnection) => {
            try {
                await connection.start();
                connection.on("ReceiveTTSResult", async (data) => {
                    console.log("📥 Received TTS result......:", data);

                    if (data?.filePath) {
                        await handlePlayAndDownload(null, data.filePath)
                    }
                    setIsLoading(false);
                });

                // Gọi đến server để lấy connectionId
                const id = await connection.invoke<string>("GetConnectionId");
                setConnectionId(id);
            } catch (err) {
                console.error("Connection error:", err);
                setTimeout(() => startConnection(connection), 5000);
            }
        };

        // Chỉ chạy trên client
        if (typeof window !== 'undefined') {
            connectSignalR();
        }

        return () => {
            connectionRef.current?.stop();
        };
    }, []);

    const fetchData = async () => {
        try {
            setIsLoading(true)
            const [langRes, voiceRes, maxLengthVoice] = await Promise.all([
                secureAxiosRequestClient(`${hostUrl}/api/common/getListLanguage`),
                secureAxiosRequestClient(`${hostUrl}/api/common/getListVoice`),
                secureAxiosRequestClient(`${hostUrl}/api/common/GetConfigMaxLength`),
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
                    LanguageName: voice.LanguageName,
                    FreindlyName: voice.FreindlyName,
                    Gender: voice.Gender,
                    CountryName: "",
                    VoicePersonalities: voice.VoicePersonalities,
                    ReviewAudio : voice.ReviewAudio,
                    TotalRequests: voice.TotalRequests,
                });
            });
            if (maxLengthVoice.data.Data != 0)
                setMaxChars(maxLengthVoice.data.Data);

            setLanguages(mappedLanguages);
            setVoices(voiceMap);
            setAllVoice(voiceMap);
        } catch (error) {
            console.error("Error fetching data:", error);
        }
        finally {
            setIsLoading(false)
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
        return text.length > 0 && text.length <= maxChars && selectedVoice.length > 0;
    }



    async function handleGenerate() {
        // In a real implementation, this would call an API to generate the speech
        // For now, we'll just simulate it with a mock URL
        setIsLoading(true)

        var data = {
            Texts: text,
            Voice: selectedVoice,
            Volume: volume,
            Speed: speed,
            Pitch: pitch,
            ConnectionId: connectionId
        }

        const response = await secureAxiosRequestClient(`${hostUrl}/api/tts/create`, {
            method: 'POST',
            data,
            headers: {
                'Content-Type': 'application/json',
            },
        });
        return response;
    }
    function handleReviewAudioChange(reviewAudioUrl: string) {
        setAudioUrl(genFullUrlAudio(reviewAudioUrl));
    }
    return (
        <>
            {isLoading ? (
                <div className="flex justify-center items-center mt-4">
                    <LoadingOverlay isLoading={isLoading} />
                    <span className="ml-2">Generating...</span>
                </div>
            ) : (
                ""
            )}
            <div className="grid gap-4 md:gap-12 mb-0 grid-cols-[1fr_1fr]">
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
                    onReviewAudioChange={handleReviewAudioChange}
                />
            </div>
            <div className="mb-8">
                <TTSHistory hostUrl={hostUrl} />
            </div>
        </>
    )
}
export default TextToSpeechClient;