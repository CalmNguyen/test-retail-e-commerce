"use client";

import { useState } from "react";
import { FaFacebook, FaTelegram, FaLinkedin } from "react-icons/fa";
import { FaXTwitter, FaShare, FaQrcode } from "react-icons/fa6";
import { QRCodeCanvas } from "qrcode.react";

export default function ShareMenu() {
  const [open, setOpen] = useState(false);
  const [showQR, setShowQR] = useState(false);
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
    <>
      {/* Nút bật menu chia sẻ */}
      <div className="fixed bottom-5 right-5 z-50 flex flex-col items-center">
        <button
          onClick={() => setOpen(!open)}
          className="p-3 bg-blue-600 text-white rounded-full shadow-lg hover:bg-blue-700 transition"
          title="Chia sẻ trang này"
        >
          <FaShare size={20} />
        </button>

        {/* Menu chia sẻ */}
        {open && (
          <div className="mt-2 bg-white text-black rounded-2xl shadow-lg p-3 flex flex-col items-center gap-3 animate-in fade-in duration-200">
            {/* Nút mở QR */}
            <button
              onClick={() => setShowQR(true)}
              className="p-2 bg-pink-100 hover:bg-pink-200 rounded-full transition text-pink-600"
              title="Hiện mã QR"
            >
              <FaQrcode size={22} />
            </button>

            <div className="w-full h-px bg-gray-200" />

            {/* Các nút chia sẻ */}
            <div className="flex gap-3">
              {shareLinks.map((item, index) => (
                <a
                  key={index}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`p-2 text-xl rounded-full transition ${item.color}`}
                  title="Chia sẻ"
                >
                  {item.icon}
                </a>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Overlay QR toàn màn hình */}
      {showQR && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-[9999]"
          onClick={() => setShowQR(false)}
        >
          <div
            className="bg-white p-5 rounded-2xl shadow-2xl border border-pink-300 animate-in zoom-in duration-200"
            onClick={(e) => e.stopPropagation()} // tránh click tắt khi click QR
          >
            <h3 className="text-pink-700 font-semibold text-center mb-3">
              Quét mã để mở trang này ❤️
            </h3>
            <QRCodeCanvas
              value={currentUrl}
              size={200}
              bgColor="#ffffff"
              fgColor="#ec4899"
              level="H"
              includeMargin={false}
            />
          </div>
        </div>
      )}
    </>
  );
}
