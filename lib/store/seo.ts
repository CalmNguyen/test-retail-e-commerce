// lib/store/seo.ts
import { StoreListing } from './types';


export function listingTitle(l: StoreListing) {
return l.metaTitle ?? `${l.title} | ${l.game} | TTS For Free Store`;
}


export function listingDesc(l: StoreListing) {
return (
l.metaDescription ?? l.summary ?? 'Cộng đồng chia sẻ và trao đổi tài khoản game được kiểm duyệt.'
).slice(0, 160);
}


export function listingCanonical(l: StoreListing) {
return l.canonical ?? `https://ttsforfree.com/vi/store/${l.slug}`;
}