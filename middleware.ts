// middleware.ts
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const LOCALES = ["en", "vi"] as const;
// Tất cả đuôi tĩnh cần bỏ qua (ảnh, font, css/js, manifest, map, pdf,…)
const STATIC_EXT = /\.(?:png|jpg|jpeg|gif|webp|svg|ico|bmp|mp4|webm|mov|mp3|ogg|css|js|json|map|txt|xml|pdf|woff|woff2|ttf|eot|webmanifest)$/i;

export function middleware(req: NextRequest) {
  const url = req.nextUrl;
  const { pathname, search } = url
  console.log(pathname)
  // 1) Bỏ qua asset/API/admin/file tĩnh
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname.startsWith("/admin") ||   // nếu muốn chạy i18n cho /admin thì bỏ dòng này
    STATIC_EXT.test(pathname)
  ) {
    return NextResponse.next();
  }

  // 2) Nếu đã có prefix locale (/en|/vi) → cho qua
  const firstSeg = pathname.split("/")[1];
  if (LOCALES.includes(firstSeg as any)) {
    return NextResponse.next(); // ✅ đừng return trống
  }

  // 3) Redirect thêm prefix locale mặc định
  const locale = "en";
  const redirectURL = new URL(url);
  redirectURL.pathname =
    pathname === "/" ? `/${locale}` : `/${locale}${pathname}`;
  redirectURL.search = search;

  return NextResponse.redirect(redirectURL);
}

// 4) Matcher: chỉ chạy middleware cho “page routes”, bỏ qua tất cả file tĩnh
export const config = {
  matcher: [
    "/((?!_next|api|admin|sitemap\\.xml|sitemap-.*\\.xml|robots\\.txt|.*\\.(?:png|jpg|jpeg|gif|webp|svg|ico|bmp|mp4|webm|mov|mp3|ogg|css|js|json|map|txt|xml|pdf|html|woff|woff2|ttf|eot|php|cs|py|webmanifest)).*)",
  ],
};
