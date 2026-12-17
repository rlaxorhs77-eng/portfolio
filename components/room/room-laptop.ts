export const pages = [
  {
    title: "주간보고서 접근 권한",
    lines: [
      "로그인 없이 열리던 보고서 화면을 수정했습니다.",
      "보고서 API 세 곳에서 로그인 세션과",
      "담당 업무를 함께 확인하도록 바꿨습니다.",
    ],
  },
  {
    title: "현장별 DB 접근 범위",
    lines: [
      "PostgreSQL에 행 수준 보안(RLS) 정책을 적용했습니다.",
      "담당한 현장의 기록을 기준으로 데이터를 읽고",
      "쓸 수 있는 범위를 정했습니다.",
    ],
  },
  {
    title: "담당관 태블릿 현장 검수",
    lines: [
      "현장에서 사진과 메모를 입력해 전송하는 흐름을",
      "설계했습니다. 전송 결과가 불분명할 때 기록을",
      "복구할 수 있는지 실제 태블릿에서 확인했습니다.",
    ],
  },
];
export const pageButtons = [
  { label: "이전", x: 66, width: 138 },
  { label: "넘기기", x: 215, width: 138 },
  { label: "처음으로", x: 364, width: 138 },
] as const;
export function drawLaptop(page: number, canvas = document.createElement("canvas"), compact = false) {
  canvas.width = 1136;
  canvas.height = 592;
  const c = canvas.getContext("2d")!;
  c.scale(2, 2);
  const font = (size: number, weight: number) => {
    c.font = weight + " " + size + "px -apple-system, BlinkMacSystemFont, 'Apple SD Gothic Neo', sans-serif";
  };
  c.fillStyle = "#fbf8ed";
  c.fillRect(0, 0, 568, 296);
  c.fillStyle = "#284c42";
  c.fillRect(0, 0, 568, 39);
  c.textAlign = "center";
  c.fillStyle = "#fff8e7";
  font(16, 650);
  c.fillText("김태곤의 작업 기록  /  VitAlGuard", 284, 25);
  c.textAlign = "right";
  c.fillStyle = "#dde6d9";
  font(15, 550);
  c.fillText(page + 1 + " / " + pages.length, 545, 25);
  c.textAlign = "center";
  c.fillStyle = "#203d35";
  font(33, 750);
  c.fillText(pages[page].title, 284, 91);
  c.fillStyle = "#859c86";
  c.fillRect(267, 105, 34, 2);
  c.fillStyle = "#344239";
  font(compact ? 24 : 21, 500);
  pages[page].lines.forEach((line, i) => c.fillText(line, 284, 139 + i * 30, 514));
  c.fillStyle = "#d8d5c3";
  c.fillRect(27, 221, 514, 0.8);
  pageButtons.forEach((b, i) => {
    const disabled = i === 1 ? page === pages.length - 1 : page === 0;
    c.fillStyle = disabled ? "#e2ded2" : "#d8e7d2";
    c.beginPath();
    c.roundRect(b.x, 237, b.width, 43, 10);
    c.fill();
    c.strokeStyle = disabled ? "#d3d0c4" : "#658974";
    c.lineWidth = 1.1;
    c.stroke();
    c.fillStyle = disabled ? "#777a70" : "#234b34";
    c.textAlign = "center";
    font(compact ? 21 : 19, 650);
    c.fillText(b.label, b.x + b.width / 2, 265);
  });
  return canvas;
}
