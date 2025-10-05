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
    Id: number;
    Slug: string;
    Title: string;
    Summary?: string | null;
    Content?: string | null;
    Thumbnail?: string | null;
    Date?: string | null;
    ReadTime: string;
    CreatedBy?: number | null;
    Avatar?: string | null;
    CreatedByName?: string | null;
    MetaDescription?: string | null;
    MetaTitle?: string | null;
}

