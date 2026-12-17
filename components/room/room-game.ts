import type { Exhibit, Persona, RoomView, Season } from "./room-content";

import layout from "./room-layout.json";
import { laptopCorners } from "./room-laptop";

import type { HandAngles } from "./room-clock";

export interface Player {
  x: number;
  z: number;
  heading: number;
  gait: number;
  moving: boolean;
  seated: boolean;
  bed: number;
  bedY: number;
  persona: Persona;
}
export interface Zoom {
  scale: number;
  centerX: number;
  centerY: number;
}
export interface Display {
  resize(width: number, height: number): void;
  draw(player: Player, view: RoomView, dt: number, reduced: boolean, zoom: Zoom): void;
  setSeason(season: Season): void;
  setPage(page: number): void;
  setClock(angles: HandAngles): void;
  projectPoint(x: number, y: number, z: number, zoom: Zoom): [number, number];
  dispose(): void;
}
export type RoomControls = Awaited<ReturnType<typeof createGame>>;

const exhibits = Object.keys(layout.exhibits) as Exhibit[];
const furniture = Object.values(layout.furniture);
function free(x: number, z: number) {
  const [left, right, back, front] = layout.bounds;
  return (
    x >= left &&
    x <= right &&
    z >= back &&
    z <= front &&
    furniture.every(([l, r, b, f]) => {
      const dx = Math.max(l - x, 0, x - r),
        dz = Math.max(b - z, 0, z - f);
      return dx * dx + dz * dz >= layout.radius * layout.radius;
    })
  );
}
const movementKeys = new Set([
  "KeyW",
  "KeyA",
  "KeyS",
  "KeyD",
  "ArrowUp",
  "ArrowLeft",
  "ArrowDown",
  "ArrowRight",
]);

