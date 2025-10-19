"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import BgMusic, { BgMusicHandle } from "./BgMusic";
import { QRCodeCanvas } from "qrcode.react";

export default function GiftPage() {
    const words = useMemo(
        () => [
            "Tình thương",
            "Tình yêu",
            "Sự chăm sóc",
            "Chia sẻ",
            "Quan tâm",
            "Thấu hiểu",
            "Ấm áp",
            "Hi sinh",
        ],
        []
    );

    const pathRef = useRef<SVGPathElement | null>(null);
    const [dots, setDots] = useState<{ x: number; y: number }[]>([]);
    const [fillProgress, setFillProgress] = useState(0);

    // Vẽ chấm viền tim
    useEffect(() => {
        const path = pathRef.current;
        if (!path) return;
        const length = path.getTotalLength();
        const count = 240;
        const pts: { x: number; y: number }[] = [];
        for (let i = 0; i < count; i++) {
            const p = path.getPointAtLength((i / count) * length);
            pts.push({ x: p.x, y: p.y });
        }
        setDots(pts);
    }, []);

    // Lịch chữ rơi 1 lần để tăng fill
    const FALL_DURATION = 6.2;
    const REACH_FRACTION = 0.65;
    const fallOnceItems = useMemo(() => {
        const N = 16;
        const items: { id: string; word: string; delay: number; left: number }[] = [];
        for (let i = 0; i < N; i++) {
            const word = words[i % words.length];
            const delay = (i * 0.6) % 6;
            const left = 25 + Math.random() * 60;
            items.push({ id: `once-${i}`, word, delay, left });
        }
        return items;
    }, [words]);

    useEffect(() => {
        const step = 1 / fallOnceItems.length;
        const timers: number[] = [];
        fallOnceItems.forEach((item) => {
            const hitAtMs = (item.delay + FALL_DURATION * REACH_FRACTION) * 1000;
            const t = window.setTimeout(() => {
                setFillProgress((p) => Math.min(1, p + step));
            }, hitAtMs);
            timers.push(t);
        });
        return () => timers.forEach(clearTimeout);
    }, [fallOnceItems]);

    // Chữ rơi nền (không tăng fill)
    //   const fallLoopItems = useMemo(() => {
    //     const items: { id: string; word: string; delay: number; left: number }[] = [];
    //     for (let i = 0; i < 8; i++) {
    //       const word = words[(i + 3) % words.length];
    //       const delay = (i * 0.9) % 7.2;
    //       const left = 18 + Math.random() * 64;
    //       items.push({ id: `loop-${i}`, word, delay, left });
    //     }
    //     return items;
    //   }, [words]);
    const fallLoopItems = useMemo(() => {
        const items: { id: string; word: string; delay: number; left: number }[] = [];
        const count = 8;
        for (let i = 0; i < count; i++) {
            const word = words[(i + 3) % words.length];
            const delay = (i * 0.9) % 7.2;
            // chia đều từ 20% → 80%, mỗi chữ lệch ngẫu nhiên ±2%
            const baseLeft = 20 + (i * 60) / (count - 1);
            const left = baseLeft + (Math.random() - 0.5) * 4; // lệch nhẹ
            items.push({ id: `loop-${i}`, word, delay, left });
        }
        return items;
    }, [words]);
    const musicRef = useRef<BgMusicHandle | null>(null);
  const [showConsent, setShowConsent] = useState(true);

  // nếu user đã bấm và nhạc chạy → tự ẩn popup
  const handlePlayingChange = (playing: boolean) => {
    if (playing) setShowConsent(false);
  };
  const [showThankYou, setShowThankYou] = useState(false);
  const handleEnableMusic = async () => {
    setShowConsent(false);
    const t = setTimeout(() => setShowThankYou(true), 12_000);
    await musicRef.current?.enable();
    // nếu vẫn chưa play (do policy), popup vẫn hiện; thường thì sau 1 click sẽ ok
  };
    return (
        <main
  className="
    min-h-[100dvh] flex justify-center
    items-start sm:items-center      /* <-- mobile không căn giữa dọc */
    pt-4 sm:pt-0                     /* <-- đệm trên cho mobile */
    p-3 sm:p-4 text-black
  "
  style={{
    paddingBottom: "calc(env(safe-area-inset-bottom, 0px) + 8px)",
    background:
      "radial-gradient(1200px 600px at 50% 10%, rgba(236,72,153,0.18), transparent), linear-gradient(#fff1f2,#f5f3ff)",
  }}
>
            <div
                className="
          relative w-full max-w-[700px]
          aspect-[9/16] sm:aspect-[10/16] md:max-w-[980px] md:aspect-[16/9]
          rounded-3xl bg-white/70 backdrop-blur-md shadow-[0_10px_40px_rgba(236,72,153,0.18)]
          border border-pink-200/50 overflow-hidden
        "
            >
                {/* <AmbientDust /> */}
                {/* Test chỉ để debug */}

                {/* <BgMusic src="/audio/audio-v2.mp3" defaultVolume={0.35} /> */}
{/* Nhạc nền */}
        <BgMusic
          ref={musicRef}
          src="/audio/audio-v2.mp3"
          defaultVolume={0.35}
          onPlayingChange={handlePlayingChange}
        />

        {/* Popup “Mẹ yêu ơi, chạm vào đây nè” */}
        {showConsent && (
          <button
            onClick={handleEnableMusic}
            className="
              absolute inset-0 z-50 flex flex-col items-center justify-center
              bg-gradient-to-b from-white/70 to-pink-50/80 backdrop-blur-md
              text-pink-700 text-center px-6
            "
            style={{ pointerEvents: "auto" }}
          >
            <div className="animate-bounce mb-4 text-5xl">💖</div>
            <h3 className="text-2xl sm:text-3xl font-bold mb-2 drop-shadow">
              Mẹ ơi, bấm vô đây đi… con tổng kết thử trong mấy năm nay mẹ đã đầu tư cho con: 1000 bữa cơm, 2000 cái la, và vô số cái ôm 💖
            </h3>
            <p className="text-base sm:text-lg opacity-80">
              Chỉ cần chạm một cái để bật nhạc nền nha mẹ 💗
            </p>
            <span className="mt-5 inline-flex items-center gap-2 px-5 py-2 rounded-full bg-pink-600 text-white shadow">
              ▶️ Bật nhạc
            </span>
          </button>
        )}
         {showThankYou && (
          <button
            onClick={() => setShowThankYou(false)}
            className="
              absolute inset-0 z-50 flex flex-col items-center justify-center
              bg-gradient-to-b from-white/70 to-pink-50/80 backdrop-blur-md
              text-pink-700 text-center px-6
            "
            style={{ pointerEvents: "auto" }}
          >
            <div className="animate-bounce mb-4 text-5xl">💖</div>
            <h3 className="text-2xl sm:text-3xl font-bold mb-2 drop-shadow">
              Mẹ ơi chỗ đầu tư không lời này cho con nợ tạm lại nha hehe
            </h3>
          </button>
        )}
                <div className="absolute inset-0 grid place-items-center pointer-events-none">
                    <HeartWithDotsAndFill dots={dots} pathRef={pathRef} fillProgress={fillProgress} />
                    {/* <CircularRunnerText text="Chúc bạn một ngày 20-10 thật vui vẻ và tràn ngập yêu thương" /> */}
                </div>

                <div className="absolute inset-0 pointer-events-none">
                    {fallOnceItems.map((it) => (
                        <FallingWord
                            key={it.id}
                            word={it.word}
                            delay={it.delay}
                            left={it.left}
                            duration={FALL_DURATION}
                            infinite={false}
                            strong
                        />
                    ))}
                </div>

                <div className="absolute inset-0 pointer-events-none">
                    {fallLoopItems.map((it) => (
                        <FallingWord
                            key={it.id}
                            word={it.word}
                            delay={it.delay}
                            left={it.left}
                            duration={FALL_DURATION}
                            infinite
                        />
                    ))}
                </div>

                <div
  className="absolute inset-x-3 text-center sm:hidden"
  style={{ top: "clamp(60vh, 68vh, 72vh)" }} // 60–72vh tùy máy
>
  <p className="mx-auto max-w-[92%] inline-block rounded-full bg-white/70 backdrop-blur px-3 py-1.5
                 text-[clamp(12px,3.8vw,15px)] leading-tight font-semibold text-pink-700
                 drop-shadow-[0_1px_0_rgba(255,255,255,0.8)]">
    “Chúc mẹ 20/10 thật vui, luôn khỏe mạnh và hạnh phúc — con yêu mẹ nhất trên đời 💗”
  </p>
</div>

{/* >= SM: vẫn ở đáy nhưng có đệm safe-area + khoảng cách rõ */}
<div
  className="absolute inset-x-4 text-center hidden sm:block"
  style={{ bottom: "calc(env(safe-area-inset-bottom, 0px) + 16px)" }}
>
  <p className="inline-block rounded-full bg-white/60 backdrop-blur px-3 py-1.5
                 text-[clamp(12px,2.5vw,16px)] leading-tight font-semibold text-pink-700
                 drop-shadow-[0_1px_0_rgba(255,255,255,0.8)]">
    “Chúc mẹ 20/10 thật vui, luôn khỏe mạnh và hạnh phúc — con yêu mẹ nhất trên đời 💗”
  </p>
</div>
            </div>
          

        </main>
    );
}

