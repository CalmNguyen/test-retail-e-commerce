// // BgMusic.tsx
// "use client";
// import React, { useEffect, useRef, useState } from "react";

// export default function BgMusic({
//   src = "/audio/audio.mp3",
//   defaultVolume = 0.4,
// }: { src?: string; defaultVolume?: number }) {
//   const audioRef = useRef<HTMLAudioElement | null>(null);
//   const [ready, setReady] = useState(false);
//   const [playing, setPlaying] = useState(false);
//   const [muted, setMuted] = useState(true);
// useEffect(() => {
//   const unlock = async () => {
//     if (!audioRef.current) return;
//     audioRef.current.muted = false;
//     try { await audioRef.current.play(); setPlaying(true); setMuted(false); }
//     catch {}
//     window.removeEventListener("pointerdown", unlock, {capture:true} as any);
//   };
//   window.addEventListener("pointerdown", unlock, {capture:true});
//   return () => window.removeEventListener("pointerdown", unlock as any, {capture:true} as any);
// }, []);
//   useEffect(() => {
//     // Tạo thẻ audio trong DOM (ổn định hơn new Audio() với iOS)
//     const el = document.createElement("audio");
//     el.src = src.startsWith("/") ? src : "/" + src.replace(/^\.?\//, "");
//     el.loop = true;
//     el.preload = "auto";
//     el.volume = defaultVolume;
//     el.muted = true; // autoplay được nhưng không có tiếng
//     el.setAttribute("playsinline", "true"); // iOS
//     audioRef.current = el;

//     const onCanPlay = () => setReady(true);
//     const onPlay = () => setPlaying(true);
//     const onPause = () => setPlaying(false);

//     el.addEventListener("canplay", onCanPlay);
//     el.addEventListener("play", onPlay);
//     el.addEventListener("pause", onPause);

//     // Thử autoplay (muted)
//     el.play().catch(() => { /* bị chặn: chờ gesture */ });

//     // Gesture unlock: lần click đầu ở bất kỳ đâu sẽ bật tiếng
//     const unlock = async () => {
//       if (!audioRef.current) return;
//       try {
//         audioRef.current.muted = false;
//         await audioRef.current.play();
//         setMuted(false);
//         setPlaying(true);
//       } catch { /* vẫn bị chặn thì bấm nút thủ công */ }
//       window.removeEventListener("pointerdown", unlock, { capture: true } as any);
//     };
//     window.addEventListener("pointerdown", unlock, { capture: true });

//     // Pause khi tab ẩn
//     const onVis = () => {
//       if (!audioRef.current) return;
//       if (document.hidden) audioRef.current.pause();
//       else if (!audioRef.current.paused) audioRef.current.play().catch(()=>{});
//     };
//     document.addEventListener("visibilitychange", onVis);

//     return () => {
//       el.pause();
//       el.removeEventListener("canplay", onCanPlay);
//       el.removeEventListener("play", onPlay);
//       el.removeEventListener("pause", onPause);
//       document.removeEventListener("visibilitychange", onVis);
//       window.removeEventListener("pointerdown", unlock as any, { capture: true } as any);
//     };
//   }, [src, defaultVolume]);

//   const enableSound = async () => {
//     const el = audioRef.current;
//     if (!el) return;
//     el.muted = false;
//     try {
//       await el.play();
//       setMuted(false);
//       setPlaying(true);
//     } catch {}
//   };

//   const togglePlay = async () => {
//     const el = audioRef.current;
//     if (!el) return;
//     if (el.paused) { await el.play().catch(()=>{}); }
//     else { el.pause(); }
//   };

//   const setVolume = (v: number) => {
//     if (audioRef.current) audioRef.current.volume = v;
//   };

//   const toggleMute = () => {
//     if (!audioRef.current) return;
//     audioRef.current.muted = !audioRef.current.muted;
//     setMuted(audioRef.current.muted);
//   };

//   return (
//     <div className="fixed bottom-4 right-4 z-50 pointer-events-auto">
//       {ready ? (
//         <div className="flex items-center gap-2 bg-white/85 backdrop-blur px-3 py-2 rounded-full shadow">
//           <button onClick={togglePlay} title="Play/Pause">
//             {playing ? "⏸️" : "▶️"}
//           </button>
//           <input
//             type="range"
//             min={0} max={1} step={0.01}
//             defaultValue={defaultVolume}
//             onChange={(e) => setVolume(Number(e.target.value))}
//             title="Volume"
//           />
//           <button onClick={toggleMute} title="Mute/Unmute">
//             {muted ? "🔇" : "🔈"}
//           </button>
//           {muted && (
//             <button onClick={enableSound} className="px-2 py-1 rounded bg-pink-600 text-white">
//               Bật tiếng
//             </button>
//           )}
//         </div>
//       ) : null}
//     </div>
//   );
// }
// BgMusic.tsx
"use client";
import React, {
  useEffect, useRef, useState, forwardRef, useImperativeHandle,
} from "react";

export type BgMusicHandle = { enable: () => Promise<void> };

type Props = {
  src?: string;
  defaultVolume?: number;
  onPlayingChange?: (playing: boolean) => void;
  /** tăng số này khi bạn thay file để bust cache */
  version?: string | number;
};

const BgMusic = forwardRef<BgMusicHandle, Props>(function BgMusic(
  { src = "/audio/audio.mp3", defaultVolume = 0.35, onPlayingChange, version = 1 },
  ref
) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const initedRef = useRef(false); // chống double-init (StrictMode dev)
  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState(false);

  // chỉ init 1 lần
  useEffect(() => {
    if (initedRef.current) return;
    initedRef.current = true;

    const el = audioRef.current!;
    if (!el) return;

    // chuẩn hóa src + bust cache theo version
    const base = src.startsWith("/") ? src : "/" + src.replace(/^\.?\//, "");
    const url = `${base}${base.includes("?") ? "&" : "?"}v=${encodeURIComponent(
      String(version)
    )}`;
    el.src = url;

    el.loop = true;
    el.preload = "auto";
    el.volume = defaultVolume;
    el.muted = true; // cho phép autoplay
    el.setAttribute("playsinline", "true");

    const onCanPlay = () => setReady(true);
    const onPlay = () => { setPlaying(true); onPlayingChange?.(true); };
    const onPause = () => { setPlaying(false); onPlayingChange?.(false); };

    el.addEventListener("canplay", onCanPlay);
    el.addEventListener("play", onPlay);
    el.addEventListener("pause", onPause);

    // thử autoplay (muted)
    el.play().catch(() => { /* chờ click */ });

    return () => {
      // ⚠️ KHÔNG el.pause() ở đây để tránh StrictMode dev “bật rồi tắt ngay”
      el.removeEventListener("canplay", onCanPlay);
      el.removeEventListener("play", onPlay);
      el.removeEventListener("pause", onPause);
    };
  }, [src, defaultVolume, version, onPlayingChange]);

  useImperativeHandle(ref, () => ({
    enable: async () => {
      const el = audioRef.current;
      if (!el) return;
      el.muted = false;
      try { await el.play(); } catch {}
    },
  }), []);

  return (
    <>
      {/* audio nằm trong DOM giúp ổn định trên iOS/Safari */}
      <audio ref={audioRef} />
      {/* indicator nhỏ (optional) */}
      {ready && (
        <div className="fixed bottom-4 right-4 z-50 pointer-events-none">
          <div className="px-2 py-1 text-xs rounded-full bg-white/70 backdrop-blur shadow">
            {playing ? "🎵 Đang phát" : "🔇 Chưa bật"}
          </div>
        </div>
      )}
    </>
  );
});

export default BgMusic;
