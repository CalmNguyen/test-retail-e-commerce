export interface Language {
    id: string;
    name: string;
}

export interface Voice {
    id: string;
    name: string;
    LanguageCode: string;
    LanguageName: string;
    FreindlyName: string;
    Gender: string;
    CountryName: string;
    VoicePersonalities: string;
    ReviewAudio : string | null;
    TotalRequests: number | 0;
    IsAllow: boolean | false; // Thêm trường IsAllow
    MustUpgrade: boolean | false; // Thêm trường IsAllow
}

export interface VoiceMap {
    [key: string]: Voice[];
}

export interface CreateTtsrequestRequest {
    Texts: string;
    Voice: string;
    Volume: number;
    Speed: number;
    Pitch: number;
    ConnectionId: string;
}

export interface TTSInitialData {
  languages: Language[];
  voices: Voice[];
  maxChars: number;
}



export type TtsRequestResponse = {
  Id: number;
  Text: string;
  Voice: string;
  FilePath: string;
  StatusId: number;
  CreatedDate: string;
  ModifiedDate?: string | null;
};