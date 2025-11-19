"use client";

import { BASE_URL } from "@/app/lib/api";
import { secureAxiosRequestClient } from "@/app/utils/secureAxiosRequest.client";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

type FeedbackWidgetProps = {
    currentUrl?: string;     // nếu không truyền -> tự lấy window.location.href
    buttonClassName?: string;
    lang?: "en" | "vi";
    autoPopupDelayMs?: number; // delay tự popup (ms) - optional
};
const FEEDBACK_SUBMITTED_KEY = "tts_feedback_submitted";
export function FeedbackWidget({
    currentUrl,
    buttonClassName = "",
    lang = "en",
    autoPopupDelayMs = 90000,   // mặc định 60s
}: FeedbackWidgetProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState("");
    const [email, setEmail] = useState("");
    const [url, setUrl] = useState(currentUrl || "");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [status, setStatus] = useState<null | "success" | "error">(null);
    const [hasSubmitted, setHasSubmitted] = useState(false);
    // Text song ngữ
    const t = lang === "vi"
        ? {
            button: "💬 Góp ý",
            title: "Rất mong nhận được góp ý từ bạn",
            subtitle: "Phản hồi của bạn giúp mình cải thiện website TTS này 🙏",
            feedbackLabel: "Nội dung góp ý",
            feedbackRequired: "(bắt buộc)",
            feedbackPlaceholder:
                "Hãy cho mình biết điều gì chưa tốt hoặc bạn muốn cải thiện điều gì...",
            emailLabel: "Email (không bắt buộc)",
            emailPlaceholder: "Nếu bạn muốn mình liên hệ lại (không bắt buộc)",
            urlLabel: "Trang bạn đang xem",
            toastSuccess: "Gửi góp ý thành công",
            toastError: "Gửi góp ý thất bại",
            successMsg: "Cảm ơn bạn, mình đã nhận được góp ý ❤️",
            errorMsg: "Gửi thất bại, bạn vui lòng thử lại giúp mình nhé.",
            close: "Đóng",
            hideForever: "Ẩn mãi mãi",
            send: "Gửi góp ý",
            sending: "Đang gửi...",
            requiredStar: "*",
        }
        : {
            button: "💬 Feedback",
            title: "We’d love to hear your feedback",
            subtitle: "Your feedback helps us improve this TTS website 🙏",
            feedbackLabel: "Your feedback",
            feedbackRequired: "(required)",
            feedbackPlaceholder:
                "Tell us what went wrong or what you'd like us to improve...",
            emailLabel: "Email (optional)",
            emailPlaceholder: "If you’d like us to reply (optional)",
            urlLabel: "Current page URL",
            toastSuccess: "Feedback sent successfully",
            toastError: "Failed to send feedback",
            successMsg: "Thank you! We've received your feedback ❤️",
            errorMsg: "Something went wrong. Please try again.",
            close: "Close",
            hideForever: "Hide forever",
            send: "Send feedback",
            sending: "Sending...",
            requiredStar: "*",
        };

    useEffect(() => {
        if (!currentUrl && typeof window !== "undefined") {
            setUrl(window.location.href);
        }
    }, [currentUrl]);
    // Check xem user đã từng gửi feedback chưa (localStorage)
    useEffect(() => {
        if (typeof window === "undefined") return;

        const flag = window.localStorage.getItem(FEEDBACK_SUBMITTED_KEY);
        if (flag === "1") {
            setHasSubmitted(true);
        }
    }, []);

    // Auto popup: chỉ dành cho user CHƯA từng gửi feedback
    useEffect(() => {
        if (typeof window === "undefined") return;
        if (hasSubmitted) return;          // đã gửi rồi -> không auto popup nữa
        if (!autoPopupDelayMs) return;     // không truyền delay -> không auto popup

        const timer = window.setTimeout(() => {
            setIsOpen(true);
            setStatus(null);
            // KHÔNG set submitted ở đây, chỉ set khi họ gửi thành công
        }, autoPopupDelayMs);

        return () => window.clearTimeout(timer);
    }, [hasSubmitted, autoPopupDelayMs]);
    const handleHideForever = () => {
        window.localStorage.setItem(FEEDBACK_SUBMITTED_KEY, "1");
        setHasSubmitted(true);
        setIsOpen(false);
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!messages.trim()) return;

        setIsSubmitting(true);
        setStatus(null);

        try {
            const res = await secureAxiosRequestClient(
                `${BASE_URL}/api/feedback/create`,
                {
                    method: "POST",
                    data: {
                        messages,
                        email: email || null,
                        currentUrl: url || null,
                        lang, // nếu muốn lưu ngôn ngữ gửi feedback
                    },
                }
            );
            const data = res.data;

            if (data.Id > 0) {
                toast.success(data.Message || t.toastSuccess);
                setStatus("success");
                setMessages("");

                // ✅ Đánh dấu user đã từng gửi feedback
                if (typeof window !== "undefined") {
                    window.localStorage.setItem(FEEDBACK_SUBMITTED_KEY, "1");
                    setHasSubmitted(true);
                }

                return;
            }
            toast.error(data.Message || t.toastError);
            setStatus("error");
        } catch (err) {
            console.error(err);
            setStatus("error");
            toast.error(t.toastError);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <>
            {/* Nút mở feedback (floating) */}
            <button
                type="button"
                onClick={() => {
                    setIsOpen(true);
                    setStatus(null);
                }}
                className={
                    "fixed bottom-4 right-4 z-40 rounded-full px-4 py-2 text-sm font-medium shadow-lg bg-blue-600 text-white hover:bg-blue-700 transition " +
                    buttonClassName
                }
            >
                {t.button}
            </button>

            {/* Overlay + modal */}
            {isOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 text-stone-800">
                    <div className="bg-white rounded-xl shadow-xl w-full max-w-md mx-4 p-5 text-sm">
                        <div className="flex items-center justify-between mb-3">
                            <div>
                                <h2 className="font-semibold text-lg">
                                    {t.title}
                                </h2>
                                <p className="text-xs text-gray-500">
                                    {t.subtitle}
                                </p>
                            </div>
                            <button
                                type="button"
                                onClick={() => setIsOpen(false)}
                                className="text-gray-400 hover:text-gray-600"
                            >
                                ✕
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-3">
                            <div>
                                <label className="block text-xs font-medium mb-1">
                                    {t.feedbackLabel}{" "}
                                    <span className="text-red-600">
                                        {t.requiredStar} {t.feedbackRequired}
                                    </span>
                                </label>
                                <textarea
                                    className="w-full border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 min-h-[90px]"
                                    placeholder={t.feedbackPlaceholder}
                                    value={messages}
                                    onChange={(e) => setMessages(e.target.value)}
                                    required
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-medium mb-1">
                                    {t.emailLabel}
                                </label>
                                <input
                                    type="email"
                                    className="w-full border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    placeholder={t.emailPlaceholder}
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-medium mb-1">
                                    {t.urlLabel}
                                </label>
                                <input
                                    type="text"
                                    className="w-full border rounded-md px-3 py-2 text-xs text-gray-600 bg-gray-50"
                                    value={url}
                                    readOnly
                                />
                            </div>

                            {status === "success" && (
                                <p className="text-xs text-green-600">
                                    {t.successMsg}
                                </p>
                            )}
                            {status === "error" && (
                                <p className="text-xs text-red-600">
                                    {t.errorMsg}
                                </p>
                            )}

                            <div className="flex justify-end gap-2 pt-1">
                                <button
                                    type="button"
                                    onClick={() => setIsOpen(false)}
                                    className="px-3 py-1.5 text-xs rounded-md border border-gray-300 text-gray-600 hover:bg-gray-50"
                                    disabled={isSubmitting}
                                >
                                    {t.close}
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        handleHideForever();
                                    }}
                                    className="px-3 py-1.5 text-xs rounded-md border border-gray-300 text-gray-600 hover:bg-red-500 bg-red-300"
                                    disabled={isSubmitting}
                                >
                                    {t.hideForever}
                                </button>
                                <button
                                    type="submit"
                                    disabled={isSubmitting || !messages.trim()}
                                    className="px-4 py-1.5 text-xs rounded-md bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-60"
                                >
                                    {isSubmitting ? t.sending : t.send}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </>
    );
}
