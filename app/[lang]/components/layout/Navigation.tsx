"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter, usePathname } from 'next/navigation';
import { RootState } from "@/store";
// import { useSelector } from "react-redux";
import Cookies from "js-cookie";
import Link from "next/link";
import { Locale } from "@/app/lib/i18n";

type MenuItem = { href: string; label: string };

function normalize(p: string) {
    if (!p) return "/";
    let s = p.startsWith("/") ? p : `/${p}`;
    s = s.replace(/\/+$/, "");
    return s === "" ? "/" : s;
}

function stripLang(pathname: string, lang?: string) {
    const prefix = `/${lang ?? "en"}`;
    if (pathname.startsWith(prefix)) {
        const cut = pathname.slice(prefix.length) || "/";
        return normalize(cut);
    }
    return normalize(pathname);
}
export function Navigation({ lang }: { lang?: Locale }) {
    const router = useRouter();
    const pathname = usePathname();
    // 1) Tính sẵn đường dẫn "nhìn thấy" (đã bỏ /[lang])
    const visiblePath = useMemo(() => stripLang(pathname || "/", lang), [pathname, lang]);

    // 2) Khai báo menu 1 chỗ cho nhất quán (không slash cuối)
    const items: MenuItem[] = useMemo(() => ([
        { href: `/${lang}/`, label: "Home" },
        { href: `/${lang}/books/`, label: "Books" },
        { href: `/${lang}/ocr/`, label: "Image To Text" },
        { href: `/${lang}/speech-to-text/`, label: "Speech To Text" },
        { href: `/${lang}/blogs/`, label: "Blog" },
    ]), []);

    // 3) So khớp active theo segment: exact trước, rồi prefix có dấu /
    const isHrefActive = useCallback(
        (href: string) => {
            // target nhìn thấy (đã bỏ /[lang] và slash cuối)
            const targetVisible = stripLang(href, lang); // ví dụ: "/", "/books", "/blogs"
            if (targetVisible === "/") {
                // Home chỉ active đúng trang chủ
                return visiblePath === "/";
            }
            // Exact hoặc prefix theo segment
            return (
                visiblePath === targetVisible ||
                visiblePath.startsWith(targetVisible + "/")
            );
        },
        [visiblePath, lang]
    );

    // 4) Log 1 lần ở ngoài (đúng thực tế)
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [user, setUser] = useState<any>(null);

    const getUser = () => {
        try {
            const ls = localStorage.getItem("userInfo");
            if (ls) return JSON.parse(ls);
            return null;
            // const ck = Cookies.get("userInfo");
            // return ck ? JSON.parse(ck) : null;
        } catch {
            return null;
        }
    };

    useEffect(() => {
        const loadUser = () => setUser(getUser());
        loadUser();

        // 1) Cùng tab: custom event do trang /login phát ra sau khi set token
        const onAuthChanged = (e: any) => setUser(e?.detail?.user ?? getUser());

        // 2) Cross-tab fallback: storage chỉ bắn ở tab khác
        const onStorage = (ev: StorageEvent) => {
            if (
                ev.key === "userInfo" ||
                ev.key === "token" ||
                ev.key === "refreshToken" ||
                ev.key === null /* clear all */
            ) {
                loadUser();
            }
        };

        // 3) Đa tab ổn định: BroadcastChannel
        let bc: BroadcastChannel | null = null;
        try {
            bc = new BroadcastChannel("auth");
            bc.onmessage = (msg) => {
                if (msg?.data?.type === "login" || msg?.data?.type === "logout") {
                    loadUser();
                }
            };
        } catch { }

        window.addEventListener("auth:changed", onAuthChanged as any);
        window.addEventListener("storage", onStorage);

        return () => {
            window.removeEventListener("auth:changed", onAuthChanged as any);
            window.removeEventListener("storage", onStorage);
            bc?.close();
        };
    }, []);

    const handleLoginClick = () => {
        // Đưa người dùng quay về trang hiện tại sau khi login
        router.push(`/login?returnTo=${encodeURIComponent(pathname || "/")}`);
    };

    const switchLang = useCallback((target: "en" | "vi") => {
        const current = pathname || "/";
        let pathWithoutPrefix = stripLang(current, lang);

        const newUrl = `/${target}${pathWithoutPrefix}${window.location.search || ""}`;
        router.push(newUrl);
    }, [pathname, lang, router]);
    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("refreshToken");
        localStorage.removeItem("userInfo");
        Cookies.remove("token");
        Cookies.remove("refreshToken");
        Cookies.remove("userInfo");
        setUser(null);
        window.location.reload();
    };
    const isBlogDetail = /^\/(en|vi)\/blogs\/[^/]+\/?$/.test(pathname || "");
    return (
        <nav className="sticky top-0 px-0 py-5 border-b border-solid backdrop-blur-[20px] bg-neutral-10 bg-opacity-80 border-b-stone-100 border-b-opacity-10 z-[100]">
            <div className="w-full flex justify-between items-center px-6 py-0 mx-auto my-0 max-w-screen-lg cursor-pointer">
                <Link href="/" className="flex items-center gap-3">
                    <img src="/images/logo.webp" alt="TTS For Free Logo" className="w-10 h-10 rounded-lg object-cover" />
                    <span className="text-lg font-[600] text-yellow-400">TTS For Free</span>
                </Link>

                <div className="hidden md:flex gap-8 relative">
                    {items.map(i => {
                        const active = isHrefActive(i.href);
                        return (
                            <Link
                                key={i.href}
                                href={i.href}
                                prefetch={false}
                                className={`relative inline-flex items-center text-base no-underline ${active ? "font-[610] text-stone-950" : "font-[510] text-neutral-400"
                                    }`}
                            >
                                {i.label}
                            </Link>
                        );
                    })}
                </div>
                <div className="flex items-center gap-2 ml-2 select-none">
                    {
                        !(isBlogDetail && lang === "vi") && (
                            <button
                                onClick={() => switchLang("en")}
                                className={`px-2 py-1 rounded-md text-sm ${lang === 'en'
                                    ? "font-bold text-stone-950 bg-white shadow"
                                    : "text-neutral-500 hover:text-stone-900"
                                    }`}
                            >
                                EN
                            </button>
                        )
                    }

                    {!isBlogDetail && <span className="text-neutral-400">|</span>}

                    {!(isBlogDetail && lang === "en") && (
                        <button
                            onClick={() => switchLang("vi")}
                            className={`px-2 py-1 rounded-md text-sm ${lang === "vi"
                                    ? "font-bold text-stone-950 bg-white shadow"
                                    : "text-neutral-500 hover:text-stone-900"
                                }`}
                        >
                            VI
                        </button>
                    )}
                </div>

                <div className="hidden md:flex items-center gap-3 text-black">
                    {user ? (
                        <>
                            <Link href="/profile" className="flex row">
                            <img src={user.ProfilePictureUrl} alt="Avatar" className="w-8 h-8 rounded-full" />
                            <span className="font-medium">{user.UserFirstname || user.UserFullname || "User"}</span>
                            </Link>
                            <button onClick={handleLogout} className="px-3 py-1 bg-red-600 text-white rounded-lg hover:bg-red-700">Logout</button>
                        </>
                    ) : (
                        <button onClick={handleLoginClick} className="px-4 py-2 bg-zinc-800 text-white rounded-lg hover:bg-zinc-700">Login</button>
                    )}
                </div>

                {/* Mobile Menu Button - visible only on mobile */}
                <button
                    className="md:hidden p-2 rounded-lg bg-zinc-500 text-stone-50"
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    aria-label="Toggle mobile menu"
                >
                    {mobileMenuOpen ? (
                        <svg
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                d="M18 6L6 18"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                            <path
                                d="M6 6L18 18"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>
                    ) : (
                        <svg
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                d="M3 12H21"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                            <path
                                d="M3 6H21"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                            <path
                                d="M3 18H21"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>
                    )}
                </button>
            </div >

            {/* Mobile Menu - slides down when open */}
            {mobileMenuOpen && (
                <div className="md:hidden px-6 py-4 bg-zinc-100 border-b border-stone-300 border-opacity-10 animate-slideDown rounded-2xl">
                    <div className="flex flex-col gap-2 relative">
                        {items.map((i) => {
                            const active = isHrefActive(i.href);
                            return (
                                <Link
                                    key={i.href}
                                    href={i.href}
                                    prefetch={false}
                                    onClick={() => setMobileMenuOpen(false)}
                                    className={`relative inline-flex items-center justify-between rounded-lg px-3 py-2 no-underline
              ${active ? "font-[610] text-stone-950 bg-white" : "font-[510] text-neutral-600 hover:text-stone-900"}`}
                                >
                                    <span>{i.label}</span>
                                    {/* dấu > cho dễ bấm trên mobile */}
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
                                        <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </Link>
                            );
                        })}

                        {/* --- Nếu có user thì hiện avatar + logout --- */}
                        {user ? (
                            <div className="mt-2 flex items-center justify-between bg-white rounded-lg px-4 py-2 border border-zinc-200">
                                <Link href="/profile" className="flex items-center gap-3">
                                    <img
                                        src={user.ProfilePictureUrl || "/default-avatar.png"}
                                        alt="Avatar"
                                        className="w-8 h-8 rounded-full border border-zinc-300"
                                    />
                                    <span className="font-medium text-zinc-800">
                                        {user.UserFirstname || user.UserFullname || "User"}
                                    </span>
                                </Link>
                                <button
                                    onClick={handleLogout}
                                    className="text-sm px-3 py-1 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
                                >
                                    Logout
                                </button>
                            </div>
                        ) : (
                            <button
                                className="mt-3 w-full px-4 py-2 text-sm font-[510] rounded-lg bg-zinc-800 text-stone-50 hover:bg-zinc-700 transition-colors"
                                onClick={handleLoginClick}
                            >
                                Login
                            </button>
                        )}
                    </div>
                </div>
            )}


        </nav>
    );
}
