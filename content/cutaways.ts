// The pin coordinates are % of the square render, projected by the Blender camera.
// Level is the vertical position of the connected label on the wide diagram.
type Anchor = { x: number; y: number };

export type Callout = Anchor & {
  name: string;
  use: string;
  targets?: (Anchor & { via: string })[];
  side: "left" | "right";
  level: number;
};

// The guide can still answer questions about components without a callout.
const gasParts = [
  { name: "일산화탄소 센서 · MQ-7", use: "일산화탄소에 반응합니다." },
  { name: "산소 센서 · SEN0322", use: "공기 중 산소 농도를 잽니다." },
  { name: "환경 센서 · BME280", use: "온도·습도·기압을 잽니다." },
  { name: "상태 표시등", use: "색으로 위험 단계를 알립니다." },
  { name: "음소거 버튼", use: "표시등은 두고 소리만 끕니다." },
  { name: "제어 보드 · ESP32-S3", use: "측정값을 모아 서버로 보냅니다." },
  { name: "부저", use: "위험할 때 경보음을 냅니다." },
  { name: "전압 분배 회로", use: "센서 신호의 전압을 낮춥니다." },
  { name: "브레드보드", use: "각 부품을 전기적으로 연결합니다." },
  { name: "황화수소 센서 · MQ-136", use: "황화수소에 반응합니다." },
  { name: "전원 보드 · V9", use: "배터리 전압을 5V로 높입니다." },
  { name: "18650 배터리 2개", use: "외부 전원 없이 장치를 구동합니다." },
];

const boardDescription = "온디바이스 연산과 각 센서의 데이터를 인터넷으로 보내줍니다.";
const sulfide = { x: 69.9, y: 68.12 };
const gas: Callout[] = [
  {
    name: "밀폐공간 질식 사고 원인 TOP 3",
    use: "황화수소·일산화탄소 중독과 산소 결핍에 대비해 센서 3종을 배치했습니다.",
    x: 20,
    y: 31,
    side: "left",
    level: 31,
    // Join the three sensor leads below the top shelf, clear of the electronics.
    targets: [
      { x: 33.61, y: 22.58, via: "H25.19" },
      { x: 54.16, y: 21.68, via: "H46.5" },
      { ...sulfide, via: "H46.5 V57 L57.62 68.12" },
    ],
  },
  {
    name: "온습도기압센서",
    use: "외부 날씨 데이터의 사각지대인 실내 작업 공간과 같은 내부 환경 상태는 온습도기압센서가 메꿉니다.",
    x: 73.83,
    y: 21.66,
    side: "right",
    level: 28,
  },
  {
    name: "ESP32",
    use: boardDescription,
    x: 34.55,
    y: 45.19,
    side: "left",
    level: 60,
  },
  {
    name: "황화수소 센서",
    use: "황화수소는 공기보다 무거워 낮은 곳에 모일 수 있어 센서를 가장 아래에 배치했습니다.",
    ...sulfide,
    side: "right",
    level: 72,
  },
];

const aedParts = [
  { name: "혼과 덮개", use: "경보음이 퍼지는 통로입니다." },
  { name: "슬라이드 스위치", use: "표시등과 부저를 켜고 끕니다." },
  { name: "경고·위험 표시등", use: "노란색은 경고, 빨간색은 위험입니다." },
  { name: "수동 경보 버튼", use: "누르면 1분간 경보가 울립니다." },
  { name: "브레드보드", use: "부저와 표시등의 회로를 연결합니다." },
  { name: "저항", use: "표시등에 흐르는 전류를 제한합니다." },
  { name: "부저 4개", use: "차례로 울려 경보음을 냅니다." },
  { name: "라즈베리 파이", use: "서버에서 상태를 받아 경보를 제어합니다." },
  { name: "전원 입력 단자", use: "어댑터에서 5V 전원을 받습니다." },
];

const aed: Callout[] = [
  {
    name: "혼과 덮개",
    use: "소리는 퍼지되, 외부 먼지 및 빗물을 막기 위한 최적의 형태",
    x: 44.45,
    y: 32.85,
    side: "left",
    level: 26,
  },
  {
    name: "부저 4개",
    use: "제세동기의 위치를 현장에 알립니다.",
    x: 32.86,
    y: 71.7,
    side: "left",
    level: 68,
  },
  {
    name: "라즈베리 파이",
    use: boardDescription,
    x: 50.01,
    y: 69.29,
    side: "right",
    level: 81,
  },
];

export const cutaways = {
  gas: {
    title: "GasPod 단면도",
    src: "/img/cutaways/gaspod.webp",
    parts: gasParts,
    notes: gas,
    alt: "아크릴 케이스 앞면을 절개해 상단의 세 센서, 가운데 제어 회로, 하단의 배터리와 황화수소 센서를 보여주는 GasPod",
  },
  aed: {
    title: "AED-alert 단면도",
    src: "/img/cutaways/aed-alert.webp",
    parts: aedParts,
    notes: aed,
    alt: "전면과 상판 일부를 절개해 붉은 덮개 아래의 혼, 라즈베리 파이, 좌우 회로와 부저를 보이게 한 AED-alert",
  },
} as const;
