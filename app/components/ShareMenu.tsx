"use client";

import { useState } from "react";
import { FaFacebook, FaTelegram, FaLinkedin } from "react-icons/fa";
import { FaXTwitter, FaShare } from "react-icons/fa6";

export default function ShareMenu() {
  const [open, setOpen] = useState(false);
  const currentUrl = typeof window !== "undefined" ? window.location.href : "";

  const shareLinks = [
    {
      icon: <FaFacebook />,
      url: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(currentUrl)}`,
      color: "hover:text-blue-500",
    },
    {
      icon: <FaTelegram />,
      url: `https://t.me/share/url?url=${encodeURIComponent(currentUrl)}`,
      color: "hover:text-sky-400",
    },
    {
      icon: <FaLinkedin />,
      url: `https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(currentUrl)}`,
      color: "hover:text-blue-600",
    },
    {
      icon: <FaXTwitter />,
      url: `https://twitter.com/intent/tweet?url=${encodeURIComponent(currentUrl)}`,
      color: "hover:text-gray-800",
    },
  ];

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-center">
      <button
        onClick={() => setOpen(!open)}
        className="p-3 bg-blue-600 text-white rounded-full shadow-lg hover:bg-blue-700 transition"
      >
        <FaShare size={20} />
      </button>

      {open && (
        <div className="mt-2 bg-white text-black rounded-2xl shadow-lg p-2 flex flex-col gap-2 animate-in fade-in duration-200">
          {shareLinks.map((item, index) => (
            <a
              key={index}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`p-2 text-lg rounded-full transition ${item.color}`}
            >
              {item.icon}
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
