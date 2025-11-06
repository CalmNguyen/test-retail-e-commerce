// app/en/sitemap/route.ts
import { NextResponse } from "next/server";
import { BASE_URL } from "@/app/lib/api";
import { secureAxiosRequestServer } from "@/app/utils/secureAxiosRequest.server";

const BASE = "https://ttsforfree.com";

// Các slug tĩnh không kèm lang
const STATIC_PAGES = [
  "",
  "books",
  "speech-to-text",
  "ocr",
  "contact",
  "about-us",
  "privacy-policy",
  "terms",
  "careers",
  "information-security",
  "docs",
  "blogs",
];

// Tạo cặp URL cho trang tĩnh (EN/VI)
function buildStaticAlternates(slug: string) {
  const en = slug === "" ? `${BASE}/en/` : `${BASE}/en/${slug}/`;
  const vi = slug === "" ? `${BASE}/vi/` : `${BASE}/vi/${slug}/`;
  return { en, vi };
}

function urlBlock({
  loc,
  lastmod,
  alternates, // { vi?: string; en?: string; xDefault?: string }
}: {
  loc: string;
  lastmod: string;
  alternates?: { vi?: string; en?: string; xDefault?: string };
}) {
  const altTags = alternates
    ? [
        alternates.en
          ? `<xhtml:link rel="alternate" hreflang="en" href="${alternates.en}"/>`
          : "",
        alternates.vi
          ? `<xhtml:link rel="alternate" hreflang="vi" href="${alternates.vi}"/>`
          : "",
        (alternates.xDefault || alternates.en)
          ? `<xhtml:link rel="alternate" hreflang="x-default" href="${
              alternates.xDefault || alternates.en
            }"/>`
          : "",
      ].join("")
    : "";

  return `<url>
  <loc>${loc}</loc>
  <lastmod>${lastmod}</lastmod>
  ${altTags}
</url>`;
}

export async function GET() {
  const nowIso = new Date().toISOString();

  // --- Static pages (có alternates en/vi) ---
  const staticBlocks = STATIC_PAGES.map((slug) => {
    const { en, vi } = buildStaticAlternates(slug);
    return urlBlock({
      loc: en,
      lastmod: nowIso,
      alternates: { en, vi, xDefault: en }, // x-default trỏ EN
    });
  });

  // --- Blogs EN (kéo list EN; mỗi item có Group.Alternates.vi nếu đã dịch) ---
  const blogRes = await secureAxiosRequestServer(
    `${BASE_URL}/api/blogs/getlist?limit=1000000&page=1&language=en`
  );

  const blogs = blogRes?.data?.Data ?? [];

  const blogBlocks = blogs.map((b: any) => {
    const enUrl = `${BASE}/en/blogs/${b.Slug}/`;
    const viUrl =
      b?.Group?.Alternates?.vi
        ? `${BASE}${b.Group.Alternates.vi}`
        : undefined;

    const lastmod = new Date(
      b.ModifiedDate || b.CreatedDate || nowIso
    ).toISOString();

    return urlBlock({
      loc: enUrl,
      lastmod,
      alternates: {
        en: enUrl,
        vi: viUrl,
        xDefault: enUrl, // x-default ưu tiên EN
      },
    });
  });

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset
  xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
  xmlns:xhtml="http://www.w3.org/1999/xhtml">
${staticBlocks.join("\n")}${blogBlocks.join("\n")}
</urlset>`;

  return new NextResponse(xml, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
}
