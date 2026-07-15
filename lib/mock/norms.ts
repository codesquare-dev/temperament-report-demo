import type { AgeGroupId, NormTable } from "@/lib/types";

/**
 * 연령×성별 규준표 (가상)
 *
 * 실제 서비스에서는 클라이언트가 보유한 표준화 규준표를 DB(또는 구글 시트)에 저장하고
 * 채점 시 검사자의 연령·성별로 조회한다. 값은 요인별 가중 원점수(범위 4.0~20.0)의
 * 집단 평균(mean)과 표준편차(sd)이며, T점수 환산의 기준이 된다.
 *
 *   T = 50 + 10 × (원점수 − mean) / sd
 */
export const NORM_TABLE: NormTable = {
  "3-4": {
    M: {
      AE: { mean: 13.2, sd: 2.6 },
      ES: { mean: 11.4, sd: 2.8 },
      SO: { mean: 11.8, sd: 2.9 },
      AT: { mean: 10.6, sd: 2.5 },
      RA: { mean: 11.0, sd: 2.7 },
      SR: { mean: 12.1, sd: 2.6 },
    },
    F: {
      AE: { mean: 12.5, sd: 2.5 },
      ES: { mean: 11.9, sd: 2.6 },
      SO: { mean: 12.3, sd: 2.8 },
      AT: { mean: 11.2, sd: 2.4 },
      RA: { mean: 11.8, sd: 2.5 },
      SR: { mean: 12.6, sd: 2.7 },
    },
  },
  "5-6": {
    M: {
      AE: { mean: 13.6, sd: 2.7 },
      ES: { mean: 12.0, sd: 2.7 },
      SO: { mean: 12.4, sd: 2.8 },
      AT: { mean: 11.8, sd: 2.6 },
      RA: { mean: 12.2, sd: 2.6 },
      SR: { mean: 11.8, sd: 2.5 },
    },
    F: {
      AE: { mean: 12.8, sd: 2.5 },
      ES: { mean: 12.4, sd: 2.5 },
      SO: { mean: 12.9, sd: 2.7 },
      AT: { mean: 12.5, sd: 2.5 },
      RA: { mean: 13.0, sd: 2.4 },
      SR: { mean: 12.3, sd: 2.6 },
    },
  },
  "7-8": {
    M: {
      AE: { mean: 13.1, sd: 2.8 },
      ES: { mean: 12.6, sd: 2.6 },
      SO: { mean: 12.7, sd: 2.7 },
      AT: { mean: 12.9, sd: 2.7 },
      RA: { mean: 13.1, sd: 2.5 },
      SR: { mean: 11.5, sd: 2.4 },
    },
    F: {
      AE: { mean: 12.4, sd: 2.6 },
      ES: { mean: 13.0, sd: 2.4 },
      SO: { mean: 13.2, sd: 2.6 },
      AT: { mean: 13.4, sd: 2.5 },
      RA: { mean: 13.6, sd: 2.3 },
      SR: { mean: 12.0, sd: 2.5 },
    },
  },
};

export const AGE_GROUPS: { id: AgeGroupId; label: string }[] = [
  { id: "3-4", label: "만 3~4세" },
  { id: "5-6", label: "만 5~6세" },
  { id: "7-8", label: "만 7~8세" },
];

export const AGE_GROUP_LABEL: Record<AgeGroupId, string> = Object.fromEntries(
  AGE_GROUPS.map((g) => [g.id, g.label]),
) as Record<AgeGroupId, string>;
