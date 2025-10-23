// components/store/StoreNav.tsx
'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';


export function StoreNav() {
const pathname = usePathname();
const Item = ({ href, label }: { href: string; label: string }) => (
<Link
href={href}
className={`rounded-xl px-3 py-1 text-sm ${pathname === href ? 'bg-slate-900 text-white' : 'hover:bg-slate-100'}`}
>
{label}
</Link>
);
return (
<div className="flex flex-wrap gap-2">
<Item href="/vi/store" label="Tất cả" />
<Item href="/vi/store?game=clash-of-clans" label="Clash of Clans" />
<Item href="/vi/store?game=genshin" label="Genshin" />
</div>
);
}