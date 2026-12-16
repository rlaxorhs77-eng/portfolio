import { useRef } from "react";
export function RoomStick({ move }: { move: (x: number, y: number) => void }) {
  const pointer = useRef<number | null>(null);
  const knob = useRef<HTMLSpanElement>(null);
  function handle(e: React.PointerEvent<HTMLDivElement>) {
    if (e.pointerId !== pointer.current) return;
    const r = e.currentTarget.getBoundingClientRect(),
      radius = r.width * 0.32;
    const x = (e.clientX - r.left - r.width / 2) / radius,
      y = (e.clientY - r.top - r.height / 2) / radius;
    const length = Math.max(1, Math.hypot(x, y));
    if (knob.current)
      knob.current.style.transform =
        "translate(" + (x / length) * radius + "px," + (y / length) * radius + "px)";
    move(x / length, y / length);
  }
  function stop(e: React.PointerEvent<HTMLDivElement>) {
    if (e.pointerId !== pointer.current) return;
    pointer.current = null;
    move(0, 0);
    if (knob.current) knob.current.style.transform = "";
  }
  return (
    <div
      className="room-stick"
      aria-label="캐릭터 이동 스틱"
      onPointerDown={(e) => {
        if (pointer.current !== null) return;
        e.preventDefault();
        pointer.current = e.pointerId;
        e.currentTarget.setPointerCapture(e.pointerId);
        handle(e);
      }}
      onPointerMove={handle}
      onPointerUp={stop}
      onPointerCancel={stop}
      onLostPointerCapture={stop}
    >
      <span ref={knob} />
    </div>
  );
}
