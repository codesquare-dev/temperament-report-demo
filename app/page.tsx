import Link from "next/link";

const PIPELINE_STEPS = [
  {
    no: "01",
    icon: "📋",
    title: "구글 폼 응답 수집",
    summary: "보호자가 제출한 검사 응답을 실시간으로 가져옵니다",
    details: [
      "Google Forms API 폴링 또는 Apps Script 트리거 + 웹훅으로 응답 즉시 수신",
      "검사자 식별용 고유 코드로 응답과 아동 정보를 매핑",
      "응답 원본은 시트에 보존해 언제든 재채점 가능",
    ],
  },
  {
    no: "02",
    icon: "🛡️",
    title: "데이터 검증",
    summary: "누락·범위 오류·중복 제출을 걸러냅니다",
    details: [
      "문항 수 불일치, 허용 범위(1~5) 밖 응답, 필수 정보 누락 검출",
      "오류 응답은 채점을 중단하고 관리자에게 사유와 함께 통보",
      "같은 고유 코드의 중복 제출은 최신 응답 기준으로 처리",
    ],
  },
  {
    no: "03",
    icon: "🧮",
    title: "채점 엔진",
    summary: "가중치·역채점을 거쳐 T점수와 백분위로 환산합니다",
    details: [
      "문항별 가중치 적용 + 역채점 문항 반전 처리",
      "연령·성별 규준표를 조회해 요인별 원점수를 T점수·백분위로 환산",
      "6개 하위 요인 프로파일에서 8가지 동물 유형 판별",
    ],
  },
  {
    no: "04",
    icon: "📄",
    title: "PDF 결과지 생성",
    summary: "HTML/CSS 결과지 템플릿을 고품질 PDF로 렌더링합니다",
    details: [
      "결과지 샘플 디자인을 HTML/CSS로 퍼블리싱 — 수정·유지보수가 쉬움",
      "Puppeteer 서버 렌더링으로 인쇄 품질의 A4 PDF를 배치 생성",
      "차트는 순수 SVG라 어떤 해상도에서도 선명하게 출력",
    ],
  },
  {
    no: "05",
    icon: "✉️",
    title: "이메일 자동 발송",
    summary: "완성된 결과지를 보호자 이메일로 전달합니다",
    details: [
      "채점 완료 즉시 결과지 PDF를 첨부해 자동 발송",
      "발송 성공·실패 이력을 기록하고 실패 건은 자동 재시도",
      "발송 현황을 시트에서 한눈에 확인",
    ],
  },
];

const TRUST_POINTS = [
  {
    icon: "🎯",
    title: "채점이 틀리지 않는다는 확신",
    body: "채점 로직 전체를 순수 함수로 설계해, 기존 수작업 채점 결과와 자동 채점 결과를 전건 대조하는 검증을 인수 기준으로 삼을 수 있습니다. 한 건이라도 다르면 원인을 추적해 수정한 뒤 납품합니다.",
  },
  {
    icon: "🔧",
    title: "개발자 없이 굴러가는 운영",
    body: "규준표·해석 문구를 구글 시트(또는 DB)에서 관리하도록 구성하면, 문구 수정이나 규준 갱신을 직원이 직접 처리할 수 있습니다. 폼 제출부터 이메일 발송까지 사람 손을 거치지 않고 동작합니다.",
  },
  {
    icon: "🖨️",
    title: "학부모 손에 들어갈 인쇄 품질",
    body: "결과지는 서비스의 최종 상품입니다. HTML/CSS 퍼블리싱과 SVG 차트 기반이라 디자인 시안을 정밀하게 재현하고, 확대해도 깨지지 않는 벡터 품질의 PDF를 만듭니다.",
  },
];

