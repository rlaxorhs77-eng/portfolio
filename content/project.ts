export const youtube = "https://youtu.be/suM9BOJuzj0";
export const github = "https://github.com/rlaxorhs77-eng";
export const email = "rlaxorhs77@gmail.com";
export const competition = "2026년 공공조달데이터·AI 활용 창업경진대회";
export const training = {
  school: "스마트인재개발원",
  course: "엣지 AI 기반 헬스케어 서비스 개발자 과정",
  hours: "1,040시간",
} as const;
export const watchRole = "워치 AI 모델";

export const roles = [
  {
    id: "db",
    name: "DB 설계",
    art: "data",
    cover: "담당 현장에 따라 기록 열람 범위 나누기",
    word: "Data",
    summary: [
      ["조달청 담당관", "여러 현장 기록 통합 조회"],
      ["현장 안전 감독관", "담당 현장 기록만 조회"],
    ],
  },
  {
    id: "hardware",
    name: "현장 하드웨어",
    art: "hardware",
    cover: "가스 위험과 제세동기 위치를 빛과 소리로 알리기",
    word: "IoT",
    summary: [
      ["GasPod", "가스 농도 측정 및 위험 경보"],
      ["AED-alert", "빛과 소리로 제세동기 위치 안내"],
    ],
  },
  {
    id: "tablet",
    name: "담당관 태블릿 앱",
    art: "app",
    cover: "순찰 중에 경보를 확인하고 점검 사진으로 보고하기",
    word: "App",
    summary: [
      ["현장 순찰", "경보 및 점검 일정 확인"],
      ["점검 보고", "사진에 펜으로 표시 후 전송"],
    ],
  },
  {
    id: "watch",
    name: watchRole,
    art: "ml",
    cover: "워치 미니앱으로 낙상 AI 학습 데이터 모으기",
    word: "ML",
    summary: [
      ["워치 미니앱", "동작별 학습 데이터 수집"],
      ["AI 모델 3종", "작업 동작·충격·회복 판별"],
    ],
  },
  {
    id: "chatbot",
    name: "현장 챗봇",
    art: "mascot",
    cover: "서버 규칙으로 AI가 볼 수 있는 사내 정보 제한하기",
    word: "Chat",
    summary: [
      ["정보 보호", "조회 권한 확인 및 실명 제외"],
      ["답변 검증", "사내 기준과 AI 답변 대조"],
    ],
  },
] as const;

export type Photo = { src: string; caption: string; alt: string };

export const award: Photo = {
  src: "/img/award.webp",
  caption: "아이디어 기획 부문 대상 · 조달청장상",
  alt: "2026년 8월 3일 조달청이 팀 VitAlGuard에 수여한 대상 상장. 팀원 성명은 가려져 있습니다.",
};
export const erd: Photo[] = [
  {
    src: "/img/erd.svg",
    caption: "B 현장 안전 감독관",
    alt: "사용자 계정에서 현장 배정을 확인합니다. B 현장만 맡은 안전 감독관은 A 현장 경보를 볼 수 없고 B 현장 경보 1건을 조회합니다.",
  },
  {
    src: "/img/erd-officer.svg",
    caption: "조달청 담당관",
    alt: "사용자 계정에서 현장 배정을 확인합니다. A·B 현장을 맡은 조달청 담당관은 두 현장의 경보를 1건씩 총 2건 조회합니다.",
  },
];
export const gas: Photo[] = [
  {
    src: "/img/hardware/GasPod1.webp",
    caption: "GasPod · 케이스",
    alt: "삼각대에 고정한 투명 케이스의 GasPod 시제품",
  },
  {
    src: "/img/hardware/GasPod2.webp",
    caption: "GasPod · 센서부",
    alt: "상단의 흰 센서 덮개 세 개와 중앙의 회로 기판",
  },
  { src: "/img/hardware/GasPod3.webp", caption: "GasPod · 배선", alt: "반대편에서 본 내부 배선과 하단 전원부" },
];
export const aed: Photo[] = [
  {
    src: "/img/hardware/AEDalert1.webp",
    caption: "AED-alert · 정면",
    alt: "흰 케이스 위에 빨간 경광등을 얹은 AED-alert 정면",
  },
  {
    src: "/img/hardware/AEDalert2.webp",
    caption: "AED-alert · 상단",
    alt: "위에서 본 경광등과 흰색 케이스 조립부",
  },
  { src: "/img/hardware/AEDalert3.webp", caption: "AED-alert · 후면", alt: "전원선이 연결된 AED-alert의 뒷면" },
];
export const tablet: Photo[] = [
  {
    src: "/img/tablet/03.webp",
    caption: "점검 기록",
    alt: "워크 캘린더에서 점검 기록과 촬영 시각을 찾는 화면",
  },
  {
    src: "/img/tablet/workers.webp",
    caption: "사진 촬영",
    alt: "태블릿으로 안전모와 주황색 안전조끼를 착용한 작업자 세 명을 촬영하는 시연 장면",
  },
  {
    src: "/img/tablet/note.webp",
    caption: "노트 기능",
    alt: "태블릿 사진에 작업자 세 명의 안전모, 안전조끼, 안전화 착용 여부를 펜으로 표시한 시연 장면",
  },
];
export const watchMiniApp: Photo[] = [
  {
    src: "/img/watch-mini/motion.webp",
    caption: "동작 선택",
    alt: "낙상, 망치질, 내려치기, 던지기, 걷기, 앉기 중 망치질을 선택한 워치 미니앱",
  },
  {
    src: "/img/watch-mini/recovery.webp",
    caption: "회복 여부 선택",
    alt: "충격 후 10초간 손목 움직임을 기록하는 미니앱에서 회복과 비회복을 선택하는 화면",
  },
];
export const watch: Photo[] = [
  { src: "/img/watch/07.webp", caption: "정상", alt: "갤럭시 워치의 심박수와 산소포화도, 피부 온도 요약" },
  { src: "/img/watch/11.webp", caption: "무동작", alt: "움직임이 없을 때의 워치 요약 화면" },
  { src: "/img/watch/14.webp", caption: "심박 추이", alt: "시간에 따른 심박수 변화를 확인하는 그래프" },
];

