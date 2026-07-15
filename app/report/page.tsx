import Link from "next/link";
import PrintButton from "@/components/PrintButton";
import ProfileChart from "@/components/ProfileChart";
import { FACTORS } from "@/lib/mock/factors";
import { AGE_GROUP_LABEL } from "@/lib/mock/norms";
import { SAMPLE_CHILD } from "@/lib/mock/sample-child";
import { QUESTIONS } from "@/lib/mock/questions";
import { score, validateResponses } from "@/lib/scoring";
import type { AgeGroupId, ExamineeRecord, Gender } from "@/lib/types";

export const metadata = {
  title: "샘플 결과지 — 기질검사 결과지 자동 생성 데모",
};

const LEVEL_BADGE: Record<string, { label: string; className: string }> = {
  high: { label: "높음", className: "bg-sun-200 text-sun-600" },
  mid: { label: "보통", className: "bg-brand-100 text-brand-700" },
  low: { label: "낮음", className: "bg-slate-200 text-slate-600" },
};

/** URL 쿼리(채점 엔진 데모에서 전달)를 파싱하고, 없거나 잘못되면 샘플 아동으로 대체 */
function resolveExaminee(params: {
  r?: string;
  age?: string;
  gender?: string;
}): { examinee: ExamineeRecord; fromEngine: boolean } {
  const { r, age, gender } = params;
  if (!r || !age || !gender) return { examinee: SAMPLE_CHILD, fromEngine: false };

  const responses = r.split(",").map(Number);
  const validAge = (["3-4", "5-6", "7-8"] as AgeGroupId[]).includes(
    age as AgeGroupId,
  );
  const validGender = (["M", "F"] as Gender[]).includes(gender as Gender);
  if (!validAge || !validGender || !validateResponses(responses).ok) {
    return { examinee: SAMPLE_CHILD, fromEngine: false };
  }

  return {
    fromEngine: true,
    examinee: {
      ...SAMPLE_CHILD,
      code: "DEMO-LIVE-0001",
      childName: "체험 아동",
      gender: gender as Gender,
      ageGroup: age as AgeGroupId,
      ageLabel: AGE_GROUP_LABEL[age as AgeGroupId],
      testDate: "2026-07-16",
      responses,
    },
  };
}