function HeartWithDotsAndFill({
    dots,
    pathRef,
    fillProgress,
}: {
    dots: { x: number; y: number }[];
    pathRef: React.RefObject<SVGPathElement | null>;
    fillProgress: number;
}) {
    const HEART_W = 460;
    const HEART_H = 400;
    const fillHeight = HEART_H * fillProgress;
    const fillY = HEART_H - fillHeight;

    return (
        <svg
            viewBox={`0 0 ${HEART_W} ${HEART_H}`}
            className="w-[72vw] sm:w-[64vw] md:w-[56vw] lg:w-[520px] drop-shadow-[0_10px_40px_rgba(236,72,153,0.28)]"
        >
            <defs>
                <path
                    id="heartPath"
                    ref={pathRef}
                    d="
            M230,390
            C 10,260, 10,120, 120,80
            C 200,50, 230,110, 230,130
            C 230,110, 260,50, 340,80
            C 450,120, 450,260, 230,390
            Z
          "
                    fill="none"
                    stroke="none"
                />
                <clipPath id="heartClip">
                    <use href="#heartPath" />
                </clipPath>
                <radialGradient id="dotGrad" cx="50%" cy="50%">
                    <stop offset="0%" stopColor="#fde2e8" />
                    <stop offset="60%" stopColor="#f9a8d4" />
                    <stop offset="100%" stopColor="#ec4899" />
                </radialGradient>
                <linearGradient id="fillGrad" x1="0" x2="0" y1="1" y2="0">
                    <stop offset="0%" stopColor="#ec4899" stopOpacity="0.9" />
                    <stop offset="70%" stopColor="#f472b6" stopOpacity="0.85" />
                    <stop offset="100%" stopColor="#fbcfe8" stopOpacity="0.8" />
                </linearGradient>
            </defs>

            <ellipse cx="230" cy="230" rx="160" ry="132" fill="url(#dotGrad)" opacity="0.15" />

            {/* Lớp fill dâng lên */}
            <g clipPath="url(#heartClip)">
                <rect x="0" y={fillY} width={HEART_W} height={fillHeight} fill="url(#fillGrad)" />
                <WaveTop y={fillY} width={HEART_W} />
            </g>

            {/* Dots viền */}
            <g>
                {dots.map((p, i) => (
                    <circle
                        key={i}
                        cx={p.x}
                        cy={p.y}
                        r={Math.random() * 2.1 + 1.6}
                        fill="url(#dotGrad)"
                        opacity={0.9}
                        style={{
                            animation: `dotPulse ${2 + (i % 10) * 0.05}s ease-in-out ${(i % 16) * 0.03}s infinite`,
                        }}
                    />
                ))}
            </g>

            <use href="#heartPath" stroke="#ec4899" strokeWidth="3" opacity="0.5" />
            <use href="#heartPath" stroke="#be185d" strokeWidth="1.2" opacity="0.25" />
        </svg>
    );
}

