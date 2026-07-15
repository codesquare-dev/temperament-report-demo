"use client";

export default function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="rounded-xl bg-brand-700 px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-brand-700/25 transition hover:bg-brand-800"
    >
      결과지 PDF 저장
    </button>
  );
}
