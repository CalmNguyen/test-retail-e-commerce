// app/sitemap.ts
import { MetadataRoute } from "next";
import { BASE_URL } from "@/app/lib/api";
import { secureAxiosRequestServer } from "@/app/utils/secureAxiosRequest.server";

const BASE = "https://ttsforfree.com";
const ALL_LANGS = ["en", "vi"] as const;
type Lang = (typeof ALL_LANGS)[number];

type BlogDto = {
  Id: number;
  Slug: string;
  Lang?: string | null;     // "en" | "vi" | null (legacy)
  ParentId?: number | null; // null = root
  CreatedDate?: string;
  UpdatedDate?: string;
};

// ——— Nếu API đã có filter theo lang, bạn có thể bật cách fetch đôi:
// const fetchBlogs = async () => {
//   const [en, vi] = await Promise.all([
//     secureAxiosRequestServer(`${BASE_URL}/api/blogs/getlist?limit=1000000&page=1&lang=en`),
//     secureAxiosRequestServer(`${BASE_URL}/api/blogs/getlist?limit=1000000&page=1&lang=vi`),
//   ]);
//   return [...(en.data?.Data ?? []), ...(vi.data?.Data ?? [])] as BlogDto[];
// };

const fetchBlogs = async () => {
  const res = await secureAxiosRequestServer(
    `${BASE_URL}/api/blogs/getlist?limit=1000000&page=1`
  );
  return (res.data?.Data ?? []) as BlogDto[];
};

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();

  // 1) Static pages: nếu trang nào chưa có bản dịch, CHỈ xuất ngôn ngữ có thật
  // (tạm thời assume cả en/vi đều có; sau này có thể cấu hình danh sách nào thiếu để bỏ bớt)
  const staticPaths = [
    "/",
    "/books",
    "/speech-to-text",
    "/ocr",
    "/contact",
    "/about-us",
    "/privacy-policy",
    "/terms",
    "/careers",
    "/information-security",
    "/docs",
    "/blogs",
  ];

  const out: MetadataRoute.Sitemap = [];

  for (const p of staticPaths) {
    const alt: Record<string, string> = {};
    for (const L of ALL_LANGS) {
      alt[L === "en" ? "en-US" : "vi-VN"] = `${BASE}/${L}${p === "/" ? "" : p}`;
    }
    // x-default (tuỳ chọn, SEO-friendly)
    // @ts-ignore next types chưa expose x-default, nhưng vẫn hợp lệ theo spec XML
    alt["x-default"] = `${BASE}/en${p === "/" ? "" : p}`;

    for (const L of ALL_LANGS) {
      out.push({
        url: `${BASE}/${L}${p === "/" ? "" : p}`,
        lastModified: now,
        alternates: { languages: alt },
        changeFrequency: p === "/" || p === "/blogs" ? "daily" : "weekly",
        priority: p === "/" ? 1.0 : p === "/blogs" ? 0.9 : 0.7,
      });
    }
  }

  // 2) Blogs: chỉ xuất theo NGÔN NGỮ CÓ THẬT
  const blogs = await fetchBlogs();

  // Chuẩn hoá: gán lang mặc định 'en' nếu thiếu (giai đoạn chuyển tiếp)
  const normalized = blogs.map((b) => ({
    ...b,
    Lang: (b.Lang?.toLowerCase() as Lang) ?? ("en" as Lang),
    GroupId: b.ParentId ?? b.Id,
    lastModified: new Date(b.UpdatedDate || b.CreatedDate || Date.now()),
  }));

  // Group theo GroupId
  const groups = new Map<
    number,
    { byLang: Map<Lang, BlogDto & { GroupId: number; lastModified: Date }> }
  >();

  for (const b of normalized) {
    const g = groups.get(b.GroupId) ?? { byLang: new Map() };
    // chỉ nhận các lang hợp lệ trong ALL_LANGS
    if ((ALL_LANGS as readonly string[]).includes(b.Lang as string)) {
      g.byLang.set(b.Lang as Lang, b as any);
    }
    groups.set(b.GroupId, g);
  }

  // Với mỗi nhóm, chỉ sinh URL cho các lang tồn tại, alternates cũng chỉ gồm những lang đó
  for (const [, g] of groups) {
    const langsPresent = Array.from(g.byLang.keys()); // ví dụ: ["en"] hoặc ["en","vi"]

    // Nếu nhóm chưa có bản dịch VI (đang chờ), sitemap KHÔNG sinh /vi/ cho bài đó
    for (const L of langsPresent) {
      const item = g.byLang.get(L)!;
      const url = `${BASE}/${L}/blogs/${item.Slug}`;

      // Build alternates chỉ từ các lang present
      const alt: Record<string, string> = {};
      for (const l2 of langsPresent) {
        alt[l2 === "en" ? "en-US" : "vi-VN"] = `${BASE}/${l2}/blogs/${g.byLang.get(l2)!.Slug}`;
      }
      // (tuỳ chọn) x-default trỏ EN nếu EN tồn tại, ngược lại trỏ về lang đầu tiên
      // @ts-ignore
      alt["x-default"] =
        (g.byLang.has("en") ? `${BASE}/en/blogs/${g.byLang.get("en")!.Slug}` : url);

      out.push({
        url,
        lastModified: item.lastModified,
        alternates: { languages: alt },
        changeFrequency: "daily",
        priority: 0.9,
      });
    }
  }

  return out;
}
