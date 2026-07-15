"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { FACTORS } from "@/lib/mock/factors";
import { AGE_GROUPS } from "@/lib/mock/norms";
import { QUESTIONS } from "@/lib/mock/questions";
import { SAMPLE_CHILD } from "@/lib/mock/sample-child";
import { score } from "@/lib/scoring";
import type { AgeGroupId, Gender } from "@/lib/types";

const LIKERT_LABELS = ["전혀 아니다", "아니다", "보통", "그렇다", "매우 그렇다"];

const LEVEL_COLOR: Record<string, string> = {
  high: "bg-sun-400",
  mid: "bg-brand-500",
  low: "bg-slate-400",
};

export default function EnginePage() {
  const [responses, setResponses] = useState<number[]>(SAMPLE_CHILD.responses);
  const [ageGroup, setAgeGroup] = useState<AgeGroupId>(SAMPLE_CHILD.ageGroup);
  const [gender, setGender] = useState<Gender>(SAMPLE_CHILD.gender);

  const result = useMemo(
    () => score(responses, ageGroup, gender),
    [responses, ageGroup, gender],
  );
  const second = result.animalRanking[1];

  const setResponse = (index: number, value: number) => {
    setResponses((prev) => prev.map((v, i) => (i === index ? value : v)));
  };

  const randomize = () => {
    setResponses(
      QUESTIONS.map(() => 1 + Math.floor(Math.random() * 5)),
    );
  };

  const reportHref = `/report?age=${ageGroup}&gender=${gender}&r=${responses.join(",")}`;

  return (
    <div className="mx-auto max-w-6xl px-5 pb-20">
      <header className="pt-10 pb-8">
        <p className="mb-3 inline-block rounded-full border border-brand-300 bg-brand-50 px-3.5 py-1 text-xs font-bold text-brand-700">
          라이브 데모 — 채점 엔진이 브라우저에서 실제로 계산합니다
        </p>
        <h1 className="text-2xl font-black tracking-tight text-brand-900 sm:text-3xl">
          채점 엔진 인터랙션
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink/70">
          응답 슬라이더를 움직이면 가중치·역채점 → 규준표 매핑 → T점수·백분위
          환산 → 동물 유형 판별이 실시간으로 다시 실행됩니다. 연령·성별을
          바꾸면 다른 규준표가 적용되어 같은 응답도 다른 T점수가 나옵니다.
        </p>
      </header>

      <div className="grid items-start gap-6 lg:grid-cols-[1fr_360px]">
        {/* ── 좌측: 응답 입력 ─────────────────────────── */}
        <div className="space-y-5">
          {/* 규준 선택 + 도구 버튼 */}
          <div className="rounded-2xl border border-brand-900/10 bg-white p-5 shadow-sm">
            <h2 className="text-sm font-black text-brand-900">규준표 선택</h2>
            <div className="mt-3 flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-ink/55">연령</span>
                <div className="flex overflow-hidden rounded-lg border border-brand-300">
                  {AGE_GROUPS.map((g) => (
                    <button
                      key={g.id}
                      type="button"
                      onClick={() => setAgeGroup(g.id)}
                      className={`px-3 py-1.5 text-xs font-bold transition ${
                        ageGroup === g.id
                          ? "bg-brand-700 text-white"
                          : "bg-white text-brand-700 hover:bg-brand-50"
                      }`}
                    >
                      {g.label}
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-ink/55">성별</span>
                <div className="flex overflow-hidden rounded-lg border border-brand-300">
                  {(
                    [
                      { id: "M", label: "남아" },
                      { id: "F", label: "여아" },
                    ] as { id: Gender; label: string }[]
                  ).map((g) => (
                    <button
                      key={g.id}
                      type="button"
                      onClick={() => setGender(g.id)}
                      className={`px-3 py-1.5 text-xs font-bold transition ${
                        gender === g.id
                          ? "bg-brand-700 text-white"
                          : "bg-white text-brand-700 hover:bg-brand-50"
                      }`}
                    >
                      {g.label}
                    </button>
                  ))}
                </div>
              </div>
              <div className="ml-auto flex gap-2">
                <button
                  type="button"
                  onClick={randomize}
                  className="rounded-lg border border-brand-300 bg-white px-3 py-1.5 text-xs font-bold text-brand-700 transition hover:bg-brand-50"
                >
                  🎲 무작위 응답
                </button>
                <button
                  type="button"
                  onClick={() => setResponses(SAMPLE_CHILD.responses)}
                  className="rounded-lg border border-brand-300 bg-white px-3 py-1.5 text-xs font-bold text-brand-700 transition hover:bg-brand-50"
                >
                  샘플로 재설정
                </button>
              </div>
            </div>
          </div>

          {/* 요인별 문항 슬라이더 */}
          {FACTORS.map((factor) => {
            const factorScore = result.factorScores.find(
              (s) => s.factorId === factor.id,
            )!;
            return (
              <section
                key={factor.id}
                className="rounded-2xl border border-brand-900/10 bg-white p-5 shadow-sm"
              >
                <div className="flex items-center justify-between gap-3">
                  <h2 className="text-sm font-black text-brand-900">
                    {factor.name}
                    <span className="ml-1.5 text-[10px] font-bold text-ink/40">
                      {factor.id}
                    </span>
                  </h2>
                  <span className="shrink-0 rounded-full bg-brand-50 px-2.5 py-1 text-[11px] font-black tabular-nums text-brand-800">
                    T {factorScore.t.toFixed(1)} · {factorScore.percentile}%ile
                  </span>
                </div>
                <div className="mt-4 space-y-4">
                  {QUESTIONS.map((q, qi) =>
                    q.factorId === factor.id ? (
                      <div key={q.id}>
                        <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                          <p className="text-[13px] font-medium text-ink/85">
                            <span className="mr-1 text-[11px] font-bold text-ink/40">
                              Q{q.id}.
                            </span>
                            {q.text}
                          </p>
                          {q.reverse && (
                            <span className="rounded bg-rose-100 px-1.5 py-0.5 text-[10px] font-bold text-rose-600">
                              역채점
                            </span>
                          )}
                          {1.0 !== q.weight && (
                            <span className="rounded bg-brand-100 px-1.5 py-0.5 text-[10px] font-bold text-brand-700">
                              가중치 ×{q.weight.toFixed(1)}
                            </span>
                          )}
                        </div>
                        <div className="mt-1.5 flex items-center gap-3">
                          <input
                            type="range"
                            min={1}
                            max={5}
                            step={1}
                            value={responses[qi]}
                            onChange={(e) =>
                              setResponse(qi, Number(e.target.value))
                            }
                            aria-label={`문항 ${q.id} 응답`}
                            className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-brand-100 accent-brand-600"
                          />
                          <span className="w-24 shrink-0 text-right text-[11px] font-bold text-brand-700">
                            {responses[qi]} · {LIKERT_LABELS[responses[qi] - 1]}
                          </span>
                        </div>
                      </div>
                    ) : null,
                  )}
                </div>
              </section>
            );
          })}
        </div>

        {/* ── 우측: 실시간 결과 패널 ───────────────────── */}
        <aside className="space-y-4 lg:sticky lg:top-20">
          {/* 동물 유형 */}
          <div className="rounded-2xl bg-gradient-to-br from-brand-800 to-brand-950 p-5 text-white shadow-lg">
            <p className="text-[11px] font-bold tracking-wide text-white/60">
              실시간 판별 결과
            </p>
            <div className="mt-2 flex items-center gap-3">
              <span className="grid size-14 shrink-0 place-items-center rounded-xl bg-white/10 text-3xl">
                {result.animal.emoji}
              </span>
              <div className="min-w-0">
                <h2 className="text-lg font-black">{result.animal.name}</h2>
                <p className="text-[11.5px] leading-snug text-white/70">
                  {result.animal.tagline}
                </p>
              </div>
            </div>
            <p className="mt-3 border-t border-white/10 pt-3 text-[11px] leading-relaxed text-white/60">
              2순위: {second.animal.emoji} {second.animal.name} (프로파일 거리{" "}
              {second.distance} vs {result.animalRanking[0].distance})
            </p>
          </div>

          {/* 요인별 T점수 바 */}
          <div className="rounded-2xl border border-brand-900/10 bg-white p-5 shadow-sm">
            <h3 className="text-sm font-black text-brand-900">
              요인별 T점수 (20~80)
            </h3>
            <div className="mt-3.5 space-y-3">
              {result.factorScores.map((s, i) => (
                <div key={s.factorId}>
                  <div className="flex items-baseline justify-between text-[11.5px]">
                    <span className="font-bold text-ink/75">
                      {FACTORS[i].name}
                    </span>
                    <span className="font-black tabular-nums text-brand-800">
                      {s.t.toFixed(1)}
                      <span className="ml-1 font-medium text-ink/45">
                        {s.percentile}%ile
                      </span>
                    </span>
                  </div>
                  <div className="relative mt-1 h-2.5 w-full overflow-hidden rounded-full bg-brand-900/8">
                    {/* 평균 범위(T 40~60) 표시 */}
                    <div
                      className="absolute inset-y-0 bg-brand-900/10"
                      style={{ left: `${((40 - 20) / 60) * 100}%`, width: `${(20 / 60) * 100}%` }}
                    />
                    <div
                      className={`relative h-full rounded-full transition-all duration-300 ${LEVEL_COLOR[s.level]}`}
                      style={{ width: `${((s.t - 20) / 60) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-3 text-[10.5px] leading-relaxed text-ink/45">
              음영 구간은 평균 범위(T 40~60). 연령·성별 규준을 바꾸면 같은
              응답이라도 T점수가 달라집니다.
            </p>
          </div>

          {/* 결과지 생성 CTA */}
          <div className="rounded-2xl border border-brand-900/10 bg-white p-5 shadow-sm">
            <h3 className="text-sm font-black text-brand-900">
              이 응답으로 결과지 만들기
            </h3>
            <p className="mt-1.5 text-[11.5px] leading-relaxed text-ink/60">
              현재 슬라이더 응답 그대로 A4 결과지를 렌더링합니다. 실제
              파이프라인에서 채점 결과가 PDF 템플릿으로 흘러가는 과정과
              동일합니다.
            </p>
            <Link
              href={reportHref}
              className="mt-3 block rounded-xl bg-brand-700 py-2.5 text-center text-sm font-bold text-white transition hover:bg-brand-800"
            >
              결과지 생성 →
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
