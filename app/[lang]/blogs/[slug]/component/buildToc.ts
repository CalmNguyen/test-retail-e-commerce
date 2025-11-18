// import * as cheerio from "cheerio";

// export interface TocItem {
//   id: string;
//   text: string;
//   level: number; // 2 = h2, 3 = h3
// }

// function slugify(text: string, index: number) {
//   const base = text
//     .normalize("NFD")
//     .replace(/[\u0300-\u036f]/g, "")
//     .toLowerCase()
//     .trim()
//     .replace(/[\u0300-\u036f]/g, "") // remove accents
//     .replace(/[^a-z0-9\s-]/g, "")
//     .replace(/\s+/g, "-");

//   return base || `section-${index}`;
// }

// export function buildToc(html: string | null | undefined): {
//   htmlWithIds: string;
//   toc: TocItem[];
// } {
//   if (!html) return { htmlWithIds: "", toc: [] };

//   const $ = cheerio.load(html);
//   const items: TocItem[] = [];

//   $("h2, h3").each((index, el) => {
//     const level = el.tagName === "h2" ? 2 : 3;
//     const text = $(el).text().trim();
//     let id = $(el).attr("id") || slugify(text, index);

//     if (items.some((i) => i.id === id)) {
//       id = `${id}-${index}`;
//     }

//     $(el).attr("id", id);

//     items.push({ id, text, level });
//   });

//   // Lấy lại HTML (chỉ phần body gốc)
//   const htmlWithIds = $.root().html() ?? "";

//   return { htmlWithIds, toc: items };
// }
