"use client";
import Link from "next/link";
import type { BlogViewModel } from "@/app/model/blog.model";

export default function LanguageSwitchInline({ blog }: { blog: BlogViewModel }) {
  const alts = blog.Group?.Alternates ?? {};
  const current = blog.Language;

  const langs = [
    { code: "en", label: "🇺🇸 English" },
    { code: "vi", label: "🇻🇳 Tiếng Việt" },
  ] as const;

  return (
    <div className="flex gap-2 mb-6 text-sm justify-end">
      {langs.map(({ code, label }) => {
        const href = (alts as any)[code] as string | undefined;
        const active = current === code;
        const disabled = !href;

        return (
          <Link
            key={code}
            href={href || "#"}
            aria-disabled={disabled}
            prefetch={false}
            title={disabled ? "Chưa có bản dịch" : ""}
            className={[
              "px-3 py-1 rounded-md transition-all",
              active && "bg-stone-900 text-white shadow-sm",
              !active && href && "bg-neutral-200 hover:bg-neutral-300",
              disabled && "opacity-40 cursor-not-allowed pointer-events-none",
            ]
              .filter(Boolean)
              .join(" ")}
          >
            {label}
          </Link>
        );
      })}
    </div>
  );
}
