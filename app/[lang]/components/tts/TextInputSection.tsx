import { Lang } from "@/app/lib/meta-i18n";
import Link from "next/link";
import React from "react";

interface TextInputSectionProps {
    text: string;
    maxChars: number;
    onTextChange: (text: string) => void;
    lang: Lang;
}

const translations: Record<
    Lang,
    {
        placeholder: string;
        char: string;
        limitNote: string;
        recommendation: string;
    }
> = {
    en: {
        placeholder: "Type or paste your text here, then click Generate 👇",
        char: "characters. ",
        limitNote: "(Login to generate longer voice files)",
        recommendation:
            "You should remove newline characters to make the speech flow more smoothly. Sentences should have proper punctuation and should not be too long, as this can cause interruptions in the speech."
    },
    vi: {
        placeholder: "Nhập hoặc dán văn bản của bạn vào đây, sau đó nhấn Tạo giọng nói 👇",
        char: "kí tự. ",
        limitNote: "(Đăng nhập để tạo file giọng đọc dài hơn)",
        recommendation:
            "Bạn nên xóa các ký tự xuống dòng để giọng đọc mạch lạc hơn. Câu văn cần có dấu chấm câu đầy đủ và không quá dài để tránh ngắt quãng."
    }
};

const TextInputSection: React.FC<TextInputSectionProps> = ({
    text,
    maxChars,
    onTextChange,
    lang
}) => {
    const isOverLimit = text.length > maxChars;
    const t = translations[lang];

    return (
        <div>
            <textarea
                placeholder={t.placeholder}
                className="p-4 w-full text-base rounded-lg border-[0.5px] border-solid resize-none border-stone-400 border-opacity-50 h-[200px] sm:h-[300px] md:h-[348px] lg:h-[400px] bg-gray-100 text-stone-900 focus:outline-none focus:border-[0.5px] focus:border-black/50"
                value={text}
                onInput={(event) =>
                    onTextChange((event.target as HTMLTextAreaElement).value)
                }
                aria-label="Text to convert to speech"
            />

            <div
                className="mt-2 text-sm"
                style={{
                    color: isOverLimit ? "rgb(197, 40, 40)" : "rgb(138, 143, 152)"
                }}
            >
                <span>{text.length}</span>/<span>{maxChars} {t.char}</span> <Link href={`/${lang}/login`} className="underline hover:opacity-80 text-blue-400">
                    {t.limitNote}
                </Link>
            </div>

            <div className="mt-2 text-sm text-stone-600">
                {t.recommendation}
            </div>
        </div>
    );
};

export default React.memo(TextInputSection);