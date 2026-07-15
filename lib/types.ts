/**
 * 도메인 타입 정의
 *
 * 실제 서비스에서는 구글 폼 응답(Google Forms API) → 채점 엔진 → 결과지 렌더링으로
 * 흐르는 데이터 구조를 그대로 반영했다. 이 데모의 모든 검사명·요인·규준·유형은
 * 실존 검사와 무관한 가상 데이터다.
 */

/** 6개 하위 요인 식별자 (가상) */
export type FactorId = "AE" | "ES" | "SO" | "AT" | "RA" | "SR";

export type Gender = "M" | "F";

/** 연령 규준 그룹 (만 나이 기준) */
export type AgeGroupId = "3-4" | "5-6" | "7-8";

/** 하위 요인 정의 + 수준별 해석 문구 */
export interface Factor {
  id: FactorId;
  name: string;
  english: string;
  /** 이 요인이 측정하는 것 */
  description: string;
  /** T점수 수준별 해석 문구 */
  interpretation: {
    high: string;
    mid: string;
    low: string;
  };
  /** 수준별 양육 가이드 한 줄 */
  parentingTip: {
    high: string;
    mid: string;
    low: string;
  };
}

/** 검사 문항 — 가중치와 역채점 플래그를 포함 */
export interface Question {
  id: number;
  factorId: FactorId;
  text: string;
  /** 문항 가중치 (규준 개발 시 요인 부하량 기반으로 산정된다고 가정) */
  weight: number;
  /** 역채점 문항 여부 (응답 v → 6 - v) */
  reverse: boolean;
}

/** 규준표 한 칸 — 연령×성별 집단의 요인별 원점수 평균/표준편차 */
export interface NormEntry {
  mean: number;
  sd: number;
}

/** 규준표: 연령그룹 → 성별 → 요인 → {mean, sd} */
export type NormTable = Record<
  AgeGroupId,
  Record<Gender, Record<FactorId, NormEntry>>
>;

/** 8가지 동물 유형 (가상) — 프로토타입 T점수 프로파일과의 거리로 판별 */
export interface AnimalType {
  id: string;
  name: string;
  emoji: string;
  tagline: string;
  description: string;
  strengths: string[];
  caution: string;
  /** 유형의 대표 T점수 프로파일 (요인별) */
  prototype: Record<FactorId, number>;
}

/** 구글 폼에서 수집된다고 가정하는 검사자(아동) 정보 + 응답 */
export interface ExamineeRecord {
  /** 검사자 식별용 고유 코드 */
  code: string;
  childName: string;
  gender: Gender;
  ageGroup: AgeGroupId;
  ageLabel: string;
  guardianEmail: string;
  testDate: string;
  /** 문항 순서대로의 리커트 응답 (1~5) */
  responses: number[];
}

/** 요인 하나의 채점 결과 */
export interface FactorScore {
  factorId: FactorId;
  raw: number;
  t: number;
  percentile: number;
  level: "high" | "mid" | "low";
}

/** 채점 엔진의 최종 산출물 — 결과지 렌더링의 입력 */
export interface ScoringResult {
  factorScores: FactorScore[];
  animal: AnimalType;
  /** 유형 판별 시 유사도 순위 (2순위 유형 표기용) */
  animalRanking: { animal: AnimalType; distance: number }[];
}

/** 응답 데이터 검증 결과 */
export interface ValidationResult {
  ok: boolean;
  errors: string[];
}
