"use client";

import { Lang } from "@/app/lib/meta-i18n";
import { useEffect, useState, MouseEvent } from "react";

interface TocItem {
    id: string;
    text: string;
    level: number; // 2 = h2, 3 = h3
}


function slugify(text: string, index: number) {
    const base = text
        .normalize("NFD") // bỏ dấu tiếng Việt
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9\s-]/g, "")
        .replace(/\s+/g, "-");

    return base || `section-${index}`;
}

function getLabels(lang: Lang) {
    if (lang === "vi") {
        return {
            title: "📑 Mục lục",
            collapse: "Thu gọn ▲",
            expand: "Mở rộng ▼",
            itemSuffix: "mục",
        };
    }

    // en
    return {
        title: "📑 Table of contents",
        collapse: "Collapse ▲",
        expand: "Expand ▼",
        itemSuffix: "items",
    };
}

export default function BlogBodyWithToc({
    html,
    lang = "en",
}: {
    html: string;
    lang?: Lang;
}) {
    const [toc, setToc] = useState<TocItem[]>([]);
    const [htmlWithIds, setHtmlWithIds] = useState<string>(html);
    const [isOpen, setIsOpen] = useState<boolean>(true);

    const labels = getLabels(lang);

    useEffect(() => {
        if (!html) {
            setToc([]);
            setHtmlWithIds("");
            return;
        }

        // parse html trên client
        const container = document.createElement("div");
        container.innerHTML = html;

        const headings = Array.from(
            container.querySelectorAll<HTMLHeadingElement>("h2, h3")
        );

        const items: TocItem[] = [];

        headings.forEach((h, index) => {
            const text = h.textContent || "";
            const level = h.tagName === "H2" ? 2 : 3;

            let id = h.id;
            if (!id) {
                id = slugify(text, index);

                // if (
                //     items.some((i) => i.id === id) ||
                //     container.querySelector(`#${id}`)
                // ) {
                //     id = `${id}-${index}`;
                // }
                const escapedId =
                    typeof CSS !== "undefined" && typeof CSS.escape === "function"
                        ? CSS.escape(id)
                        : id;

                if (
                    items.some((i) => i.id === id) ||
                    container.querySelector(`#${escapedId}`)
                ) {
                    id = `${id}-${index}`;
                }

                h.id = id;
            }

            items.push({ id, text, level });
        });

        setToc(items);
        setHtmlWithIds(container.innerHTML);
    }, [html]);

    const handleClickItem = (
        e: MouseEvent<HTMLAnchorElement>,
        id: string
    ) => {
        e.preventDefault();

        const target = document.getElementById(id);
        if (target) {
            const offset = 80; // nếu header của bạn fixed, chỉnh con số này
            const y =
                target.getBoundingClientRect().top + window.scrollY - offset;

            window.scrollTo({
                top: y,
                behavior: "smooth",
            });

            window.history.replaceState(null, "", `#${id}`);
        }

        // Nếu muốn click xong auto đóng, mở lại dòng này:
        // setIsOpen(false);
    };

    return (
        <div className="mt-4">
            {/* TOC */}
            {toc.length > 0 && (
                <nav className="mb-6 bg-slate-50 border border-slate-200 rounded-lg p-3 text-sm">
                    <div
                        className="w-full flex items-center justify-between text-left font-semibold mb-1"

                    >
                        <button
                            type="button"
                            className="w-full flex items-center justify-between text-left font-semibold mb-1"
                            onClick={() => setIsOpen((v) => !v)}
                        >
                            <span>{labels.title}</span>

                            <span className="text-xs text-slate-500">
                                {toc.length} {labels.itemSuffix} •{" "}
                                {isOpen ? labels.collapse : labels.expand}
                            </span>
                        </button>

                    </div>

                    {isOpen && (
                        <ul className="mt-2 space-y-1 max-h-[50vh] overflow-auto pr-1">
                            {toc.map((item) => (
                                <li
                                    key={item.id}
                                    className={
                                        item.level === 2
                                            ? "ml-0"
                                            : "ml-4 text-xs border-l border-slate-200 pl-2"
                                    }
                                >
                                    <a
                                        href={`#${item.id}`}
                                        onClick={(e) => handleClickItem(e, item.id)}
                                        className="block py-0.5 hover:underline text-slate-700"
                                    >
                                        {item.text}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    )}
                </nav>
            )}

            {/* Nội dung bài viết */}
            <article
                className="text-lg leading-relaxed prose max-w-none whitespace-pre-wrap break-words"
                dangerouslySetInnerHTML={{ __html: htmlWithIds }}
            />
        </div>
    );
}
