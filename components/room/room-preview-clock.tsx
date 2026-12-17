import { useEffect, useRef } from "react";
import calibration from "../../public/room/walk/camera.json";
import { paintHands, type HandAngles } from "./room-clock";
export function PreviewClock({ angles }: { angles: HandAngles | null }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const el = ref.current,
      ctx = el?.getContext("2d");
    if (!angles || !el || !ctx) return;
    const [o, bx, bz, by] = calibration.basis;
    ctx.clearRect(0, 0, el.width, el.height);
    paintHands(ctx, angles, (x, z, h) => [
      (o[0] + (bx[0] - o[0]) * x + (bz[0] - o[0]) * z + (by[0] - o[0]) * h) * el.width,
      (o[1] + (bx[1] - o[1]) * x + (bz[1] - o[1]) * z + (by[1] - o[1]) * h) * el.height,
    ]);
  }, [angles]);
  return <canvas ref={ref} className="room-preview-clock" width={1100} height={760} aria-hidden="true" />;
}
