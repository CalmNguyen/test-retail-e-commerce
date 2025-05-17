import { StringifyOptions } from "querystring";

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

export interface BlogViewModel {
    id: number;
    slug: string;
    title: string;
    summary?: string | null;
    content?: string | null;
    thumbnail?: string | null;
    date?: string | null;
    readTime: string;
    createdBy?: number | null;
    avatar?: string | null;
    createdByName?: string | null;
}