function WaveTop({ y, width }: { y: number; width: number }) {
    const amp = 6;
    const waveY = Math.max(0, y - 2);
    const d = `
    M 0 ${waveY}
    C ${width * 0.2} ${waveY - amp}, ${width * 0.3} ${waveY + amp}, ${width * 0.5} ${waveY}
    S ${width * 0.8} ${waveY - amp}, ${width} ${waveY}
    L ${width} ${waveY + 12}
    L 0 ${waveY + 12}
    Z
  `;
    return <path d={d} fill="rgba(255,255,255,0.22)" />;
}

function FallingWord({
    word,
    delay = 0,
    left = 50,
    duration = 6.2,
    infinite = false,
    strong = false,
}: {
    word: string;
    delay?: number;
    left?: number;
    duration?: number;
    infinite?: boolean;
    strong?: boolean;
}) {
    return (
        <span
            aria-hidden
            className={[
                "absolute",
                strong ? "font-bold text-pink-700" : "font-semibold text-pink-700/90",
                // cỡ chữ responsive
                "text-[clamp(13px,3.6vw,18px)] sm:text-[clamp(14px,2.2vw,20px)]",
                "select-none z-20", // đảm bảo nằm trên trái tim
            ].join(" ")}
            style={{
                // BẮT BUỘC: khởi tạo top âm để nằm ngoài khung, sau đó keyframes sẽ kéo xuống
                top: "-12%",
                left: `${left}%`,
                transform: "translateX(-50%)", // chỉ giữ translateX
                animation: `fallTop ${duration}s ${delay}s linear ${infinite ? "infinite" : "1"}`,
                textShadow:
                    "0 1px 0 rgba(255,255,255,0.85), 0 6px 16px rgba(236,72,153,0.35)",
                whiteSpace: "nowrap",
                pointerEvents: "none",
            }}
        >
            {word}
        </span>
    );
}


function AmbientDust() {
    const count = 26;
    const dots = Array.from({ length: count }).map((_, i) => ({
        id: i,
        top: Math.random() * 100,
        left: Math.random() * 100,
        size: Math.random() * 3.2 + 2.2,
        delay: Math.random() * 5,
        dur: 6 + Math.random() * 4,
    }));
    return (
        <div className="absolute inset-0 overflow-hidden">
            {dots.map((d) => (
                <i
                    key={d.id}
                    className="absolute rounded-full bg-pink-300/50"
                    style={{
                        top: `${d.top}%`,
                        left: `${d.left}%`,
                        width: d.size,
                        height: d.size,
                        boxShadow: "0 0 14px rgba(236, 72, 153, 0.38)",
                        animation: `drift ${d.dur}s ${d.delay}s ease-in-out infinite`,
                    }}
                />
            ))}
        </div>
    );
}
