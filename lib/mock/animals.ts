import type { AnimalType } from "@/lib/types";

/**
 * 8가지 동물 유형 (가상)
 *
 * 각 유형은 6요인 T점수의 대표 프로파일(prototype)을 가진다.
 * 채점 엔진은 아동의 T점수 프로파일과 각 유형 프로토타입 사이의
 * 유클리드 거리를 계산해 가장 가까운 유형으로 판별한다.
 * 실제 서비스에서는 클라이언트가 보유한 유형 판별 규칙을 그대로 구현한다.
 */
export const ANIMAL_TYPES: AnimalType[] = [
  {
    id: "lion",
    name: "사자형",
    emoji: "🦁",
    tagline: "앞장서는 씩씩한 리더",
    description:
      "에너지가 넘치고 또래 사이에서 자연스럽게 앞장서는 유형입니다. 새로운 상황을 두려워하지 않고 몸으로 부딪히며 배웁니다.",
    strengths: ["주도성", "도전 정신", "빠른 적응력"],
    caution: "이기고 싶은 마음이 앞설 때 차례와 양보를 연습하도록 도와주세요.",
    prototype: { AE: 65, ES: 55, SO: 64, AT: 50, RA: 46, SR: 45 },
  },
  {
    id: "dolphin",
    name: "돌고래형",
    emoji: "🐬",
    tagline: "어울림을 즐기는 분위기 메이커",
    description:
      "사람을 좋아하고 감정이 안정적이어서 어디서나 잘 어울리는 유형입니다. 함께하는 놀이에서 가장 큰 기쁨을 느낍니다.",
    strengths: ["친화력", "정서적 안정", "긍정 정서"],
    caution: "혼자 보내는 시간도 즐길 수 있도록 균형을 잡아 주세요.",
    prototype: { AE: 58, ES: 62, SO: 66, AT: 48, RA: 53, SR: 49 },
  },
  {
    id: "owl",
    name: "부엉이형",
    emoji: "🦉",
    tagline: "깊이 파고드는 꼬마 관찰자",
    description:
      "한 가지에 오래 몰입하고 관찰하는 힘이 뛰어난 유형입니다. 서두르지 않고 차분하게 자기 세계를 넓혀 갑니다.",
    strengths: ["집중력", "관찰력", "끈기"],
    caution: "몰입을 갑자기 끊기보다 미리 예고하고 전환 시간을 주세요.",
    prototype: { AE: 41, ES: 57, SO: 43, AT: 66, RA: 58, SR: 52 },
  },
  {
    id: "rabbit",
    name: "토끼형",
    emoji: "🐰",
    tagline: "마음결이 고운 섬세한 감성가",
    description:
      "작은 변화도 민감하게 알아차리는 풍부한 감수성의 유형입니다. 공감 능력이 뛰어나지만 자극이 많은 날엔 쉽게 지칩니다.",
    strengths: ["공감 능력", "섬세한 감수성", "신중함"],
    caution: "자극이 많았던 날에는 조용히 회복할 시간과 공간을 마련해 주세요.",
    prototype: { AE: 45, ES: 38, SO: 45, AT: 49, RA: 52, SR: 66 },
  },
  {
    id: "turtle",
    name: "거북이형",
    emoji: "🐢",
    tagline: "자기 속도로 완주하는 꾸준파",
    description:
      "차분하고 규칙을 잘 지키며 자기 속도로 꾸준히 나아가는 유형입니다. 급하지 않지만 시작한 일은 끝까지 해냅니다.",
    strengths: ["성실함", "규칙 준수", "안정감"],
    caution: "속도를 재촉하기보다 아이의 리듬을 인정해 주면 잠재력이 커집니다.",
    prototype: { AE: 38, ES: 60, SO: 46, AT: 58, RA: 65, SR: 42 },
  },
  {
    id: "squirrel",
    name: "다람쥐형",
    emoji: "🐿️",
    tagline: "호기심 가득한 에너자이저",
    description:
      "넘치는 에너지와 예민한 감각으로 세상 곳곳을 탐험하는 유형입니다. 새로운 자극을 발견하는 눈이 빠릅니다.",
    strengths: ["호기심", "탐색 에너지", "빠른 반응"],
    caution: "관심이 빠르게 옮겨 다니므로 활동을 짧게 나누어 완성 경험을 쌓아 주세요.",
    prototype: { AE: 66, ES: 45, SO: 55, AT: 38, RA: 41, SR: 60 },
  },
  {
    id: "puppy",
    name: "강아지형",
    emoji: "🐶",
    tagline: "함께라서 행복한 다정한 친구",
    description:
      "사람을 잘 따르고 약속을 잘 지키는 다정한 유형입니다. 칭찬과 인정 속에서 가장 크게 자랍니다.",
    strengths: ["다정함", "협동심", "약속 지키기"],
    caution: "칭찬에 민감한 만큼, 결과보다 과정을 칭찬해 주세요.",
    prototype: { AE: 55, ES: 55, SO: 61, AT: 45, RA: 62, SR: 48 },
  },
  {
    id: "cat",
    name: "고양이형",
    emoji: "🐱",
    tagline: "혼자서도 단단한 독립파",
    description:
      "자기만의 세계가 뚜렷하고 혼자 하는 활동에서 힘을 얻는 유형입니다. 원하는 것과 원하지 않는 것이 분명합니다.",
    strengths: ["독립심", "자기 주관", "차분한 몰입"],
    caution: "선택지를 주고 스스로 고르게 하면 협조가 훨씬 쉬워집니다.",
    prototype: { AE: 45, ES: 52, SO: 36, AT: 60, RA: 43, SR: 57 },
  },
];