export default function Home() {
  return (
    <div className="mx-auto max-w-5xl px-5 pb-20">
      {/* Hero */}
      <section className="pt-14 pb-12 text-center sm:pt-20">
        <p className="mb-4 inline-block rounded-full border border-brand-300 bg-brand-50 px-4 py-1.5 text-xs font-bold tracking-wide text-brand-700">
          포트폴리오 데모 · 가상 데이터
        </p>
        <h1 className="mx-auto max-w-3xl text-3xl font-black leading-snug tracking-tight text-brand-900 sm:text-[42px] sm:leading-[1.25]">
          구글 폼 응답이
          <br className="sm:hidden" /> 학부모의 메일함에
          <br />
          <span className="text-brand-600">결과지 PDF</span>로 도착할 때까지
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-[15px] leading-relaxed text-ink/70 sm:text-base">
          유아동 기질검사의 채점과 결과지 작성을 자동화하는 파이프라인
          데모입니다. 문항 가중치·역채점, 연령·성별 규준표 매핑, T점수·백분위
          환산, 동물 유형 판별, A4 결과지 렌더링까지 — 핵심 구간이 실제로
          동작합니다.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/report"
            className="rounded-xl bg-brand-700 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-brand-700/25 transition hover:bg-brand-800"
          >
            샘플 결과지 보기
          </Link>
          <Link
            href="/engine"
            className="rounded-xl border border-brand-300 bg-white px-6 py-3 text-sm font-bold text-brand-700 transition hover:bg-brand-50"
          >
            채점 엔진 직접 조작하기
          </Link>
        </div>
      </section>

      {/* 파이프라인 다이어그램 */}
      <section className="py-10">
        <h2 className="text-center text-xl font-black tracking-tight text-brand-900 sm:text-2xl">
          자동화 파이프라인 한눈에 보기
        </h2>
        <p className="mt-2 text-center text-sm text-ink/60">
          다섯 단계가 무인으로 이어집니다
        </p>

        <ol className="mt-8 flex flex-col items-stretch gap-0 lg:flex-row lg:items-stretch">
          {PIPELINE_STEPS.map((step, i) => (
            <li
              key={step.no}
              className="flex flex-col items-center lg:flex-1 lg:flex-row lg:items-center"
            >
              <div className="h-full w-full rounded-2xl border border-brand-900/10 bg-white p-5 shadow-sm">
                <div className="flex items-center gap-3 lg:flex-col lg:items-start lg:gap-2">
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-50 text-xl">
                    {step.icon}
                  </span>
                  <div>
                    <p className="text-[11px] font-black tracking-widest text-brand-500">
                      STEP {step.no}
                    </p>
                    <h3 className="text-[15px] font-bold leading-snug text-brand-900">
                      {step.title}
                    </h3>
                  </div>
                </div>
                <p className="mt-3 text-[13px] leading-relaxed text-ink/70">
                  {step.summary}
                </p>
              </div>
              {i < PIPELINE_STEPS.length - 1 && (
                <span
                  aria-hidden
                  className="my-1 text-xl font-black text-brand-300 lg:mx-1 lg:my-0"
                >
                  <span className="lg:hidden">↓</span>
                  <span className="hidden lg:inline">→</span>
                </span>
              )}
            </li>
          ))}
        </ol>
      </section>

      {/* 단계별 기술 상세 */}
      <section className="py-10">
        <h2 className="text-xl font-black tracking-tight text-brand-900 sm:text-2xl">
          단계별 구현 방식
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {PIPELINE_STEPS.map((step) => (
            <article
              key={step.no}
              className="rounded-2xl border border-brand-900/10 bg-white p-6 shadow-sm"
            >
              <div className="flex items-center gap-2.5">
                <span className="text-lg">{step.icon}</span>
                <h3 className="font-bold text-brand-900">
                  {step.no}. {step.title}
                </h3>
              </div>
              <ul className="mt-4 space-y-2.5">
                {step.details.map((d) => (
                  <li
                    key={d}
                    className="flex gap-2.5 text-[13.5px] leading-relaxed text-ink/75"
                  >
                    <span
                      aria-hidden
                      className="mt-[7px] size-1.5 shrink-0 rounded-full bg-sun-400"
                    />
                    {d}
                  </li>
                ))}
              </ul>
            </article>
          ))}

          {/* 기술 스택 카드 */}
          <article className="rounded-2xl border border-brand-800 bg-brand-900 p-6 text-white shadow-sm">
            <div className="flex items-center gap-2.5">
              <span className="text-lg">🧰</span>
              <h3 className="font-bold">기술 스택 (실제 납품 기준)</h3>
            </div>
            <ul className="mt-4 space-y-2.5 text-[13.5px] leading-relaxed text-white/85">
              {[
                "Node.js(TypeScript) 자동화 스크립트 + Google Forms/Sheets API",
                "Puppeteer HTML→PDF 서버 렌더링 (이 데모는 브라우저 인쇄로 시연)",
                "규준표·해석 문구 저장소: 구글 시트 또는 경량 DB (이 데모는 JSON)",
                "이메일 발송: Gmail API / SMTP + 발송 이력 관리",
              ].map((t) => (
                <li key={t} className="flex gap-2.5">
                  <span
                    aria-hidden
                    className="mt-[7px] size-1.5 shrink-0 rounded-full bg-sun-400"
                  />
                  {t}
                </li>
              ))}
            </ul>
          </article>
        </div>
      </section>

      {/* 신뢰 포인트 */}
      <section className="py-10">
        <h2 className="text-xl font-black tracking-tight text-brand-900 sm:text-2xl">
          이 파이프라인이 지키는 세 가지
        </h2>
        <div className="mt-6 grid gap-4 lg:grid-cols-3">
          {TRUST_POINTS.map((p) => (
            <article
              key={p.title}
              className="rounded-2xl border border-brand-900/10 bg-white p-6 shadow-sm"
            >
              <span className="text-2xl">{p.icon}</span>
              <h3 className="mt-3 font-bold text-brand-900">{p.title}</h3>
              <p className="mt-2.5 text-[13.5px] leading-relaxed text-ink/75">
                {p.body}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mt-6 rounded-3xl bg-gradient-to-br from-brand-800 to-brand-950 px-6 py-12 text-center text-white sm:px-12">
        <h2 className="text-xl font-black sm:text-2xl">
          말보다 결과물이 빠릅니다
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-white/75">
          가상 아동의 응답이 채점 엔진을 거쳐 A4 결과지로 렌더링된 모습을
          확인해 보세요. 채점 엔진 데모에서는 응답 슬라이더를 움직이면
          T점수·백분위·동물 유형이 실시간으로 다시 계산됩니다.
        </p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/report"
            className="rounded-xl bg-sun-400 px-6 py-3 text-sm font-bold text-brand-950 transition hover:bg-sun-500"
          >
            샘플 결과지 보기
          </Link>
          <Link
            href="/engine"
            className="rounded-xl border border-white/30 px-6 py-3 text-sm font-bold text-white transition hover:bg-white/10"
          >
            채점 엔진 데모
          </Link>
        </div>
      </section>
    </div>
  );
}
