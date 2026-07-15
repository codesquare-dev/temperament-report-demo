"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/", label: "자동화 흐름" },
  { href: "/report", label: "샘플 결과지" },
  { href: "/engine", label: "채점 엔진 데모" },
];

export default function SiteNav() {
  const pathname = usePathname();

  return (
    <header className="no-print sticky top-0 z-40 border-b border-brand-900/10 bg-paper/85 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-3 px-5">
        <Link href="/" className="flex items-center gap-2 font-black tracking-tight text-brand-800">
          <span aria-hidden className="grid size-7 place-items-center rounded-lg bg-brand-700 text-sm text-white">
            結
          </span>
          <span className="text-[15px]">
            아이결 리포트
            <span className="ml-1.5 rounded bg-sun-200 px-1.5 py-0.5 text-[10px] font-bold text-sun-600 align-middle">
              DEMO
            </span>
          </span>
        </Link>
        <nav className="flex items-center gap-0.5 text-[13px] font-medium sm:gap-1 sm:text-sm">
          {LINKS.map(({ href, label }) => {
            const active = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                className={`rounded-full px-2.5 py-1.5 transition-colors sm:px-3.5 ${
                  active
                    ? "bg-brand-800 text-white"
                    : "text-ink/70 hover:bg-brand-100 hover:text-brand-800"
                }`}
              >
                {label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
