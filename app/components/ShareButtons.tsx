"use client";

import { useState } from "react";
import { FaShareAlt, FaFacebookF, FaTelegramPlane, FaLinkedinIn, FaYoutube } from "react-icons/fa";

export default function ShareButtons() {
  const [open, setOpen] = useState(false);
  const currentUrl = typeof window !== "undefined" ? window.location.href : "";

  const shareLinks = [
    {
      icon: <FaFacebookF />,
      url: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(currentUrl)}`,
      color: "bg-blue-600",
    },
    {
      icon: <FaTelegramPlane />,
      url: `https://t.me/share/url?url=${encodeURIComponent(currentUrl)}`,
      color: "bg-sky-500",
    },
    {
      icon: <FaLinkedinIn />,
      url: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(currentUrl)}`,
      color: "bg-blue-700",
    },
    {
      icon: <FaYoutube />,
      url: `https://www.youtube.com/`,
      color: "bg-red-600",
    },
  ];

  return (
    <div className="fixed bottom-6 right-6 flex flex-col items-end gap-3 z-50">
      {/* Các nút chia sẻ */}
      <div
        className={`flex flex-col items-end gap-2 transition-all duration-300 ${
          open ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6 pointer-events-none"
        }`}
      >
        {shareLinks.map((s, i) => (
          <a
            key={i}
            href={s.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`text-white p-3 rounded-full shadow-lg ${s.color} hover:scale-110 transition-transform`}
          >
            {s.icon}
          </a>
        ))}
      </div>

      {/* Nút chính */}
      <button
        onClick={() => setOpen(!open)}
        className="p-4 rounded-full bg-zinc-800 text-white shadow-lg hover:bg-zinc-700 transition-transform hover:scale-105"
      >
        <FaShareAlt className="text-xl" />
      </button>
    </div>
  );
}
