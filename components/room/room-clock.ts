export const clockInterval = 3 * 60 * 1000;
export type HandAngles = { hour: number; minute: number };
type Point = [number, number];
type Projection = (x: number, z: number, height: number) => Point;

export function handAngles(time: Date): HandAngles {
  const minute = time.getMinutes() + time.getSeconds() / 60;
  return { hour: (((time.getHours() % 12) + minute / 60) * Math.PI) / 6, minute: (minute * Math.PI) / 30 };
}

export function paintHands(c: CanvasRenderingContext2D, angles: HandAngles, project: Projection) {
  for (const [angle, length, radius, depth] of [
    [angles.hour, Math.hypot(0.065, 0.04), 0.016, -2.238],
    [angles.minute, Math.hypot(0.12, 0.1), 0.012, -2.225],
  ]) {
    const dx = Math.sin(angle),
      dy = Math.cos(angle);
    const corner = (along: number, side: number) =>
      project(2.54 + dx * along + dy * side, depth, 2.04 + dy * along - dx * side);
    c.beginPath();
    c.moveTo(...corner(0, -radius));
    c.lineTo(...corner(length, -radius));
    c.lineTo(...corner(length, radius));
    c.lineTo(...corner(0, radius));
    c.closePath();
    c.fillStyle = "#443c31";
    c.fill();
  }
}
