// Glass corners in room coordinates, clockwise from the upper left.
export const laptopCorners = [
  [2.4425, 1.115, -2.10345],
  [2.9575, 1.115, -2.10345],
  [2.4425, 0.845, -2.08455],
];
export const pages = [
  {
    title: "주간보고서 접근 권한",
    lines: [
      "로그인 없이 열리던 주간보고서 화면을 수정했습니다.",
      "보고서 데이터를 보내는 API 세 곳에서도",
      "로그인 세션과 담당 업무를 확인하도록 바꿨습니다.",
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
  { label: "이전", x: 30, width: 130 },
  { label: "넘기기", x: 170, width: 148 },
  { label: "처음으로", x: 383, width: 155 },
] as const;
export function drawLaptop(page: number, canvas = document.createElement("canvas")) {
  canvas.width = 1136;
  canvas.height = 592;
  const c = canvas.getContext("2d")!;
  c.scale(2, 2);
  const font = (size: number, weight: number) => {
    c.font = weight + " " + size + "px -apple-system, BlinkMacSystemFont, 'Apple SD Gothic Neo', sans-serif";
  };
  c.fillStyle = "#f7f3e8";
  c.fillRect(0, 0, 568, 296);
  c.fillStyle = "#254c43";
  c.fillRect(0, 0, 568, 42);
  c.fillStyle = "#f7f3e8";
  font(17, 650);
  c.fillText("김태곤의 작업 기록  /  VitAlGuard", 28, 28);
  c.textAlign = "right";
  c.fillText(page + 1 + " / " + pages.length, 540, 28);
  c.textAlign = "left";
  font(33, 750);
  c.fillStyle = "#223d34";
  c.fillText(pages[page].title, 28, 92);
  c.fillStyle = "#37443d";
  font(20, 500);
  pages[page].lines.forEach((line, i) => c.fillText(line, 29, 134 + i * 31, 515));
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
    font(19, 650);
    c.fillText(b.label, b.x + b.width / 2, 265);
  });
  return canvas;
}
