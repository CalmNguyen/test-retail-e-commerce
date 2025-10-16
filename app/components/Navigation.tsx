"use client";

import React, { useState } from "react";
import { useRouter, usePathname } from 'next/navigation';
import { RootState } from "@/store";
// import { useSelector } from "react-redux";

export function Navigation() {
    
    // const user = useSelector((state: RootState) => state.user);
    
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const router = useRouter();
    const pathname = usePathname();

    const handleLoginClick = () => {
        router.push('/login');
    };
    const isActive = (href: string) => {
        // console.log('Current pathname:', pathname, 'Checking href:', href);
        if (href === "/") return pathname === "/";
        return pathname?.startsWith(href);
    };

    return (
        <nav className="sticky top-0 px-0 py-5 border-b border-solid backdrop-blur-[20px] bg-neutral-10 bg-opacity-80 border-b-stone-100 border-b-opacity-10 z-[100]">
            <div  className="w-full flex justify-between items-center px-6 py-0 mx-auto my-0 max-w-screen-lg cursor-pointer">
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
                        href="/chatai"
                        className={`text-base no-underline ${isActive('/chatai/') ? "font-[610] text-stone-950" :
                            "font-[510] text-neutral-400"
                            }`}
                    >
                        Talk with AI
                    </a>
                    <a
                        href="/blogs"
                        className={`text-base no-underline ${isActive('/blogs') ? "font-[610] text-stone-950" :
                            "font-[510] text-neutral-400"
                            }`}
                    >
                        Blog
                    </a>
                    <a
                        href="/flight"
                        className={`text-base no-underline ${isActive('/flight') ? "font-[610] text-stone-950" :
                            "font-[510] text-neutral-400"
                            }`}
                    >
                        Lịch bay
                    </a>
                </div>

                {/* Desktop Login Button - hidden on mobile */}
                {/* {
                    !user && (
                        <button onClick={handleLoginClick} className="hidden md:block px-4 py-2 text-sm font-[510] rounded-lg bg-zinc-800 text-stone-50 hover:bg-zinc-700 transition-colors">
                            Login
                        </button>
                    )
                } */}
                <button onClick={handleLoginClick} className="hidden md:block px-4 py-2 text-sm font-[510] rounded-lg bg-zinc-800 text-stone-50 hover:bg-zinc-700 transition-colors">
                            Login
                        </button>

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
                <div className="md:hidden px-6 py-4 bg-zinc-100 border-b border-stone-300 border-opacity-10 animate-slideDown border-radius-20">
                    <div className="flex flex-col gap-4">
                        <a
                            href="/"
                            className="text-base no-underline font-[510] text-stone-950 py-2"
                        >
                            Home
                        </a>
                        <a
                            href="/chatai"
                            className="text-base no-underline font-[510] text-neutral-400 py-2"
                        >
                            Talk with AI
                        </a>
                        <a
                            href="/blogs"
                            className="text-base no-underline font-[510] text-neutral-400 py-2"
                        >
                            Blog
                        </a>
                        <a
                            href="/flight"
                            className="text-base no-underline font-[510] text-neutral-400 py-2"
                        >
                            Lịch bay
                        </a>
                        {
                    // !user && (
                    //     <button className="mt-2 w-full px-4 py-2 text-sm font-[510] rounded-lg bg-zinc-800 text-stone-50 hover:bg-zinc-700 transition-colors"
                    //         onClick={handleLoginClick}
                    //     >
                    //         Login
                    //     </button>
                    // )
                    <button className="mt-2 w-full px-4 py-2 text-sm font-[510] rounded-lg bg-zinc-800 text-stone-50 hover:bg-zinc-700 transition-colors"
                            onClick={handleLoginClick}
                        >
                            Login
                        </button>
                }
                    </div>
                </div>
            )}
        </nav>
    );
}