export async function createGame(
  surface: HTMLDivElement,
  video: HTMLVideoElement,
  signal: AbortSignal,
  onView: (v: RoomView) => void,
  onNear: (e: Exhibit | null) => void,
  onBed: (occupied: boolean) => void,
  positionLaptop: (corners: [number, number][]) => void,
) {
  let canvas = document.createElement("canvas");
  let display: Display;
  let flat = false;
  try {
    const gl = canvas.getContext("webgl2", { alpha: true, antialias: true, powerPreference: "low-power" });
    if (!gl) throw new Error("WebGL unavailable");
    const { createDisplay } = await import("./room-scene");
    display = await createDisplay(canvas, gl, video, signal);
  } catch (error) {
    if (signal.aborted) throw error;
    canvas = document.createElement("canvas");
    const { createSpriteDisplay } = await import("./room-sprites");
    display = await createSpriteDisplay(canvas, video, signal);
    flat = true;
  }
  if (signal.aborted) {
    display.dispose();
    throw new DOMException("Aborted", "AbortError");
  }
  surface.replaceChildren(canvas);
  const player: Player = {
    x: 2.12,
    z: 1.88,
    heading: 0,
    gait: 0,
    moving: false,
    seated: false,
    bed: 0,
    bedY: 0.065,
    persona: "Panda",
  };
  const held = new Set<string>();
  let stickX = 0,
    stickY = 0,
    mode: RoomView = "room",
    near: Exhibit | null = null;
  let active = true,
    inSight = true,
    request = 0,
    last = 0;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  function stop() {
    held.clear();
    stickX = 0;
    stickY = 0;
    player.moving = false;
  }
  let seatTime = 0,
    standingX = 0,
    standingZ = 0;
  function changeView(next: RoomView) {
    if (mode === next) return;
    stop();
    if (player.seated) {
      player.x = standingX;
      player.z = standingZ;
      player.seated = false;
    }
    mode = next;
    onView(next);
  }
  let tourTarget: Exhibit | null = null;
  let bedActive = false,
    gettingIn = false,
    bedFromX = 0,
    bedFromZ = 0,
    bedHeading = 0;
  function interact() {
    if (bedActive) {
      gettingIn = !gettingIn;
      return;
    }
    if (mode === "room" && near === "bed") {
      stop();
      bedActive = true;
      gettingIn = true;
      bedFromX = player.x;
      bedFromZ = player.z;
      bedHeading = player.heading;
      onBed(true);
      return;
    }
    if (mode !== "room" || !near || player.seated) return;
    if (near === "sofa") {
      stop();
      standingX = player.x;
      standingZ = player.z;
      player.seated = true;
      player.x = standingX < 0.32 ? -0.18 : 0.82;
      player.z = 1.72;
      player.heading = Math.PI;
      seatTime = 0;
      onNear(null);
    } else changeView(near);
  }
  function keydown(e: KeyboardEvent) {
    if (mode !== "room" || e.ctrlKey || e.metaKey || e.altKey || !inSight) return;
    if (bedActive && e.code === "Escape") {
      e.preventDefault();
      gettingIn = false;
      return;
    }
    if (e.code === "KeyF") {
      e.preventDefault();
      if (!e.repeat) interact();
    }
    if (movementKeys.has(e.code)) {
      e.preventDefault();
      held.add(e.code);
    }
  }
  function keyup(e: KeyboardEvent) {
    held.delete(e.code);
  }
  function setStick(x: number, y: number) {
    stickX = x;
    stickY = y;
  }
  const zoom: Zoom = { scale: 1, centerX: 0.5, centerY: 0.5 };
  function wheel(e: WheelEvent) {
    if (mode !== "room" || e.ctrlKey || e.metaKey) return;
    e.preventDefault();
    const rect = surface.getBoundingClientRect();
    const delta = e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? rect.height : 1);
    const scale = Math.max(0.8, Math.min(2.5, zoom.scale * Math.exp(-delta * 0.0016)));
    const shift = 1 / zoom.scale - 1 / scale;
    const margin = Math.abs(0.5 - 0.5 / scale);
    const clamp = (n: number) => Math.min(0.5 + margin, Math.max(0.5 - margin, n));
    zoom.centerX = clamp(zoom.centerX + ((e.clientX - rect.left) / rect.width - 0.5) * shift);
    zoom.centerY = clamp(zoom.centerY + ((e.clientY - rect.top) / rect.height - 0.5) * shift);
    zoom.scale = scale;
  }
  function update(dt: number) {
    const keyX =
      Number(held.has("KeyD") || held.has("ArrowRight")) - Number(held.has("KeyA") || held.has("ArrowLeft"));
    const keyZ =
      Number(held.has("KeyS") || held.has("ArrowDown")) - Number(held.has("KeyW") || held.has("ArrowUp"));
    // The keys follow the floorboards. A touch drag follows the finger on screen.
    const x = keyX + 0.811 * stickX + 0.585 * stickY;
    const z = keyZ - 0.585 * stickX + 0.811 * stickY;
    const length = Math.hypot(x, z);
    player.moving = false;
    if (length > 0.08) {
      const step = (2.15 * dt) / Math.max(1, length);
      const beforeX = player.x,
        beforeZ = player.z;
      const dx = x * step,
        dz = z * step;
      if (free(player.x + dx, player.z)) player.x += dx;
      if (free(player.x, player.z + dz)) player.z += dz;
      player.moving = Math.hypot(player.x - beforeX, player.z - beforeZ) > 0.00001;
      const angle = Math.atan2(dx, dz) - player.heading;
      player.heading += Math.atan2(Math.sin(angle), Math.cos(angle)) * Math.min(1, dt * 17);
      if (player.moving) player.gait += dt * 12;
    }
    let closest: Exhibit | null = null,
      distance = 0.6;
    for (const key of exhibits) {
      const [x, z] = layout.exhibits[key].stop;
      let d = Math.hypot(x - player.x, z - player.z);
      if (key === "sofa")
        for (const [ax, az] of layout.exhibits.sofa.access)
          d = Math.min(d, Math.hypot(ax - player.x, az - player.z));
      if (d < distance) {
        closest = key;
        distance = d;
      }
    }

    if (closest !== near) {
      near = closest;
      onNear(near);
    }
  }
  function frame(time: number) {
    request = 0;
    if (!active || !inSight || document.hidden) return;
    const dt = Math.min(0.12, Math.max(0, (time - last) / 1000));
    last = time;
    if (bedActive) {
      const t = (player.bed = Math.max(0, Math.min(1, player.bed + ((gettingIn ? 1 : -1) * dt) / 0.98)));
      const k = t * t * (3 - 2 * t);
      player.x = bedFromX + (-2.6 - bedFromX) * k;
      player.z = bedFromZ + (1.82 - bedFromZ) * k;
      player.heading = bedHeading + Math.atan2(-Math.sin(bedHeading), Math.cos(bedHeading)) * k;
      player.bedY = 0.065 + 0.77 * k + 0.16 * Math.sin(Math.PI * t);
      if (!gettingIn && t === 0) {
        bedActive = false;
        onBed(false);
        stop();
      }
    } else if (player.seated) {
      seatTime += dt;
      if (seatTime >= 0.8) {
        near = null;
        changeView("tv");
      }
    } else if (mode === "room") {
      // Small collision steps keep slow frames from cutting through furniture.
      const count = Math.max(1, Math.ceil(dt / 0.025));
      for (let i = 0; i < count; i++) update(dt / count);
    }
    display.draw(player, mode, dt, reduced.matches, zoom);
    if (near && mode === "room" && !player.seated) {
      const [x, y, z] = layout.exhibits[near].pin;
      const [u, v] = display.projectPoint(near === "sofa" ? (player.x < 0.32 ? -0.18 : 0.82) : x, y, z, zoom);
      const style = surface.parentElement!.style;
      style.setProperty("--pin-x", (100 * u).toFixed(2) + "%");
      style.setProperty("--pin-y", (100 * v).toFixed(2) + "%");
      style.setProperty("--pin-visibility", u < 0 || u > 1 || v < 0 || v > 1 ? "hidden" : "visible");
    }
    if (tourTarget && mode === "room") {
      const [x, y, z] = layout.exhibits[tourTarget].pin;
      const [u, v] = display.projectPoint(x, y, z, zoom);
      const style = surface.parentElement!.style;
      style.setProperty("--tour-x", (u * 100).toFixed(2) + "%");
      style.setProperty("--tour-y", (v * 100).toFixed(2) + "%");
      style.setProperty("--tour-visibility", u < 0 || u > 1 || v < 0 || v > 1 ? "hidden" : "visible");
    }
    if (mode === "desk")
      positionLaptop(laptopCorners.map(([x, y, z]) => display.projectPoint(x, y, z, zoom)));
    request = requestAnimationFrame(frame);
  }
  function resume() {
    if (active && inSight && !document.hidden && !request) {
      last = performance.now();
      request = requestAnimationFrame(frame);
    }
  }
  function visibility() {
    stop();
    resume();
  }
  function resize() {
    display.resize(Math.max(1, surface.clientWidth), Math.max(1, surface.clientHeight));
  }
  function focus() {
    surface.focus({ preventScroll: true });
  }
  const bounds = new ResizeObserver(resize);
  bounds.observe(surface);
  const observer = new IntersectionObserver(([e]) => {
    inSight = e.isIntersecting;
    if (inSight) resume();
    else stop();
  });
  observer.observe(surface);
  surface.addEventListener("wheel", wheel, { passive: false });
  surface.addEventListener("keydown", keydown);
  surface.addEventListener("pointerdown", focus);
  surface.addEventListener("blur", stop);
  window.addEventListener("keyup", keyup);
  window.addEventListener("blur", stop);
  document.addEventListener("visibilitychange", visibility);
  resize();
  resume();
  return {
    flat,
    interact,
    setStick,
    hold: (code: string) => {
      if (movementKeys.has(code)) held.add(code);
    },
    leave: () => changeView("room"),
    setPersona: (value: Persona) => {
      player.persona = value;
    },
    guideTo: (target: Exhibit | null) => {
      tourTarget = target;
    },
    setClock: display.setClock,
    setPage: (index: number) => display.setPage(index),
    setSeason: (value: Season) => display.setSeason(value),
    dispose() {
      active = false;
      cancelAnimationFrame(request);
      observer.disconnect();
      bounds.disconnect();
      surface.removeEventListener("wheel", wheel);
      surface.removeEventListener("keydown", keydown);
      surface.removeEventListener("pointerdown", focus);
      surface.removeEventListener("blur", stop);
      window.removeEventListener("keyup", keyup);
      window.removeEventListener("blur", stop);
      document.removeEventListener("visibilitychange", visibility);
      display.dispose();
      canvas.remove();
    },
  };
}
