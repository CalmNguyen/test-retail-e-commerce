"use client";

import React, { useEffect, useState } from "react";
import { useRouter, usePathname } from 'next/navigation';
import { RootState } from "@/store";
// import { useSelector } from "react-redux";
import Cookies from "js-cookie";

export function Navigation() {

    // const user = useSelector((state: RootState) => state.user);

    // const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    // const router = useRouter();
    // const pathname = usePathname();

    // const handleLoginClick = () => {
    //     router.push('/login');
    // };
    // const isActive = (href: string) => {
    //     // console.log('Current pathname:', pathname, 'Checking href:', href);
    //     if (href === "/") return pathname === "/";
    //     return pathname?.startsWith(href);
    // };
    // const [user, setUser] = useState<any>(null);
    // useEffect(() => {
    //     const loadUser = () => {
    //         const storedUser = localStorage.getItem("userInfo");
    //         if (storedUser) {
    //             setUser(JSON.parse(storedUser));
    //         } else {
    //             const cookieUser = Cookies.get("userInfo");
    //             if (cookieUser) setUser(JSON.parse(cookieUser));
    //             else setUser(null);
    //         }
    //     };

    //     loadUser();

    //     // 🔁 Lắng nghe thay đổi từ localStorage (khi login/logout)
    //     const handleStorageChange = (event: StorageEvent) => {
    //         if (event.key === "userInfo") {
    //             loadUser();
    //         }
    //     };
    //     window.addEventListener("storage", handleStorageChange);
    //     console.log("User info updated from storage event.");

    //     // Dọn event khi unmount
    //     return () => {
    //         window.removeEventListener("storage", handleStorageChange);
    //     };
    // }, []);


    // const handleLogout = () => {
    //     localStorage.removeItem("token");
    //     localStorage.removeItem("refreshToken");
    //     localStorage.removeItem("userInfo");
    //     Cookies.remove("token");
    //     Cookies.remove("refreshToken");
    //     Cookies.remove("userInfo");
    //     setUser(null);
    //     window.location.reload();
    // };
    const router = useRouter();
    const pathname = usePathname();

    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [user, setUser] = useState<any>(null);

    const getUser = () => {
        try {
            const ls = localStorage.getItem("userInfo");
            if (ls) return JSON.parse(ls);
            const ck = Cookies.get("userInfo");
            return ck ? JSON.parse(ck) : null;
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

    const isActive = (href: string) => {
        if (href === "/") return pathname === "/";
        return pathname?.startsWith(href);
    };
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
    // const handleLogout = () => {
    //     // Xoá session
    //     localStorage.removeItem("token");
    //     localStorage.removeItem("refreshToken");
    //     localStorage.removeItem("userInfo");
    //     Cookies.remove("token");
    //     Cookies.remove("refreshToken");
    //     Cookies.remove("userInfo");

    //     setUser(null);

    //     // Phát tín hiệu cho cùng tab & đa tab
    //     window.dispatchEvent(new CustomEvent("auth:changed", { detail: { user: null } }));
    //     try {
    //         const bc = new BroadcastChannel("auth");
    //         bc.postMessage({ type: "logout" });
    //         bc.close();
    //     } catch { }

    //     // Làm tươi data (nếu có Server Components phụ thuộc cookie)
    //     router.refresh();
    // };
    return (
        <nav className="sticky top-0 px-0 py-5 border-b border-solid backdrop-blur-[20px] bg-neutral-10 bg-opacity-80 border-b-stone-100 border-b-opacity-10 z-[100]">
            <div className="w-full flex justify-between items-center px-6 py-0 mx-auto my-0 max-w-screen-lg cursor-pointer">
                <div className="flex items-center gap-3">
                    <img
                        src="/images/logo.webp" // 👈 thay bằng link thật
                        alt="TTS For Free Logo"
                        className="w-10 h-10 rounded-lg object-cover"
                    />
                    <span className="text-lg font-[600] text-yellow-400">TTS For Free</span>
                </div>

                {/* Desktop Navigation Links - hidden on mobile */}
                <div className="hidden md:flex gap-8">
                    <a
                        href="/"
                        className={`text-base no-underline ${isActive('/') ? "font-[610] text-stone-950" :
                            "font-[510] text-neutral-400"
                            }`}
                    >
                        Home
                    </a>
                    <a
                        href="/ocr"
                        className={`text-base no-underline ${isActive('/ocr/') ? "font-[610] text-stone-950" :
                            "font-[510] text-neutral-400"
                            }`}
                    >
                        Image To Text
                    </a>
                    <a
                        href="/speech-to-text"
                        className={`text-base no-underline ${isActive('/speech-to-text/') ? "font-[610] text-stone-950" :
                            "font-[510] text-neutral-400"
                            }`}
                    >
                        Speech To Text
                    </a>
                    <a
                        href="/blogs"
                        className={`text-base no-underline ${isActive('/blogs') ? "font-[610] text-stone-950" :
                            "font-[510] text-neutral-400"
                            }`}
                    >
                        Blog
                    </a>
                    {/* <a
                        href="/flight"
                        className={`text-base no-underline ${isActive('/flight') ? "font-[610] text-stone-950" :
                            "font-[510] text-neutral-400"
                            }`}
                    >
                        Lịch bay
                    </a> */}
                </div>

                {/* Desktop Login Button - hidden on mobile */}
                {/* {
                    !user && (
                        <button onClick={handleLoginClick} className="hidden md:block px-4 py-2 text-sm font-[510] rounded-lg bg-zinc-800 text-stone-50 hover:bg-zinc-700 transition-colors">
                            Login
                        </button>
                    )
                } */}
                <div className="hidden md:flex items-center gap-3 text-black">
                    {user ? (
                        <>
                            <img src={user.ProfilePictureUrl} alt="Avatar" className="w-8 h-8 rounded-full" />
                            <span className="font-medium">{user.UserFirstname || user.UserFullname || "User"}</span>
                            <button onClick={handleLogout} className="px-3 py-1 bg-red-600 text-white rounded-lg hover:bg-red-700">Logout</button>
                        </>
                    ) : (
                        <button onClick={handleLoginClick} className="px-4 py-2 bg-zinc-800 text-white rounded-lg hover:bg-zinc-700">Login</button>
                    )}
                </div>
                {/* <button onClick={handleLoginClick} className="hidden md:block px-4 py-2 text-sm font-[510] rounded-lg bg-zinc-800 text-stone-50 hover:bg-zinc-700 transition-colors">
                    Login
                </button> */}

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
                    <div className="flex flex-col gap-4">
                        <a
                            href="/"
                            className="text-base no-underline font-[510] text-stone-950 py-2"
                        >
                            Home
                        </a>
                        <a
                            href="/ocr"
                            className="text-base no-underline font-[510] text-neutral-400 py-2"
                        >
                            Image To Text
                        </a>
                        <a
                            href="/speech-to-text"
                            className="text-base no-underline font-[510] text-neutral-400 py-2"
                        >
                            Speech To Text
                        </a>
                        <a
                            href="/blogs"
                            className="text-base no-underline font-[510] text-neutral-400 py-2"
                        >
                            Blog
                        </a>

                        {/* --- Nếu có user thì hiện avatar + logout --- */}
                        {user ? (
                            <div className="flex items-center justify-between bg-white rounded-lg px-4 py-2 border border-zinc-200">
                                <div className="flex items-center gap-3">
                                    <img
                                        src={user.ProfilePictureUrl || "/default-avatar.png"}
                                        alt="Avatar"
                                        className="w-8 h-8 rounded-full border border-zinc-300"
                                    />
                                    <span className="font-medium text-zinc-800">
                                        {user.UserFirstname || user.UserFullname || "User"}
                                    </span>
                                </div>
                                <button
                                    onClick={handleLogout}
                                    className="text-sm px-3 py-1 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
                                >
                                    Logout
                                </button>
                            </div>
                        ) : (
                            <button
                                className="mt-2 w-full px-4 py-2 text-sm font-[510] rounded-lg bg-zinc-800 text-stone-50 hover:bg-zinc-700 transition-colors"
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
