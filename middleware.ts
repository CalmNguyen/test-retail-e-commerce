// middleware.ts
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const PUBLIC_FILE = /\.(.*)$/;
// Ngôn ngữ hỗ trợ
const LOCALES = ["en", "vi"] as const;

export function middleware(req: NextRequest) {
  const url = req.nextUrl;
  const { pathname, search } = url;

  // Bỏ qua asset, api, file tĩnh
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname.startsWith("/admin") ||
    PUBLIC_FILE.test(pathname)
  ) {
    return;
  }

  // Nếu đã có prefix locale (/en, /vi) -> cho qua
  const firstSeg = pathname.split("/")[1];
  if (LOCALES.includes(firstSeg as any)) {
    return;
  }

  // Chọn locale mặc định (SEO-stable: en). Bạn có thể đổi thành 'vi' nếu muốn.
  const locale = "en";

  // Redirect giữ nguyên path & query:
  // "/"        -> "/en"
  // "/x"       -> "/en/x"
  // "/a/b?c=1" -> "/en/a/b?c=1"
  const redirectURL = new URL(url);
  redirectURL.pathname = pathname === "/" ? `/${locale}` : `/${locale}${pathname}`;
  redirectURL.search = search;

  return NextResponse.redirect(redirectURL);
}

// Khuyên dùng matcher để middleware chỉ chạy cho các route page
export const config = {
  matcher: [
    // loại trừ _next, api, và file có dấu chấm (.*)
    "/((?!_next|api|.*\\..*).*)",
  ],
};
