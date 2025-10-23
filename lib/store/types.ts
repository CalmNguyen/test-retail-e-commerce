// lib/store/types.ts
export type PriceType = 'range' | 'fixed' | 'negotiable' | 'on_request';
export type Moderation = 'pending' | 'approved' | 'rejected' | 'removed';


export interface StoreListing {
id: number;
slug: string; // e.g. acc-clash-of-clans-th17-max-warden
title: string; // e.g. "Acc Clash of Clans TH17"
summary?: string;
contentHtml?: string; // sanitized HTML
thumbnailUrl?: string;
game: string; // "Clash of Clans" | "Genshin" | ...
platform?: string; // "iOS" | "Android" | "Supercell"


priceType: PriceType;
priceMin?: number; // in VND unless currency says otherwise
priceMax?: number;
priceExact?: number;
currency?: 'VND' | 'USD';


moderation: Moderation; // pending -> approved to be indexed
isActive: boolean; // soft on/off
featured?: boolean;


sellerId: string;
sellerVerified?: boolean;
proofLevel?: 'none' | 'basic' | 'video';


contactMethods?: Array<'zalo' | 'telegram' | 'email' | 'inbox'>;
acceptOffer?: boolean;


tags?: string[];
metaTitle?: string;
metaDescription?: string;
canonical?: string;
noindex?: boolean; // set true for pending/unapproved


viewCount?: number;
likeCount?: number;
reportCount?: number;


createdByName?: string;
createdAt: string; // ISO
updatedAt?: string;
publishedAt?: string;
}