export default async function ReportPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = await searchParams;
  const { examinee, fromEngine } = resolveExaminee({
    r: typeof params.r === "string" ? params.r : undefined,
    age: typeof params.age === "string" ? params.age : undefined,
    gender: typeof params.gender === "string" ? params.gender : undefined,
  });

  const result = score(examinee.responses, examinee.ageGroup, examinee.gender);
  const { animal, factorScores, animalRanking } = result;
  const second = animalRanking[1].animal;

  const infoRows = [
    { label: "이름", value: `${examinee.childName} (가상)` },
    { label: "성별", value: "M" === examinee.gender ? "남아" : "여아" },
    { label: "연령", value: examinee.ageLabel },
    { label: "검사일", value: examinee.testDate },
    { label: "고유 코드", value: examinee.code },
  ];

  return (
    <div className="bg-brand-950/5 py-8 print:bg-white print:py-0">
      {/* 상단 안내 바 (인쇄 시 숨김) */}
      <div className="no-print mx-auto mb-6 flex w-[210mm] max-w-full flex-wrap items-center justify-between gap-3 px-4 sm:px-0">
        <div className="text-sm leading-relaxed text-ink/70">
          <p className="font-bold text-brand-900">
            {fromEngine
              ? "채점 엔진 데모에서 전달된 응답으로 생성한 결과지입니다."
              : "가상 아동의 응답으로 자동 생성된 A4 결과지 샘플입니다."}
          </p>
          <p className="text-xs">
            실제 납품 시에는 이 화면과 동일한 HTML을 Puppeteer로 서버 렌더링해
            PDF를 배치 생성합니다. 지금은 아래 버튼(브라우저 인쇄)으로 같은
            결과를 확인할 수 있습니다.
          </p>
        </div>
        <PrintButton />
      </div>

      {/* ── 결과지 1페이지: 요약 + 프로파일 ───────────────── */}
      <section className="a4-sheet flex flex-col px-[12mm] py-[11mm] sm:px-[14mm]">
        {/* 결과지 헤더 */}
        <header className="flex items-end justify-between border-b-2 border-brand-800 pb-4">
          <div>
            <p className="text-[11px] font-bold tracking-[0.2em] text-brand-500">
              CHILD TEMPERAMENT REPORT · DEMO
            </p>
            <h1 className="mt-1 text-[26px] font-black tracking-tight text-brand-900">
              아이결 기질검사 결과보고서
            </h1>
            <p className="mt-1 text-[11px] text-ink/55">
              본 보고서의 검사명·요인·규준·유형은 데모용 가상 데이터입니다
            </p>
          </div>
          <div className="grid size-14 shrink-0 place-items-center rounded-2xl bg-brand-800 text-2xl font-black text-white">
            結
          </div>
        </header>

        {/* 검사자 정보 */}
        <div className="mt-5 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-brand-900/15 bg-brand-900/15 text-[12px] sm:grid-cols-5">
          {infoRows.map((row) => (
            <div key={row.label} className="bg-white px-3 py-2.5">
              <p className="text-[10px] font-bold text-brand-500">{row.label}</p>
              <p className="mt-0.5 font-bold text-ink">{row.value}</p>
            </div>
          ))}
        </div>

        {/* 동물 유형 카드 */}
        <div className="mt-6 flex flex-col gap-4 rounded-2xl bg-gradient-to-br from-brand-50 to-sun-100 p-5 sm:flex-row sm:items-center sm:gap-6 sm:p-6">
          <div className="grid size-20 shrink-0 place-items-center rounded-2xl bg-white text-5xl shadow-sm sm:size-24">
            {animal.emoji}
          </div>
          <div className="min-w-0">
            <p className="text-[11px] font-bold tracking-wide text-brand-600">
              우리 아이의 기질 유형
            </p>
            <h2 className="mt-0.5 text-[22px] font-black text-brand-900">
              {animal.name}{" "}
              <span className="text-[14px] font-bold text-brand-600">
                — {animal.tagline}
              </span>
            </h2>
            <p className="mt-2 text-[12.5px] leading-relaxed text-ink/80">
              {animal.description}
            </p>
            <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
              {animal.strengths.map((s) => (
                <span
                  key={s}
                  className="rounded-full bg-white/80 px-2.5 py-1 text-[11px] font-bold text-brand-700"
                >
                  #{s}
                </span>
              ))}
              <span className="ml-1 text-[11px] text-ink/50">
                2순위 유형: {second.emoji} {second.name}
              </span>
            </div>
          </div>
        </div>

        {/* 프로파일 차트 */}
        <div className="mt-6">
          <h3 className="flex items-center gap-2 text-[15px] font-black text-brand-900">
            <span className="inline-block h-4 w-1.5 rounded-full bg-sun-400" />
            6개 하위 요인 프로파일 (T점수)
          </h3>
          <p className="mt-1 text-[11px] text-ink/55">
            T점수는 같은 연령·성별 집단의 평균을 50, 표준편차를 10으로 환산한
            표준 점수입니다.
          </p>
          <div className="mt-2 rounded-xl border border-brand-900/10 p-3">
            <ProfileChart scores={factorScores} />
          </div>
        </div>

        {/* T점수·백분위 표 */}
        <div className="mt-6">
          <h3 className="flex items-center gap-2 text-[15px] font-black text-brand-900">
            <span className="inline-block h-4 w-1.5 rounded-full bg-sun-400" />
            요인별 점수표
          </h3>
          <div className="mt-2 overflow-x-auto">
            <table className="w-full min-w-[480px] border-collapse text-[12px]">
              <thead>
                <tr className="bg-brand-800 text-white">
                  <th className="rounded-tl-lg px-3 py-2 text-left font-bold">
                    하위 요인
                  </th>
                  <th className="px-3 py-2 text-right font-bold">원점수</th>
                  <th className="px-3 py-2 text-right font-bold">T점수</th>
                  <th className="px-3 py-2 text-right font-bold">백분위</th>
                  <th className="px-3 py-2 text-center font-bold">수준</th>
                  <th className="rounded-tr-lg px-3 py-2 text-left font-bold">
                    백분위 위치
                  </th>
                </tr>
              </thead>
              <tbody>
                {factorScores.map((s, i) => {
                  const factor = FACTORS[i];
                  const badge = LEVEL_BADGE[s.level];
                  return (
                    <tr
                      key={s.factorId}
                      className="border-b border-brand-900/10 odd:bg-brand-50/50"
                    >
                      <td className="px-3 py-2">
                        <span className="font-bold text-ink">{factor.name}</span>
                        <span className="ml-1.5 text-[10px] text-ink/45">
                          {factor.id}
                        </span>
                      </td>
                      <td className="px-3 py-2 text-right tabular-nums">
                        {s.raw.toFixed(1)}
                      </td>
                      <td className="px-3 py-2 text-right font-black tabular-nums text-brand-800">
                        {s.t.toFixed(1)}
                      </td>
                      <td className="px-3 py-2 text-right tabular-nums">
                        {s.percentile}%
                      </td>
                      <td className="px-3 py-2 text-center">
                        <span
                          className={`inline-block rounded-full px-2 py-0.5 text-[10.5px] font-bold ${badge.className}`}
                        >
                          {badge.label}
                        </span>
                      </td>
                      <td className="px-3 py-2">
                        <div className="h-2 w-full min-w-[90px] rounded-full bg-brand-900/10">
                          <div
                            className="h-2 rounded-full bg-gradient-to-r from-brand-500 to-sun-400"
                            style={{ width: `${s.percentile}%` }}
                          />
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        <footer className="mt-auto pt-5 text-center text-[10px] text-ink/45">
          아이결 기질검사(가상) · 포트폴리오 데모 · 1 / 2
        </footer>
      </section>

      {/* ── 결과지 2페이지: 요인별 해석 + 양육 가이드 ─────── */}
      <section className="a4-sheet mt-8 flex flex-col px-[12mm] py-[11mm] sm:px-[14mm] print:mt-0">
        <header className="flex items-center justify-between border-b-2 border-brand-800 pb-3">
          <h2 className="text-[18px] font-black tracking-tight text-brand-900">
            요인별 해석과 양육 가이드
          </h2>
          <span className="text-[11px] font-bold text-brand-500">
            {examinee.childName} (가상) · {examinee.testDate}
          </span>
        </header>

        <div className="mt-5 grid gap-3.5 sm:grid-cols-2">
          {factorScores.map((s, i) => {
            const factor = FACTORS[i];
            const badge = LEVEL_BADGE[s.level];
            return (
              <article
                key={s.factorId}
                className="rounded-xl border border-brand-900/10 p-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-[13.5px] font-black text-brand-900">
                    {factor.name}
                    <span className="ml-1.5 text-[10px] font-bold text-ink/40">
                      {factor.english}
                    </span>
                  </h3>
                  <div className="flex shrink-0 items-center gap-1.5">
                    <span className="text-[12px] font-black tabular-nums text-brand-800">
                      T {s.t.toFixed(1)}
                    </span>
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${badge.className}`}
                    >
                      {badge.label}
                    </span>
                  </div>
                </div>
                <p className="mt-2 text-[11.5px] leading-relaxed text-ink/75">
                  {factor.interpretation[s.level]}
                </p>
                <p className="mt-2 rounded-lg bg-brand-50 px-3 py-2 text-[11px] leading-relaxed text-brand-800">
                  <span className="font-bold">양육 팁 · </span>
                  {factor.parentingTip[s.level]}
                </p>
              </article>
            );
          })}
        </div>

        {/* 유형 종합 코멘트 */}
        <div className="mt-5 rounded-xl bg-gradient-to-br from-brand-800 to-brand-950 p-5 text-white">
          <h3 className="flex items-center gap-2 text-[14px] font-black">
            <span className="text-lg">{animal.emoji}</span>
            {animal.name} 아이와 함께할 때 기억해 주세요
          </h3>
          <p className="mt-2 text-[12px] leading-relaxed text-white/85">
            {animal.caution}
          </p>
        </div>

        <div className="mt-4 rounded-xl border border-dashed border-brand-900/25 p-4 text-[10.5px] leading-relaxed text-ink/55">
          <p className="font-bold text-ink/70">안내</p>
          <p className="mt-1">
            본 결과는 보호자 응답에 기반한 기질 경향 참고 자료이며, 아동의
            발달을 평가하거나 진단하는 도구가 아닙니다. 결과 해석에 대한 자세한
            상담은 검사 기관에 문의해 주세요. (이 문서는 포트폴리오 데모로,
            모든 수치와 문구는 가상 데이터에서 자동 생성되었습니다.)
          </p>
        </div>

        <footer className="mt-auto pt-5 text-center text-[10px] text-ink/45">
          아이결 기질검사(가상) · 포트폴리오 데모 · 2 / 2
        </footer>
      </section>

      {/* 하단 안내 (인쇄 시 숨김) */}
      <div className="no-print mx-auto mt-8 w-[210mm] max-w-full px-4 text-center sm:px-0">
        <p className="text-sm text-ink/60">
          응답이 바뀌면 결과지가 어떻게 달라지는지 궁금하다면
        </p>
        <Link
          href="/engine"
          className="mt-3 inline-block rounded-xl border border-brand-300 bg-white px-6 py-3 text-sm font-bold text-brand-700 transition hover:bg-brand-50"
        >
          채점 엔진 데모에서 직접 조작해 보기
        </Link>
        <p className="mt-4 text-xs text-ink/45">
          응답 {QUESTIONS.length}문항 · 연령 규준 {examinee.ageLabel} ·{" "}
          {"M" === examinee.gender ? "남아" : "여아"} 규준표 적용
        </p>
      </div>
    </div>
  );
}
