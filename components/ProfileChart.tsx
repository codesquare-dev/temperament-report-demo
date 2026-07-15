import { FACTOR_MAP } from "@/lib/mock/factors";
import type { FactorScore } from "@/lib/types";

/**
 * 6요인 T점수 프로파일 차트 (순수 SVG)
 *
 * 외부 차트 라이브러리 없이 SVG로만 그려 Puppeteer PDF 렌더링 시에도
 * 벡터 품질이 그대로 유지된다. 40~60 구간(평균 범위)은 음영 밴드로 표시.
 */
export default function ProfileChart({ scores }: { scores: FactorScore[] }) {
  const W = 640;
  const H = 300;
  const PAD_L = 46;
  const PAD_R = 18;
  const PAD_T = 20;
  const PAD_B = 40;
  const plotW = W - PAD_L - PAD_R;
  const plotH = H - PAD_T - PAD_B;

  const T_MIN = 20;
  const T_MAX = 80;

  const x = (i: number) => PAD_L + (plotW / scores.length) * (i + 0.5);
  const y = (t: number) => PAD_T + plotH * (1 - (t - T_MIN) / (T_MAX - T_MIN));

  const gridLines = [20, 30, 40, 50, 60, 70, 80];
  const points = scores.map((s, i) => ({ cx: x(i), cy: y(s.t), score: s }));
  const polyline = points.map((p) => `${p.cx},${p.cy}`).join(" ");

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full"
      role="img"
      aria-label="6개 하위 요인 T점수 프로파일 차트"
    >
      {/* 평균 범위 밴드 (T 40~60) */}
      <rect
        x={PAD_L}
        y={y(60)}
        width={plotW}
        height={y(40) - y(60)}
        fill="#1f9e9a"
        opacity="0.08"
      />

      {/* 가로 격자 + T점수 눈금 */}
      {gridLines.map((t) => (
        <g key={t}>
          <line
            x1={PAD_L}
            y1={y(t)}
            x2={W - PAD_R}
            y2={y(t)}
            stroke={50 === t ? "#1f9e9a" : "#21313a"}
            strokeOpacity={50 === t ? 0.45 : 0.1}
            strokeWidth={1}
            strokeDasharray={50 === t ? "5 4" : undefined}
          />
          <text
            x={PAD_L - 10}
            y={y(t) + 4}
            textAnchor="end"
            fontSize="11"
            fill="#21313a"
            opacity="0.55"
          >
            {t}
          </text>
        </g>
      ))}

      {/* 밴드 라벨 */}
      <text
        x={W - PAD_R - 6}
        y={y(60) + 14}
        textAnchor="end"
        fontSize="10"
        fill="#136564"
        opacity="0.7"
      >
        평균 범위 (T 40~60)
      </text>

      {/* 프로파일 라인 */}
      <polyline
        points={polyline}
        fill="none"
        stroke="#157f7d"
        strokeWidth="2.5"
        strokeLinejoin="round"
        strokeLinecap="round"
      />

      {/* 점 + 값 라벨 + X축 요인명 */}
      {points.map(({ cx, cy, score }) => {
        const factor = FACTOR_MAP[score.factorId];
        const labelAbove = cy > 42;
        return (
          <g key={score.factorId}>
            <circle cx={cx} cy={cy} r="10" fill="#f5b73d" opacity="0.25" />
            <circle
              cx={cx}
              cy={cy}
              r="4.5"
              fill="#ef9f1c"
              stroke="#fff"
              strokeWidth="2"
            />
            <text
              x={cx}
              y={labelAbove ? cy - 14 : cy + 24}
              textAnchor="middle"
              fontSize="12.5"
              fontWeight="700"
              fill="#135051"
            >
              {score.t}
            </text>
            <text
              x={cx}
              y={H - PAD_B + 20}
              textAnchor="middle"
              fontSize="11.5"
              fontWeight="500"
              fill="#21313a"
              opacity="0.8"
            >
              {factor.name}
            </text>
            <text
              x={cx}
              y={H - PAD_B + 34}
              textAnchor="middle"
              fontSize="9.5"
              fill="#21313a"
              opacity="0.45"
            >
              {score.factorId}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
