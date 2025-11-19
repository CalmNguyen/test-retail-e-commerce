import "./globals.css";

export const metadata = {
  title: "Admin Panel",
  description: "Next.js product admin",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
