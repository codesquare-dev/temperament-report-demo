import type { ExamineeRecord } from "@/lib/types";

/**
 * 샘플 검사자 데이터 (가상 아동)
 *
 * 실제 서비스에서는 구글 폼 응답 시트의 한 행이 이 구조로 파싱된다.
 * responses는 문항 id 순서(1~24)의 리커트 응답(1~5)이다.
 */
export const SAMPLE_CHILD: ExamineeRecord = {
  code: "DEMO-2026-0417",
  childName: "김단비",
  gender: "F",
  ageGroup: "5-6",
  ageLabel: "만 5세 (61개월)",
  guardianEmail: "parent@example.com",
  testDate: "2026-07-10",
  responses: [
    // AE 활동 에너지 (문항 1~4)
    4, 3, 2, 4,
    // ES 정서 안정성 (문항 5~8)
    4, 5, 2, 2,
    // SO 사회적 개방성 (문항 9~12)
    5, 4, 2, 5,
    // AT 주의 조절력 (문항 13~16)
    3, 4, 3, 3,
    // RA 규칙 적응성 (문항 17~20)
    4, 3, 3, 4,
    // SR 감각 반응성 (문항 21~24)
    3, 2, 3, 3,
  ],
};
