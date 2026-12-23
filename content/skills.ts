import type { IconName } from "@/components/ui-icon";

type SkillGroup = {
  id: string;
  name: string;
  description: string;
  items: readonly { icon: IconName; name: string; detail: string }[];
};

export const skillGroups = [
  { id: "data", name: "데이터베이스", description: "신규 스키마부터 접근 권한과 검증까지", items: [
    { icon: "postgresql", name: "PostgreSQL", detail: "스키마 · 마이그레이션" },
    { icon: "database", name: "SQL / RLS", detail: "판정 로직 · 접근 제어" },
    { icon: "trigger", name: "DB 트리거", detail: "원천 측정값 변경 방지" },
  ] },
  { id: "security", name: "보안 · 접근 제어", description: "관제 웹 접근 권한과 데이터 암호화", items: [
    { icon: "tls", name: "TLS", detail: "관제 서버 ↔ PostgreSQL 통신 암호화" },
    { icon: "vault", name: "AES-256-GCM", detail: "개인정보 컬럼 암호화" },
    { icon: "usercheck", name: "로그인 확인", detail: "내부 페이지 7곳 접근 제한" },
    { icon: "api", name: "API 권한 검사", detail: "API 3곳에서 소속 기관별 권한 확인" },
  ] },
  { id: "hardware", name: "임베디드 · IoT", description: "센서 수집, 펌웨어와 현장 장치 제작", items: [
    { icon: "espressif", name: "ESP32", detail: "펌웨어 · OTA" },
    { icon: "raspberrypi", name: "Raspberry Pi", detail: "GPIO · 경광등 제어" },
  ] },
  { id: "llm", name: "생성형 AI", description: "현장 질의응답과 답변 근거 확인", items: [
    { icon: "microphone", name: "HyperCLOVA X", detail: "현장 정보 · 법령 설명 챗봇" },
  ] },
  { id: "ml", name: "온디바이스 ML", description: "학습과 검증, 추론 모듈 전달", items: [
    { icon: "python", name: "Python", detail: "모델 학습 · 검증" },
    { icon: "swift", name: "Swift / Core ML", detail: "모델 변환 · 판정 모듈" },
    { icon: "onnx", name: "ONNX", detail: "추론 모듈 · 통합 계약" },
  ] },
  { id: "app", name: "앱 요구정의 · 검수", description: "태블릿의 사용 흐름과 실기기 동작 확인", items: [
    { icon: "kotlin", name: "Kotlin / Compose", detail: "UI·UX 계획 · 검수" },
    { icon: "android", name: "Android", detail: "실기기 검증" },
  ] },
] as const satisfies readonly SkillGroup[];
