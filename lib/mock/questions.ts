import type { Question } from "@/lib/types";

/**
 * 검사 문항 (가상, 24문항 = 6요인 × 4문항)
 *
 * 실제 서비스에서는 구글 폼의 문항 순서와 1:1로 매핑되며,
 * 가중치(weight)와 역채점(reverse) 정보는 규준표와 함께 DB에서 관리한다.
 * 응답 척도: 1(전혀 그렇지 않다) ~ 5(매우 그렇다)
 */
export const QUESTIONS: Question[] = [
  // AE — 활동 에너지
  { id: 1, factorId: "AE", text: "몸을 움직이는 놀이를 오래 해도 지치지 않는다", weight: 1.0, reverse: false },
  { id: 2, factorId: "AE", text: "한자리에 가만히 앉아 있는 것을 어려워한다", weight: 1.2, reverse: false },
  { id: 3, factorId: "AE", text: "몸으로 하는 놀이보다 조용한 실내 놀이를 좋아한다", weight: 1.0, reverse: true },
  { id: 4, factorId: "AE", text: "새로운 놀이터에 가면 바로 뛰어다니기 시작한다", weight: 0.8, reverse: false },

  // ES — 정서 안정성
  { id: 5, factorId: "ES", text: "속상한 일이 있어도 금방 기분을 회복한다", weight: 1.0, reverse: false },
  { id: 6, factorId: "ES", text: "낯선 상황에서도 크게 불안해하지 않는다", weight: 1.2, reverse: false },
  { id: 7, factorId: "ES", text: "사소한 일에도 짜증을 자주 낸다", weight: 1.0, reverse: true },
  { id: 8, factorId: "ES", text: "잠들기 전에 걱정거리를 자주 이야기한다", weight: 0.8, reverse: true },

  // SO — 사회적 개방성
  { id: 9, factorId: "SO", text: "처음 만난 또래에게 먼저 말을 건다", weight: 1.2, reverse: false },
  { id: 10, factorId: "SO", text: "혼자 하는 놀이보다 여럿이 하는 놀이를 좋아한다", weight: 1.0, reverse: false },
  { id: 11, factorId: "SO", text: "낯선 어른 앞에서는 말수가 눈에 띄게 줄어든다", weight: 1.0, reverse: true },
  { id: 12, factorId: "SO", text: "친구 집에 놀러 가는 것을 좋아한다", weight: 0.8, reverse: false },

  // AT — 주의 조절력
  { id: 13, factorId: "AT", text: "한 가지 놀이에 20분 이상 몰입한다", weight: 1.0, reverse: false },
  { id: 14, factorId: "AT", text: "그림책을 끝까지 집중해서 본다", weight: 1.0, reverse: false },
  { id: 15, factorId: "AT", text: "주변에서 소리가 나면 하던 일을 금방 멈춘다", weight: 1.2, reverse: true },
  { id: 16, factorId: "AT", text: "블록 쌓기처럼 정교한 활동을 끝까지 완성한다", weight: 0.8, reverse: false },

  // RA — 규칙 적응성
  { id: 17, factorId: "RA", text: "정해진 순서와 규칙을 잘 따른다", weight: 1.2, reverse: false },
  { id: 18, factorId: "RA", text: "하루 일과가 바뀌어도 크게 흔들리지 않는다", weight: 0.8, reverse: false },
  { id: 19, factorId: "RA", text: "놀이 규칙을 자기 마음대로 바꾸려고 한다", weight: 1.0, reverse: true },
  { id: 20, factorId: "RA", text: "어린이집이나 유치원의 약속을 잘 지킨다", weight: 1.0, reverse: false },

  // SR — 감각 반응성
  { id: 21, factorId: "SR", text: "옷의 상표나 질감에 예민하게 반응한다", weight: 1.0, reverse: false },
  { id: 22, factorId: "SR", text: "갑자기 큰 소리가 나면 심하게 놀란다", weight: 1.2, reverse: false },
  { id: 23, factorId: "SR", text: "새로운 음식의 냄새와 맛에 민감하다", weight: 1.0, reverse: false },
  { id: 24, factorId: "SR", text: "사소한 감각의 변화는 잘 알아차리지 못한다", weight: 0.8, reverse: true },
];
