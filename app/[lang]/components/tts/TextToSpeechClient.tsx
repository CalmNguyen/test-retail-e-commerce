"use client";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { secureAxiosRequestClient } from "../../../utils/secureAxiosRequest.client";
import { Language, Voice } from "../../../model/tts.model";
import * as signalR from '@microsoft/signalr';
import { BASE_URL } from "../../../lib/api";
import { LoadingOverlay } from "../../../BaseComponents/LoadingSpinner";
import TextInputSection from "./TextInputSection";
import TTSHistory from "./TTSHistory";
import { useHubEvent, useSignalR } from "@/app/lib/realtime/useSignalR";
import { toast } from "react-toastify";
import VoiceControlsSection from "./VoiceControlsSection";
import { Lang } from "@/app/lib/meta-i18n";

type Props = {
  lang: Lang;           // ⬅️ nhận lang từ parent (server)
};

function TextToSpeechClient({ lang }: Props) {
    const [text, setText] = useState<string>("");
    const [maxChars, setMaxChars] = useState<number>(10000);
    const [selectedLanguage, setSelectedLanguage] = useState<string>("en");
    const [selectedVoice, setSelectedVoice] = useState<string>("");
    const [volume, setVolume] = useState<number>(0);
    const [speed, setSpeed] = useState<number>(1);
    const [pitch, setPitch] = useState<number>(0);
    const [audioUrl, setAudioUrl] = useState<string | null>(null);

    const onLanguageChange = useCallback((v: string) => setSelectedLanguage(v), []);
    const onVoiceChange = useCallback((v: string) => setSelectedVoice(v), []);
    const onVolumeChange = useCallback((v: string) => setVolume(parseFloat(v)), []);
    const onSpeedChange = useCallback((v: string) => setSpeed(parseFloat(v)), []);
    const onPitchChange = useCallback((v: string) => setPitch(parseFloat(v)), []);


    const [languages, setLanguages] = useState<Language[]>([]);
    const [voices, setVoices] = useState<Voice[]>([]);
    const [allVoice, setAllVoice] = useState<Voice[]>([]);

    const [isLoading, setIsLoading] = useState<boolean>(false);

    const connectionRef = useRef<signalR.HubConnection | null>(null);
    // const [connectionId, setConnectionId] = useState<string>("");

    const hostUrl = BASE_URL

    // function genFullUrlAudio(filePath: string): string {
    //     return `${hostUrl}/api/tts/streamFile?filename=${encodeURIComponent(filePath)}`;
    // }
    const genFullUrlAudio = useCallback((filePath: string) => {
        return `${hostUrl}/api/tts/streamFile?filename=${encodeURIComponent(filePath)}`;
    }, [hostUrl]);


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
                    ReviewAudio: voice.ReviewAudio,
                    TotalRequests: voice.TotalRequests,
                    IsAllow: voice.IsAllow,
                    MustUpgrade: voice.MustUpgrade,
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

    // function getVoicesForLanguage(): Voice[] {
    //     return selectedLanguage
    //         ? allVoice.filter(v => v.LanguageCode === selectedLanguage)
    //         : [];
    // }
    // Tạo map 1 lần theo allVoice
    const voiceByLangMap = useMemo(() => {
        const m = new Map<string, Voice[]>();
        allVoice.forEach(v => {
            if (!m.has(v.LanguageCode)) m.set(v.LanguageCode, []);
            m.get(v.LanguageCode)!.push(v);
        });
        return m;
    }, [allVoice]);

    // Hàm ổn định (không đổi tham chiếu mỗi render)
    const getVoicesForLanguage = useCallback(() => {
        console.log("getVoicesForLanguage")
        return selectedLanguage ? (voiceByLangMap.get(selectedLanguage) ?? []) : [];
    }, [selectedLanguage, voiceByLangMap]);
    useEffect(() => {
        const fetchDataAsync = async () => {
            await fetchData();
        };

        fetchDataAsync();
    }, []);

    // function isTextValid(): boolean {
    //     return text.length > 0 && text.length <= maxChars && selectedVoice.length > 0;
    // }

    const isTextValid = useMemo(
        () => text.length > 0 && text.length <= maxChars && !!selectedVoice,
        [text, maxChars, selectedVoice]
    );
    const hubUrl = useMemo(() => `${hostUrl}/notificationHub`, [hostUrl]);
    const { on, isConnected, connectionId, start } = useSignalR(hubUrl, { autoStart: true });
    const canGenerate = () =>
        isTextValid && isConnected && !!connectionId;
    // 2) Đăng ký event nhận kết quả (gọn + chống trùng)
    useHubEvent(on, "ReceiveTTSResult", async (data: any) => {
        console.log("📥 ReceiveTTSResult:", data);
        if (data?.filePath) {
            await handlePlayAndDownload(null, data.filePath);
        }
        setIsLoading(false);
    });
    async function handleGenerate() {
        try {
            if (!canGenerate()) {
                // thử start lại nếu chưa ready
                await start();
                if (!canGenerate()) return;
            }
            setIsLoading(true);
            const data = {
                Texts: text,
                Voice: selectedVoice,
                Volume: volume,
                Speed: speed,
                Pitch: pitch,
                ConnectionId: connectionId,
            };
            const response = await secureAxiosRequestClient(`${hostUrl}/api/tts/create`, {
                method: "POST",
                data,
                headers: { "Content-Type": "application/json" },
            });
            if (response.data.Id < 1) {
                setIsLoading(false);
                toast.error(response.data.Message);
            }
            else if (response.data.Id >= 1 && response.data.Data) {
                setIsLoading(false);
                handleReviewAudioChange(response.data.Data)
            }
            return response;
        }
        catch (error) {
            setIsLoading(false);
            toast.error("Error generating speech: " + error);
        }
        finally {
        }
    }
    // function handleReviewAudioChange(reviewAudioUrl: string) {
    //     setAudioUrl(genFullUrlAudio(reviewAudioUrl));
    // }
    const handleReviewAudioChange = useCallback((reviewAudioUrl: string) => {
        setAudioUrl(genFullUrlAudio(reviewAudioUrl));
    }, [genFullUrlAudio]);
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
            <div className="grid gap-4 md:gap-12 mb-0 grid-cols-1 md:grid-cols-2">
                {/* Text input luôn đứng trước */}
                <div className="order-1 md:order-none">
                    <TextInputSection
                        text={text}
                        maxChars={maxChars}
                        onTextChange={setText}
                        lang={lang}
                    />
                </div>

                {/* Voice controls: mobile đưa xuống cuối */}
                <div className="order-2 md:order-none">
                    <VoiceControlsSection
                        selectedLanguage={selectedLanguage}
                        selectedVoice={selectedVoice}
                        pitch={pitch}
                        audioUrl={audioUrl}
                        languages={languages}
                        getVoicesForLanguage={getVoicesForLanguage}
                        isTextValid={isTextValid}
                        onLanguageChange={onLanguageChange}
                        onVoiceChange={onVoiceChange}
                        onPitchChange={onPitchChange}
                        onGenerate={handleGenerate}
                        onReviewAudioChange={handleReviewAudioChange}
                    />
                </div>
            </div>

            <div className="mb-4">
                <TTSHistory hostUrl={hostUrl} lang={lang} />
            </div>
        </>
    )
}
export default TextToSpeechClient;