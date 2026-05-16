import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { asset } from "@/lib/asset";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://bizsinsightclub.github.io/cvpage"),
  title: "Minseok Kim — Brand Strategy & Systems",
  description:
    "DL이앤씨 브랜드 전략 실무자 김민석의 포트폴리오. 브랜드 리뉴얼, 가이드라인 시스템, 플래그십 공간, AI 워크플로우.",
  openGraph: {
    title: "Minseok Kim — Brand Strategy & Systems",
    description: "e편한세상·ACRO 브랜드 전략, 콘텐츠, 시스템을 설계합니다.",
    images: [{ url: asset("/images/og/og-default.png"), width: 1200, height: 630 }],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko" className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}
