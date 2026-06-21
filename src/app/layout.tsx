import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "HocMai – Học Kỹ Năng AI & Kiếm Tiền Online",
  description: "Nền tảng học kỹ năng AI thực chiến: làm video affiliate, xây dựng tool AI, kiếm tiền online.",
  keywords: "học AI, video AI affiliate, motion control, tool AI, kiếm tiền online",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
