"use client";

import { useMemo, useState } from "react";
import { FaFacebook, FaTelegram, FaLinkedin } from "react-icons/fa";
import { FaXTwitter, FaShare, FaQrcode } from "react-icons/fa6";
import { QRCodeCanvas } from "qrcode.react";

export default function ShareMenu() {
  const [open, setOpen] = useState(false);
  const [showQR, setShowQR] = useState(false);

  const currentUrl = useMemo(() => {
    if (typeof window === "undefined") return "";
    return window.location.href;
  }, []);

  const shareLinks = [
    {
      label: "Share on Facebook",
      icon: <FaFacebook />,
      url: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(currentUrl)}`,
      className: "text-[#1877F2] hover:brightness-110",
    },
    {
      label: "Share on Telegram",
      icon: <FaTelegram />,
      url: `https://t.me/share/url?url=${encodeURIComponent(currentUrl)}`,
      className: "text-[#0088CC] hover:brightness-110",
    },
    {
      label: "Share on LinkedIn",
      icon: <FaLinkedin />,
      url: `https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(currentUrl)}`,
      className: "text-[#0A66C2] hover:brightness-110",
    },
    {
      label: "Share on X",
      icon: <FaXTwitter />,
      url: `https://twitter.com/intent/tweet?url=${encodeURIComponent(currentUrl)}`,
      className: "text-black hover:text-stone-700",
    },
  ];

  return (
    <>
      <div className="fixed bottom-15 right-5 z-50">
        <div className="flex items-center gap-2">
          {open && (
            <div
              className="flex items-center gap-2 bg-white text-black rounded-2xl shadow-lg px-3 py-0 border"
              aria-label="Share actions"
            >
              {/* QR button */}
              <button
                onClick={() => setShowQR(true)}
                className="p-2 rounded-full text-pink-600 hover:bg-pink-100 transition"
                title="Show QR code"
                aria-label="Show QR code"
              >
                <FaQrcode size={20} />
              </button>

              <div className="mx-1 h-5 w-px bg-gray-200" />

              {/* Social icons */}
              <div className="flex items-center gap-2">
                {shareLinks.map((item, idx) => (
                  <a
                    key={idx}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={item.label}
                    aria-label={item.label}
                    className={`p-2 text-[20px] rounded-full transition ${item.className}`}
                  >
                    {item.icon}
                  </a>
                ))}
              </div>
            </div>
          )}

          {/* Toggle button */}
          <button
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="share-menu"
            title={open ? "Close share menu" : "Open share menu"}
            className="p-3 bg-stone-900 text-white rounded-full shadow-lg hover:bg-stone-800 transition focus:outline-none focus:ring-2 focus:ring-stone-300"
          >
            <FaShare size={20} />
          </button>
        </div>
      </div>

      {/* QR Overlay */}
      {showQR && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-[9999]"
          onClick={() => setShowQR(false)}
        >
          <div
            className="bg-white p-5 rounded-2xl shadow-2xl border animate-in zoom-in duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-stone-800 font-semibold text-center mb-3">
              Scan to open this page
            </h3>
            <QRCodeCanvas
              value={currentUrl}
              size={200}
              bgColor="#ffffff"
              fgColor="#ec4899"
              level="H"
            />
            <p className="mt-3 text-center text-sm text-stone-500">Tap anywhere outside to close</p>
          </div>
        </div>
      )}
    </>
  );
}
