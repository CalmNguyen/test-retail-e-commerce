// components/store/ListingCard.tsx
import Link from 'next/link';
import { StoreListing } from '@/lib/store/types';


export function ListingCard({ listing }: { listing: StoreListing }) {
return (
<article className="overflow-hidden rounded-2xl border bg-white shadow-sm">
{listing.thumbnailUrl && (
<img src={listing.thumbnailUrl} alt={listing.title} className="h-40 w-full object-cover" />
)}
<div className="space-y-2 p-4">
<h3 className="line-clamp-1 text-base font-semibold">
<Link href={`/vi/store/${listing.slug}`}>{listing.title}</Link>
</h3>
<p className="line-clamp-2 text-sm text-slate-600">{listing.summary}</p>
<div className="flex items-center justify-between text-sm">
<span className="rounded-full bg-slate-100 px-2 py-0.5">{listing.game}</span>
<span className="text-slate-700">
{listing.priceType === 'range' && listing.priceMin && listing.priceMax
? `${listing.priceMin.toLocaleString()}–${listing.priceMax.toLocaleString()} ${listing.currency ?? 'VND'}`
: listing.priceType === 'fixed' && listing.priceExact
? `${listing.priceExact.toLocaleString()} ${listing.currency ?? 'VND'}`
: listing.priceType === 'negotiable'
? 'Thỏa thuận'
: 'Xin giá'}
</span>
</div>
</div>
</article>
);
}