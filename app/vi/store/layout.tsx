// app/vi/store/layout.tsx
import type { Metadata } from 'next';
import Link from 'next/link';


export const metadata: Metadata = {
    title: 'Chợ Trao Đổi Tài Khoản Game | TTS For Free Store',
    description: 'Cộng đồng chia sẻ, trao đổi tài khoản game được kiểm duyệt. Không trực tiếp mua bán.',
    alternates: {
        languages: {
            en: 'https://ttsforfree.com/',
            vi: 'https://ttsforfree.com/vi/store',
        },
    },
    openGraph: {
        title: 'TTS Store — Trao đổi tài khoản game',
        description: 'Cộng đồng chia sẻ, trao đổi tài khoản game (đã kiểm duyệt).',
        type: 'website',
        url: 'https://ttsforfree.com/vi/store',
    },
};

export default function StoreLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi">
      <body className="min-h-dvh bg-white text-slate-900">
        {/* Container giữa trang */}
        <div className="mx-auto w-full max-w-6xl px-4 flex flex-col min-h-dvh">
          <header className="sticky top-0 z-40 border-b bg-white/80 backdrop-blur shadow-sm text-gray-700">
            <nav className="flex items-center gap-4 py-3 px-4">
              <Link href="/vi/store" className="font-semibold">
                Danh sách tài khoản
              </Link>
              <Link href="/vi/store/your-account" className="font-semibold">
                Tài khoản của bạn
              </Link>
            </nav>
          </header>

          <main className="flex-1 py-4">{children}</main>

          <footer className="p-6 text-sm text-slate-500 border-t mt-auto">
            <p>
              TTS For Free Store là nền tảng <strong>trao đổi / chia sẻ</strong> tài khoản game.
              Chúng tôi không trực tiếp mua bán.
            </p>
          </footer>
        </div>
      </body>
    </html>
  );
}