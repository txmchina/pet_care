import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "VoltNova Energy 伏能科技 | 锂电池科技公司官网",
  description: "伏能科技专注高性能锂电池研发、智能制造、PACK集成与全生命周期安全管理。"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
