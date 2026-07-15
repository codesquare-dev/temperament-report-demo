import type { Metadata } from "next";
import { Noto_Sans_KR } from "next/font/google";
import "./globals.css";
import SiteNav from "@/components/SiteNav";

const notoSansKr = Noto_Sans_KR({
  variable: "--font-noto-kr",
  subsets: ["latin"],
  weight: ["400", "500", "700", "900"],
});

export const metadata: Metadata = {
  title: "기질검사 결과지 자동 생성 데모",
  description:
    "구글 폼 응답을 채점 엔진으로 환산해 A4 결과지 PDF로 렌더링하는 자동화 파이프라인 데모 (가상 데이터)",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className={`${notoSansKr.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <SiteNav />
        <main className="flex-1">{children}</main>
        <footer className="no-print border-t border-brand-900/10 bg-white/60 py-8">
          <div className="mx-auto max-w-5xl px-5 text-center text-xs leading-relaxed text-ink/60">
            본 사이트는 결과지 자동 생성 파이프라인을 시연하기 위한
            포트폴리오 데모입니다.
            <br />
            검사명·문항·요인·규준표·동물 유형은 모두 실존 검사와 무관한{" "}
            <strong className="font-medium text-ink/80">가상 데이터</strong>
            이며, 어떠한 심리학적 해석 근거도 갖지 않습니다.
          </div>
        </footer>
      </body>
    </html>
  );
}
