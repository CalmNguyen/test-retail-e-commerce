"use client";
import { usePathname } from "next/navigation";
import { FaFacebookF, FaLinkedinIn, FaTelegramPlane, FaYoutube } from "react-icons/fa";

export function SocialShare() {
  const pathname = usePathname();
  const currentUrl = typeof window !== "undefined" ? window.location.origin + pathname : "";

  const shareLinks = {
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(currentUrl)}`,
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(currentUrl)}`,
    telegram: `https://t.me/share/url?url=${encodeURIComponent(currentUrl)}&text=Check this out!`,
    youtube: "https://www.youtube.com/@yourchannel", // 🔧 thay bằng channel của bạn
  };

  return (
    <div className="fixed bottom-6 right-6 flex flex-col gap-3 z-50">
      <a
        href={shareLinks.facebook}
        target="_blank"
        rel="noopener noreferrer"
        className="p-3 bg-blue-600 text-white rounded-full shadow-lg hover:bg-blue-700 transition"
        title="Share on Facebook"
      >
        <FaFacebookF size={18} />
      </a>
      <a
        href={shareLinks.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        className="p-3 bg-sky-700 text-white rounded-full shadow-lg hover:bg-sky-800 transition"
        title="Share on LinkedIn"
      >
        <FaLinkedinIn size={18} />
      </a>
      <a
        href={shareLinks.telegram}
        target="_blank"
        rel="noopener noreferrer"
        className="p-3 bg-cyan-600 text-white rounded-full shadow-lg hover:bg-cyan-700 transition"
        title="Share on Telegram"
      >
        <FaTelegramPlane size={18} />
      </a>
      <a
        href={shareLinks.youtube}
        target="_blank"
        rel="noopener noreferrer"
        className="p-3 bg-red-600 text-white rounded-full shadow-lg hover:bg-red-700 transition"
        title="Visit YouTube Channel"
      >
        <FaYoutube size={18} />
      </a>
    </div>
  );
}
