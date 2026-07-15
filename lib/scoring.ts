import { ANIMAL_TYPES } from "@/lib/mock/animals";
import { FACTORS } from "@/lib/mock/factors";
import { NORM_TABLE } from "@/lib/mock/norms";
import { QUESTIONS } from "@/lib/mock/questions";
import type {
  AgeGroupId,
  FactorId,
  FactorScore,
  Gender,
  ScoringResult,
  ValidationResult,
} from "@/lib/types";

/**
 * 채점 엔진 — 전 과정이 순수 함수라 수작업 채점 결과와의 전건 대조 검증이 쉽다.
 *
 * 파이프라인: 응답 검증 → 역채점 → 가중치 적용 → 요인별 원점수 합산
 *            → 규준표 매핑 → T점수·백분위 환산 → 동물 유형 판별
 */

const LIKERT_MIN = 1;
const LIKERT_MAX = 5;

/** 1단계: 응답 데이터 검증 (누락·범위 오류) */
export function validateResponses(responses: number[]): ValidationResult {
  const errors: string[] = [];
  if (responses.length !== QUESTIONS.length) {
    errors.push(
      `응답 수 불일치: ${QUESTIONS.length}문항 중 ${responses.length}개 수신`,
    );
  }
  responses.forEach((v, i) => {
    if (!Number.isFinite(v) || v < LIKERT_MIN || v > LIKERT_MAX) {
      errors.push(`문항 ${i + 1}: 허용 범위(1~5) 밖의 값 "${v}"`);
    }
  });
  return { ok: 0 === errors.length, errors };
}

/** 2~3단계: 역채점 + 가중치를 적용한 요인별 가중 원점수 */
export function computeRawScores(responses: number[]): Record<FactorId, number> {
  const raw = { AE: 0, ES: 0, SO: 0, AT: 0, RA: 0, SR: 0 } as Record<FactorId, number>;
  QUESTIONS.forEach((q, i) => {
    const answered = responses[i];
    const scored = q.reverse ? LIKERT_MAX + LIKERT_MIN - answered : answered;
    raw[q.factorId] += scored * q.weight;
  });
  (Object.keys(raw) as FactorId[]).forEach((k) => {
    raw[k] = Math.round(raw[k] * 10) / 10;
  });
  return raw;
}

/** 표준정규분포 누적확률 (Abramowitz–Stegun 근사) */
function normalCdf(z: number): number {
  const sign = 0 > z ? -1 : 1;
  const x = Math.abs(z) / Math.SQRT2;
  const t = 1 / (1 + 0.3275911 * x);
  const erf =
    1 -
    ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) *
      t +
      0.254829592) *
      t *
      Math.exp(-x * x);
  return 0.5 * (1 + sign * erf);
}

function levelOf(t: number): FactorScore["level"] {
  if (60 <= t) return "high";
  if (40 >= t) return "low";
  return "mid";
}

/** 4~5단계: 규준표 매핑 → T점수·백분위 환산 */
export function computeFactorScores(
  responses: number[],
  ageGroup: AgeGroupId,
  gender: Gender,
): FactorScore[] {
  const raw = computeRawScores(responses);
  const norms = NORM_TABLE[ageGroup][gender];
  return FACTORS.map((factor) => {
    const { mean, sd } = norms[factor.id];
    const z = (raw[factor.id] - mean) / sd;
    const t = Math.min(80, Math.max(20, 50 + 10 * z));
    const percentile = Math.min(99, Math.max(1, normalCdf(z) * 100));
    return {
      factorId: factor.id,
      raw: raw[factor.id],
      t: Math.round(t * 10) / 10,
      percentile: Math.round(percentile),
      level: levelOf(t),
    };
  });
}

/** 6단계: T점수 프로파일과 유형 프로토타입의 유클리드 거리로 동물 유형 판별 */
export function matchAnimalType(factorScores: FactorScore[]) {
  const tOf = Object.fromEntries(
    factorScores.map((s) => [s.factorId, s.t]),
  ) as Record<FactorId, number>;

  const ranking = ANIMAL_TYPES.map((animal) => {
    const distance = Math.sqrt(
      (Object.keys(animal.prototype) as FactorId[]).reduce(
        (sum, id) => sum + (tOf[id] - animal.prototype[id]) ** 2,
        0,
      ),
    );
    return { animal, distance: Math.round(distance * 10) / 10 };
  }).sort((a, b) => a.distance - b.distance);

  return ranking;
}

/** 전체 채점 파이프라인 — 결과지 렌더링의 입력을 만든다 */
export function score(
  responses: number[],
  ageGroup: AgeGroupId,
  gender: Gender,
): ScoringResult {
  const factorScores = computeFactorScores(responses, ageGroup, gender);
  const animalRanking = matchAnimalType(factorScores);
  return { factorScores, animal: animalRanking[0].animal, animalRanking };
}
