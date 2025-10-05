// services/ttsService.ts
import { Language, Voice } from "../components/types";
import { secureAxiosRequest } from "../utils/secureAxiosRequest";
import { BASE_URL } from "../lib/api";

const hostUrl = BASE_URL;

export interface TTSInitialData {
  languages: Language[];
  voices: Voice[];
  maxChars: number;
}

export const ttsService = {
  getInitialData: async (): Promise<TTSInitialData> => {
    try {
      const [langRes, voiceRes, maxLengthRes] = await Promise.all([
        secureAxiosRequest(`${hostUrl}/api/common/getListLanguage`),
        secureAxiosRequest(`${hostUrl}/api/common/getListVoice`),
        secureAxiosRequest(`${hostUrl}/api/common/GetConfigMaxLength`),
      ]);

      const languages: Language[] = langRes.data.Data.map((item: any) => ({
        id: item.Code,
        name: item.Name,
      }));

      const voices: Voice[] = voiceRes.data.Data.map((voice: any) => ({
        id: voice.VoiceName,
        name: voice.FreindlyName,
        LanguageCode: voice.LanguageCode,
        LanguageName: voice.LanguageName ?? "",
        FreindlyName: voice.FreindlyName ?? "",
        Gender: voice.Gender ?? "",
        CountryName: voice.CountryName ?? "",
        VoicePersonalities: voice.VoicePersonalities ?? "",
      }));

      return {
        languages,
        voices,
        maxChars: maxLengthRes.data.Data ?? 0,
      };
    } catch (error) {
      console.error("TTS Service Error:", error);
      return {
        languages: [],
        voices: [],
        maxChars: 0,
      };
    }
  },

  // Có thể thêm các API khác liên quan TTS
  generateSpeech: async (text: string, voiceId: string) => {
    try {
      const res = await secureAxiosRequest(`${hostUrl}/api/tts/generate`, {
        method: "POST",
        data: { text, voiceId },
      });
      return res.data;
    } catch (error) {
      console.error("Generate TTS Error:", error);
      throw error;
    }
  },
};
