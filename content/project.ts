export const youtube = "https://youtu.be/suM9BOJuzj0";
export const github = "https://github.com/rlaxorhs77-eng";
export const email = "rlaxorhs77@gmail.com";
export const competition = "2026년 공공조달데이터·AI 활용 창업경진대회";
export const watchRole = "워치 AI 모델";

export const roles = [
  {
    id: "db",
    name: "DB 설계",
    art: "data",
    cover: "담당 현장에 따라 기록 열람 범위 나누기",
    word: "Data",
    summary: ["조달청 담당관은 여러 현장을,", "현장 안전 감독관은 맡은 현장만 보게 했습니다."],
  },
  {
    id: "hardware",
    name: "현장 하드웨어",
    art: "hardware",
    cover: "가스 위험과 제세동기 위치를 빛과 소리로 알리기",
    word: "IoT",
    summary: ["가스 위험과 제세동기 위치를", "빛과 소리로 알리는 두 장치를 만들었습니다."],
  },
  {
    id: "tablet",
    name: "담당관 태블릿 앱",
    art: "app",
    cover: "순찰 중에 경보를 확인하고 점검 사진으로 보고하기",
    word: "App",
    summary: ["안전 담당관이 순찰 중에도 경보를 확인하고", "점검 사진에 직접 표시해 보고할 수 있습니다."],
  },
  {
    id: "watch",
    name: watchRole,
    art: "ml",
    cover: "정상 동작을 낙상으로 오탐하는 경우 줄이기",
    word: "ML",
    summary: ["일상 동작을 낙상으로 잘못 판단하는지", "같은 워치 기록으로 두 기준을 비교했습니다."],
  },
  {
    id: "chatbot",
    name: "현장 챗봇",
    art: "mascot",
    cover: "안전 규정에 대한 답변과 근거 조문 함께 보여주기",
    word: "Chat",
    summary: ["현장 관리자가 안전 규정을 물으면", "챗봇 답변 아래에 근거 조문을 함께 보여줍니다."],
  },
] as const;

export type Photo = { src: string; caption: string; alt: string };

export const award: Photo = {
  src: "/img/award.webp",
  caption: "아이디어 기획 부문 대상 · 조달청장상",
  alt: "2026년 8월 3일 조달청이 팀 VitAlGuard에 수여한 대상 상장. 팀원 성명은 가려져 있습니다.",
};
export const erd: Photo = {
  src: "/img/erd.svg",
  caption: "신규 DB 구조도 · 옵시디언 ERD 발췌",
  alt: "조직은 사용자와 현장에 연결되고, 사용자는 현장 배정을 통해 담당 현장을 정합니다. 현장은 장치, 경보, 조달 계약, 증빙과 연결됩니다.",
};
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
export const watch: Photo[] = [
  { src: "/img/watch/07.webp", caption: "정상", alt: "갤럭시 워치의 심박수와 산소포화도, 피부 온도 요약" },
  { src: "/img/watch/11.webp", caption: "무동작", alt: "움직임이 없을 때의 워치 요약 화면" },
  { src: "/img/watch/14.webp", caption: "심박 추이", alt: "시간에 따른 심박수 변화를 확인하는 그래프" },
];

export const chatbot: Photo[] = [
  {
    src: "/img/chatbot/explanation.webp",
    caption: "법령 설명",
    alt: "현장 어시스턴트에 실내 온도와 습도 조절에 관한 규정을 질문하고 설명과 근거 조문을 확인하는 화면",
  },
  {
    src: "/img/chatbot/weather.webp",
    caption: "현장 날씨",
    alt: "오늘 날씨를 묻자 챗봇이 현장의 체감온도와 풍속 등 조회한 수치를 정리한 시연 화면",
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
    stack: "Wear OS · Kotlin · ONNX",
    text: "작업 동작, 충격, 움직임 회복을 판단하는 모델 3개를 학습하고 검증했습니다. 갤럭시 워치 기록으로 1.8G와 2.8G 두 기준을 비교했습니다. 충격 점수는 보조 자료로만 썼습니다. 위험 판정과 2.8G 이상 충격이 겹치면 30초 동안 취소 입력이나 움직임이 있는지 확인합니다. 충격이 약한 낙상은 놓칠 수 있어 기준 미달 기록도 남겼습니다.",
  },
  {
    title: "현장 챗봇",
    stack: "HyperCLOVA X · TypeScript · Next.js",
    text: "현장 질문을 날씨, 가스, 법령 등 13개 유형으로 분류했습니다. 대표 질문 28개가 모두 예상한 유형으로 분류됐습니다. 날씨 질문에는 서버에서 조회한 기상 수치를 썼습니다. 조문 검색은 제560조와 수록되지 않은 제999조로 시험했습니다.",
  },
] as const;
