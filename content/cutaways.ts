// The pin coordinates are % of the square render, projected by the Blender camera.
// Level is the vertical position of the connected label on the wide diagram.
export type Part = {
  name: string;
  use: string;
  x: number;
  y: number;
  side: "left" | "right";
  level: number;
};

const gas: Part[] = [
  {
    name: "일산화탄소 센서 · MQ-7",
    use: "일산화탄소에 반응합니다.",
    x: 33.61,
    y: 22.58,
    side: "left",
    level: 10,
  },
  {
    name: "산소 센서 · SEN0322",
    use: "공기 중 산소 농도를 잽니다.",
    x: 54.16,
    y: 21.68,
    side: "right",
    level: 10,
  },
  { name: "환경 센서 · BME280", use: "온도·습도·기압을 잽니다.", x: 73.83, y: 21.66, side: "right", level: 26 },
  { name: "상태 표시등", use: "색으로 위험 단계를 알립니다.", x: 29.06, y: 39.94, side: "left", level: 42 },
  { name: "음소거 버튼", use: "표시등은 두고 소리만 끕니다.", x: 37.5, y: 39.46, side: "left", level: 26 },
  {
    name: "제어 보드 · ESP32-S3",
    use: "측정값을 모아 서버로 보냅니다.",
    x: 34.55,
    y: 45.19,
    side: "left",
    level: 58,
  },
  { name: "부저", use: "위험할 때 경보음을 냅니다.", x: 55.43, y: 49.65, side: "right", level: 42 },
  { name: "전압 분배 회로", use: "센서 신호의 전압을 낮춥니다.", x: 70.51, y: 51.35, side: "right", level: 58 },
  { name: "브레드보드", use: "각 부품을 전기적으로 연결합니다.", x: 70.54, y: 57.79, side: "right", level: 74 },
  {
    name: "황화수소 센서 · MQ-136",
    use: "황화수소에 반응합니다.",
    x: 69.9,
    y: 68.12,
    side: "right",
    level: 90,
  },
  { name: "전원 보드 · V9", use: "배터리 전압을 5V로 높입니다.", x: 26.92, y: 78.4, side: "left", level: 74 },
  {
    name: "18650 배터리 2개",
    use: "외부 전원 없이 장치를 구동합니다.",
    x: 42.7,
    y: 73.14,
    side: "left",
    level: 90,
  },
];

const aed: Part[] = [
  { name: "혼과 덮개", use: "경보음이 퍼지는 통로입니다.", x: 44.45, y: 32.85, side: "left", level: 17 },
  {
    name: "슬라이드 스위치",
    use: "표시등과 부저를 켜고 끕니다.",
    x: 73.85,
    y: 17.46,
    side: "right",
    level: 13,
  },
  {
    name: "경고·위험 표시등",
    use: "노란색은 경고, 빨간색은 위험입니다.",
    x: 83.69,
    y: 45.92,
    side: "right",
    level: 32,
  },
  { name: "수동 경보 버튼", use: "누르면 1분간 경보가 울립니다.", x: 31.61, y: 53.98, side: "left", level: 39 },
  {
    name: "브레드보드",
    use: "부저와 표시등의 회로를 연결합니다.",
    x: 76.97,
    y: 61.09,
    side: "right",
    level: 51,
  },
  { name: "저항", use: "표시등에 흐르는 전류를 제한합니다.", x: 78.94, y: 67.57, side: "right", level: 70 },
  { name: "부저 4개", use: "차례로 울려 경보음을 냅니다.", x: 32.86, y: 71.7, side: "left", level: 61 },
  {
    name: "라즈베리 파이",
    use: "서버에서 상태를 받아 경보를 제어합니다.",
    x: 50.01,
    y: 69.29,
    side: "right",
    level: 89,
  },
  { name: "전원 입력 단자", use: "어댑터에서 5V 전원을 받습니다.", x: 46.7, y: 75.59, side: "left", level: 83 },
];

export const cutaways = {
  gas: {
    title: "GasPod 단면도",
    src: "/img/cutaways/gaspod.webp",
    parts: gas,
    alt: "아크릴 케이스 앞면을 절개해 상단의 세 센서, 가운데 제어 회로, 하단의 배터리와 황화수소 센서를 보여주는 GasPod",
  },
  aed: {
    title: "AED-alert 단면도",
    src: "/img/cutaways/aed-alert.webp",
    parts: aed,
    alt: "전면과 상판 일부를 절개해 붉은 덮개 아래의 혼, 라즈베리 파이, 좌우 회로와 부저를 보이게 한 AED-alert",
  },
} as const;
