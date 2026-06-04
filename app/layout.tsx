import type { Metadata } from "next";
import { Geist, Geist_Mono, Indie_Flower } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const indieFlower = Indie_Flower({
  variable: "--font-indie",
  weight: "400",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "마음바다탐험대 — AI로 마음의 바다를 탐험하세요",
  description:
    "마음바다탐험대는 AI 기반 감정 탐색 서비스입니다. 당신의 내면을 깊이 이해하고, 마음의 파도를 함께 항해합니다.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ko"
      className={`${geistSans.variable} ${geistMono.variable} ${indieFlower.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