export const chatbot: Photo[] = [
  {
    src: "/img/chatbot/weather.webp",
    caption: "현장 챗봇 시연",
    alt: "파란 안전모를 쓴 마스코트와 함께 현장 날씨를 안내하는 VitAlGuard 현장 어시스턴트 시연 화면",
  },
  {
    src: "/img/chatbot/harness.svg",
    caption: "LLM(챗봇의 엔진)의 위치 시각화",
    alt: "LLM(챗봇의 엔진)의 위치 시각화. 사내 서버가 접근 권한에 따라 데이터베이스를 조회합니다. 하네스는 LLM에 전달할 정보에서 실명과 심박수를 제외하고 돌아온 답변을 검증합니다. LLM은 데이터베이스를 직접 조회할 수 없습니다.",
  },
];

export const engineering = [
  {
    title: "DB 설계",
    stack: "PostgreSQL · SQL · RLS",
    text: "74개 테이블을 현장 중심으로 연결했습니다. 조회할 때마다 DB가 배정 여부를 검사하도록 하고, 원본 측정값의 수정을 제한했습니다. 기존 테스트 203건을 새 구조에 맞춰 복원해 결함 3건을 찾았습니다. 신규 DB는 별도 환경에서 검증했으며 운영 전환은 보류했습니다.",
  },
  {
    title: "현장 하드웨어",
    stack: "ESP32-S3 · Wi-Fi OTA · Raspberry Pi",
    text: "GasPod는 산소·일산화탄소·황화수소와 온습도 측정값을 5초마다 전송합니다. 배터리로만 구동하면서 무선 업데이트를 시험했습니다. 충전 중에는 잔량과 남은 사용 시간을 숨기고, 최근 5분간 전압을 수신하지 못하면 이전 잔량을 표시하지 않도록 했습니다. 워치가 낙상을 감지하면 AED-alert가 경광등과 부저 4개로 제세동기 위치를 알리도록 설계했습니다. 두 장치는 시제품입니다."
  },
  {
    title: "담당관 태블릿 앱",
    stack: "Kotlin · Jetpack Compose",
    text: "사진을 확대할 때 선이 그어지지 않게 펜과 손가락의 역할을 나눴습니다. 펜으로는 필기하고 손가락으로는 사진을 옮기거나 확대합니다. 전송함 20건과 자동 전송 10건의 시험 결과를 검토했습니다. 최종 검수에서는 앱 전체 자동 테스트 327건, 화면 미리보기 35건, 실기기 기능 시험 10건이 통과했습니다.",
  },
  {
    title: watchRole,
    stack: "watchOS · Swift · Core Motion · Core ML · Wear OS · ONNX",
    text: "Apple Watch 미니앱으로 동작 이름과 손목 움직임을 함께 수집했습니다. 작업 동작 판별(work_veto)과 충격 판별(impact)은 3명의 기록으로 학습하고 나머지 1명의 기록으로 검증했습니다. 검증 대상을 바꿔 4회 반복했습니다. 회복 판별(recovery)은 1명의 기록으로만 검증했습니다. 실제 워치 시험에서 망치질에는 알림이 울리지 않았고 낙상 후 10초간 움직임이 없을 때는 알림이 울렸습니다.",
  },
  {
    title: "현장 챗봇",
    stack: "HyperCLOVA X · TypeScript · Next.js",
    text: "서버가 에이전트의 데이터 조회와 답변 검증을 맡습니다. 현장 질문은 허용된 13개 유형 안에서 처리하고, 조회 권한이 없는 항목은 모델에 보내지 않습니다. 작업 배치 질문에서는 서버가 DB를 조회해 권고안을 정하고 HyperCLOVA X는 그 근거를 설명합니다. 모델이 판정을 바꾸거나 배치를 단정하면 교정을 요청하고, 다시 실패하면 서버가 만든 안내문을 표시합니다.",
  },
] as const;
