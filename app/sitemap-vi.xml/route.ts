// app/vi/sitemap/route.ts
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
  "privacy",
  "terms",
  "careers",
  "information-security",
  "docs",
  "blogs",
];

// Tạo cặp URL cho trang tĩnh (VI/EN)
function buildStaticAlternates(slug: string) {
  const vi = slug === "" ? `${BASE}/vi/` : `${BASE}/vi/${slug}/`;
  const en = slug === "" ? `${BASE}/en/` : `${BASE}/en/${slug}/`;
  return { vi, en };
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
        alternates.vi
          ? `<xhtml:link rel="alternate" hreflang="vi" href="${alternates.vi}"/>`
          : "",
        alternates.en
          ? `<xhtml:link rel="alternate" hreflang="en" href="${alternates.en}"/>`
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

  // --- Static pages (có alternates vi/en) ---
  const staticBlocks = STATIC_PAGES.map((slug) => {
    const { vi, en } = buildStaticAlternates(slug);
    return urlBlock({
      loc: vi,
      lastmod: nowIso,
      alternates: { vi, en, xDefault: en }, // để x-default trỏ EN
    });
  });

  // --- Blogs VI (kéo list VI; mỗi item đã có Group.Alternates) ---
  const blogRes = await secureAxiosRequestServer(
    `${BASE_URL}/api/blogs/getlist?limit=1000000&page=1&language=vi`
  );

  const blogs = blogRes?.data?.Data ?? [];

  // Với mỗi blog VI, lấy đường dẫn alternates từ trường Group.Alternates (nếu có)
  const blogBlocks = blogs.map((b: any) => {
    const viUrl = `${BASE}/vi/blogs/${b.Slug}/`;
    const enUrl =
      b?.Group?.Alternates?.en
        ? `${BASE}${b.Group.Alternates.en}`
        : undefined;

    const lastmod = new Date(
      b.ModifiedDate || b.CreatedDate || nowIso
    ).toISOString();

    return urlBlock({
      loc: viUrl,
      lastmod,
      alternates: {
        vi: viUrl,
        en: enUrl,
        xDefault: enUrl, // thường để x-default về EN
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
    headers: { "Content-Type": "application/xml" },
  });
}
