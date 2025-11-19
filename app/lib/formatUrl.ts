import { isLocale, type Locale } from "./i18n";

/**
 * Format URL để luôn có dạng /{lang}/xxx
 * @param path url gốc (có thể chưa có lang)
 * @param lang locale hiện tại
 */
export function formatUrl(path: string, lang: Locale): string {
  if (!path.startsWith("/")) path = `/${path}`;

  const seg = path.split("/")[1];
  
  // Nếu path đã có lang → return giữ nguyên dạng
  if (isLocale(seg)) {
    return path;
  }

  // Nếu chưa có → thêm /{lang}
  return `/${lang}${path}`;
}