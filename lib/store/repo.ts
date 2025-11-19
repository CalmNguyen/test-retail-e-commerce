// lib/store/repo.ts
import { StoreListing } from './types';


export async function listApprovedListings(): Promise<StoreListing[]> {
// TODO: replace with your real DB/API call
return [
{
id: 14,
slug: 'acc-clash-of-clans-th17-max-warden',
title: 'Trao đổi Acc Clash of Clans TH17',
summary: 'Hall 17, quản giáo max, nữ tướng, 1 tím.',
contentHtml: '',
thumbnailUrl: 'https://cdn.ttsforfree.com/sample.jpg',
game: 'Clash of Clans',
priceType: 'negotiable',
moderation: 'approved',
isActive: true,
sellerId: 'u_123',
createdAt: new Date().toISOString(),
publishedAt: new Date().toISOString(),
metaTitle: 'Trao đổi Acc Clash of Clans TH17 | TTS Store',
metaDescription: 'Cộng đồng chia sẻ, trao đổi acc CoC TH17, kiểm duyệt nội dung.\n',
},
];
}


export async function getListingBySlug(slug: string): Promise<StoreListing | null> {
const all = await listApprovedListings();
return all.find(x => x.slug === slug) ?? null;
}