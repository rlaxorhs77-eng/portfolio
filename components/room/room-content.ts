export const personas = [
  {
    id: "Panda",
    animal: "래서판다",
    role: "백엔드 개발자",
    outfit: "청록색 털모자와 후드",
    image: "/room/panda.webp",
  },
  {
    id: "Rabbit",
    animal: "토끼",
    role: "프론트엔드 개발자",
    outfit: "살구색 베레모와 데님 멜빵",
    image: "/room/rabbit.webp",
  },
  {
    id: "Rudolph",
    animal: "루돌프",
    role: "DB·보안 개발자",
    outfit: "둥근 안경과 자주색 목도리",
    image: "/room/rudolph.webp",
  },
] as const;
export type Persona = (typeof personas)[number]["id"];
export const seasons = [
  { id: "Spring", label: "봄", scene: "참새가 벚꽃 가지에 앉고 꽃잎이 바람에 흩어집니다." },
  { id: "Summer", label: "여름", scene: "초록 잎이 흔들리고 가끔 짧은 소나기가 지나갑니다." },
  { id: "Autumn", label: "가을", scene: "붉게 물든 가지에서 단풍잎이 한 장씩 떨어집니다." },
  { id: "Winter", label: "겨울", scene: "눈이 얹힌 가지에서 까치가 주위를 살피다 날아갑니다." },
] as const;
export type Season = (typeof seasons)[number]["id"];
export const exhibitNames = {
  tv: "TV",
  sofa: "소파",
  photos: "액자",
  switch: "계절 스위치",
  window: "창문",
  desk: "노트북",
  notebook: "기획 노트",
} as const;
export type Exhibit = keyof typeof exhibitNames;
export type RoomView = "room" | Exhibit;
export const deskNote = {
  title: "VitAlGuard에서 맡은 일",
  text: "로그인 없이 열리던 주간보고서를 수정했습니다. 보고서 데이터를 보내는 API 세 곳에서 로그인 세션과 담당 업무를 확인하도록 바꿨습니다.",
  detail:
    "DB에는 현장별로 데이터를 읽고 쓸 수 있는 범위를 정했습니다. 담당관 태블릿에서는 사진과 메모를 전송하는 흐름을 설계하고 실제 기기에서 검수했습니다.",
  href: "#역할",
} as const;
