import * as T from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

import { seasonMotion } from "./season-motion";
import { personas, type Persona, type Season, type Exhibit, type RoomView } from "./room-content";
export type { Exhibit, RoomView } from "./room-content";
export type RoomControls = {
  walkTo: (exhibit: Exhibit) => void;
  interact: () => void;
  leave: () => void;
  setPersona: (value: Persona) => void;
  setSeason: (value: Season) => void;
  lookAtWindow: () => void;
  dispose: () => void;
};

const stops = {
  tv: new T.Vector2(0.95, -1.12),
  photos: new T.Vector2(-1.27, -1.63),
  switch: new T.Vector2(2.8, -1.67),
  window: new T.Vector2(-2.6, -1.02),
  desk: new T.Vector2(-1.81, -1.04),
  notebook: new T.Vector2(0.36, 0.48),
};
const exhibits = Object.keys(stops) as Exhibit[];
const obstacles = [
  [-3.13, -1.72, -0.88, 1.88], // sofa
  [-1.58, 0.23, -0.17, 1.15], // low table
  [-0.34, 2.25, -2.43, -1.42], // TV console
  [2.0, 2.71, -1.46, -0.73], // corner plant
  [1.89, 3.09, -0.4, 1.51], // daybed
  [-3.1, -1.9, -1.96, -1.12], // laptop desk
];
function open(x: number, z: number) {
  return (
    x >= -2.91 &&
    x <= 2.98 &&
    z >= -2.14 &&
    z <= 2.2 &&
    !obstacles.some(([x0, x1, z0, z1]) => x >= x0 && x <= x1 && z >= z0 && z <= z1)
  );
}

// A small four-neighbour grid lets a tap behind a piece of furniture remain reachable.
const grid: T.Vector2[] = [];
for (let z = -2.04; z <= 2.15; z += 0.24) {
  for (let x = -2.84; x <= 2.95; x += 0.24) {
    if (open(x, z)) grid.push(new T.Vector2(x, z));
  }
}
const edges = grid.map((point) =>
  grid.flatMap((other, i) => {
    const distance = point.distanceToSquared(other);
    return distance > 0.001 && distance < 0.06 ? [i] : [];
  }),
);
function nearestGrid(p: T.Vector2) {
  let closest = 0;
  for (let i = 1; i < grid.length; i++) {
    if (grid[i].distanceToSquared(p) < grid[closest].distanceToSquared(p)) closest = i;
  }
  return closest;
}
function pathBetween(start: T.Vector2, end: T.Vector2): T.Vector2[] {
  const first = nearestGrid(start),
    last = nearestGrid(end);
  const queue = [first],
    parents = new Map([[first, first]]);
  for (let i = 0; i < queue.length && !parents.has(last); i++) {
    for (const next of edges[queue[i]]) {
      if (parents.has(next)) continue;
      parents.set(next, queue[i]);
      queue.push(next);
    }
  }
  if (!parents.has(last)) return [];
  const path = open(end.x, end.y) ? [end.clone()] : [];
  for (let point = last; point !== first; point = parents.get(point)!) path.unshift(grid[point]);
  return path;
}

export async function createRoom(
  canvas: HTMLCanvasElement,
  video: HTMLVideoElement,
  signal: AbortSignal,
  onView: (mode: RoomView) => void,
  onNear: (target: Exhibit | null) => void,
): Promise<RoomControls> {
  const response = await fetch("/room/room.glb.gz", { signal });
  if (!response.ok) throw new Error("방 모델을 불러오지 못했습니다.");
  const raw = await response.arrayBuffer();
  const zipped = new Uint8Array(raw)[0] === 0x1f;
  const data = zipped
    ? await new Response(new Blob([raw]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()
    : raw;
  const { scene: room } = await new GLTFLoader().parseAsync(data, "");
  function discardModel() {
    const mats = new Set<T.Material>(),
      geometries = new Set<T.BufferGeometry>();
    room.traverse((node) => {
      if (node instanceof T.Mesh) {
        geometries.add(node.geometry);
        for (const mat of Array.isArray(node.material) ? node.material : [node.material]) mats.add(mat);
      }
    });
    geometries.forEach((g) => g.dispose());
    mats.forEach((m) => m.dispose());
  }
  if (signal.aborted) {
    discardModel();
    throw new DOMException("Aborted", "AbortError");
  }
  const characters = new Map(personas.map(({ id }) => [id, room.getObjectByName(id)]));
  if (personas.some(({ id }) => !characters.get(id))) {
    discardModel();
    throw new Error("방 캐릭터를 찾을 수 없습니다.");
  }
  let persona: Persona = "Panda";
  let avatar = characters.get(persona)!;
  let renderer: T.WebGLRenderer;
  try {
    renderer = new T.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "low-power" });
  } catch (error) {
    discardModel();
    throw error;
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.8));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFSoftShadowMap;
  renderer.outputColorSpace = T.SRGBColorSpace;
  renderer.toneMapping = T.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  const scene = new T.Scene();
  scene.add(room);
  const ambient = new T.HemisphereLight(0xfff5df, 0xb4b09d, 2.0);
  scene.add(ambient);
  const sun = new T.DirectionalLight(0xffebcf, 2.4);
  sun.position.set(-2, 7, 4);
  sun.castShadow = true;
  Object.assign(sun.shadow.camera, { left: -5, right: 5, top: 5, bottom: -5, near: 0.1, far: 17 });
  sun.shadow.mapSize.set(1024, 1024);
  sun.shadow.normalBias = 0.021;
  scene.add(sun);
  const outdoors = seasonMotion(room, sun, ambient);
  room.traverse((node) => {
    if (node instanceof T.Mesh) {
      node.castShadow = true;
      node.receiveShadow = true;
    }
  });
  const shadow = new T.Mesh(new T.PlaneGeometry(35, 35), new T.ShadowMaterial({ opacity: 0.13 }));
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = -0.461;
  shadow.receiveShadow = true;
  scene.add(shadow);
  const texture = new T.VideoTexture(video);
  texture.colorSpace = T.SRGBColorSpace;
  const screen = new T.Mesh(
    new T.PlaneGeometry(1.89, 1.063),
    new T.MeshBasicMaterial({ map: texture, toneMapped: false }),
  );
  screen.position.set(0.95, 1.435, -1.836);
  scene.add(screen);
  const camera = new T.OrthographicCamera(-5, 5, 4, -4, 0.05, 70);
  let mode: RoomView = "room",
    near: Exhibit | null = null,
    intent: Exhibit | null = null;
  let path: T.Vector2[] = [],
    disarmed = false,
    alive = true,
    visible = true;
  const feet = new T.Vector2(avatar.position.x, avatar.position.z);
  const keys = new Set<string>();
  let limbs: (T.Object3D | undefined)[] = [];
  function setPersona(next: Persona) {
    const angle = avatar.rotation.y;
    persona = next;
    for (const [key, m] of characters) if (m) m.visible = mode === "room" && key === next;
    avatar = characters.get(next)!;
    avatar.position.set(feet.x, 0.065, feet.y);
    avatar.rotation.y = angle;
    limbs = ["LegL", "LegR", "ArmL", "ArmR"].map((n) => room.getObjectByName(next + n));
    for (const l of limbs) if (l) l.rotation.x = 0;
  }
  setPersona(persona);
  const ray = new T.Raycaster(),
    ground = new T.Plane(new T.Vector3(0, 1, 0), 0);
  const hitBoxes = {
    tv: new T.Box3(new T.Vector3(-0.08, 0.78, -2.12), new T.Vector3(1.98, 2.08, -1.78)),
    switch: new T.Box3(new T.Vector3(2.44, 1.0, -2.41), new T.Vector3(2.83, 1.53, -2.22)),
    window: new T.Box3(new T.Vector3(-3.15, 0.97, -1.68), new T.Vector3(-2.91, 2.36, 1.06)),
    desk: new T.Box3(new T.Vector3(-3.0, 0.7, -1.9), new T.Vector3(-2.0, 1.19, -1.15)),
    notebook: new T.Box3(new T.Vector3(-1.25, 0.45, 0.08), new T.Vector3(-0.75, 0.66, 0.45)),
    photos: new T.Box3(new T.Vector3(-2.86, 0.9, -2.38), new T.Vector3(-0.48, 1.98, -1.83)),
  };
  let width = 1,
    height = 1,
    frame = 0,
    lastTime = 0,
    gait = 0;
  const aim = new T.Vector3(0, 0.86, 0),
    wantedAim = new T.Vector3(),
    wantedPosition = new T.Vector3();
  camera.position.set(6.5, 7.26, 9.0);
  let viewHeight = 7;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  function updateCamera(dt: number, snap = false) {
    const aspect = width / height;
    let destHeight: number;
    if (mode === "room") {
      wantedAim.set(0, 0.86, 0);
      wantedPosition.set(6.5, 7.26, 9.0);
      destHeight = Math.max(7.04, 9.95 / aspect);
    } else if (mode === "tv") {
      wantedAim.set(0.95, 1.3, -1.84);
      wantedPosition.set(0.95, 1.3, 3.2);
      destHeight = Math.max(1.52, 2.15 / aspect);
    } else if (mode === "window" || mode === "switch") {
      if (mode === "window") {
        destHeight = Math.max(1.62, 3.05 / aspect);
        wantedAim.set(-3.22, 1.68, -0.28);
        wantedPosition.set(1.9, 1.68, -0.28);
      } else {
        destHeight = Math.max(1.86, 2.3 / aspect);
        wantedAim.set(2.12, 1.18, -2.2);
        wantedPosition.set(2.3, 1.24, 2.9);
      }
    } else if (mode === "desk" || mode === "notebook") {
      destHeight = Math.max(2.9, 3.9 / aspect);
      const x = mode === "desk" ? -2.46 : -0.68,
        z = mode === "desk" ? -1.5 : 0.5;
      wantedAim.set(x, 0.58, z);
      wantedPosition.set(x + 1.6, 3.25, z + 3.1);
    } else {
      destHeight = Math.max(1.75, 2.95 / aspect);
      const shelfAim = 1.45 - (width < 480 ? 0.3 : 0.23) * destHeight;
      wantedAim.set(-1.66, shelfAim, -2.07);
      wantedPosition.set(-1.66, shelfAim, 3.5);
    }
    const f = snap || reduced.matches ? 1 : 1 - Math.exp(-5.8 * dt);
    aim.lerp(wantedAim, f);
    camera.position.lerp(wantedPosition, f);
    viewHeight += (destHeight - viewHeight) * f;
    camera.top = viewHeight / 2;
    camera.bottom = -viewHeight / 2;
    camera.right = (viewHeight * aspect) / 2;
    camera.left = -camera.right;
    camera.lookAt(aim);
    camera.updateProjectionMatrix();
  }
  function switchView(v: RoomView) {
    if (mode === v) return;
    mode = v;
    path = [];
    intent = null;
    keys.clear();
    avatar!.visible = v === "room";
    onView(v);
    if (v === "room") disarmed = true;
  }
  function leave() {
    switchView("room");
  }
  function walkTo(t: Exhibit) {
    if (mode !== "room") switchView("room");
    intent = t;
    disarmed = false;
    path = pathBetween(feet, stops[t]);
    if (feet.distanceTo(stops[t]) < 0.2) switchView(t);
  }
  function interact() {
    if (mode === "room" && near) switchView(near);
  }
  const directions = new Set([
    "KeyW",
    "KeyA",
    "KeyS",
    "KeyD",
    "ArrowUp",
    "ArrowLeft",
    "ArrowDown",
    "ArrowRight",
  ]);
  function keydown(e: KeyboardEvent) {
    if (mode !== "room" || e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.code === "KeyE" || e.code === "Enter") {
      e.preventDefault();
      if (!e.repeat) interact();
      return;
    }
    if (directions.has(e.code)) {
      e.preventDefault();
      keys.add(e.code);
      path = [];
      intent = null;
    }
  }
  function keyup(e: KeyboardEvent) {
    keys.delete(e.code);
  }
  function clearKeys() {
    keys.clear();
  }
  let pressedAt: [number, number] | null = null;
  function pointerDown(e: PointerEvent) {
    if (mode === "room") pressedAt = [e.clientX, e.clientY];
  }
  function pointerUp(e: PointerEvent) {
    if (mode !== "room" || !pressedAt) return;
    const drag = Math.hypot(e.clientX - pressedAt[0], e.clientY - pressedAt[1]);
    pressedAt = null;
    if (drag > 9) return;
    canvas.focus({ preventScroll: true });
    const bounds = canvas.getBoundingClientRect();
    ray.setFromCamera(
      new T.Vector2(((e.clientX - bounds.left) / width) * 2 - 1, 1 - ((e.clientY - bounds.top) / height) * 2),
      camera,
    );
    let selected: Exhibit | null = null,
      closest = Infinity;
    const entry = new T.Vector3();
    for (const t of exhibits) {
      if (ray.ray.intersectBox(hitBoxes[t], entry)) {
        const d = ray.ray.origin.distanceToSquared(entry);
        if (d < closest) {
          closest = d;
          selected = t;
        }
      }
    }
    if (selected) {
      walkTo(selected);
      return;
    }
    const p = ray.ray.intersectPlane(ground, new T.Vector3());
    if (p && open(p.x, p.z)) {
      intent = null;
      path = pathBetween(feet, new T.Vector2(p.x, p.z));
    }
  }
  function resize() {
    const r = canvas.getBoundingClientRect();
    width = Math.max(1, r.width);
    height = Math.max(1, r.height);
    renderer.setSize(width, height, false);
    updateCamera(0, true);
  }
  const moveVec = new T.Vector2();
  function tick(stamp: number) {
    frame = 0;
    if (!alive || !visible || document.hidden) return;
    const dt = Math.min(0.055, Math.max(0, (stamp - lastTime) / 1000));
    lastTime = stamp;
    moveVec.set(0, 0);
    if (mode === "room") {
      const ax =
        Number(keys.has("KeyD") || keys.has("ArrowRight")) -
        Number(keys.has("KeyA") || keys.has("ArrowLeft"));
      const az =
        Number(keys.has("KeyS") || keys.has("ArrowDown")) - Number(keys.has("KeyW") || keys.has("ArrowUp"));
      if (ax || az) {
        moveVec
          .set(0.811 * ax + 0.585 * az, -0.585 * ax + 0.811 * az)
          .normalize()
          .multiplyScalar(1.9 * dt);
        if (open(feet.x + moveVec.x, feet.y)) feet.x += moveVec.x;
        else moveVec.x = 0;
        if (open(feet.x, feet.y + moveVec.y)) feet.y += moveVec.y;
        else moveVec.y = 0;
      } else if (path.length) {
        moveVec.subVectors(path[0], feet);
        const len = moveVec.length();
        moveVec.setLength(Math.min(len, 2.15 * dt));
        feet.add(moveVec);
        if (len <= 2.15 * dt + 0.001) path.shift();
      }
      if (moveVec.lengthSq() > 0.000001) {
        const target = Math.atan2(moveVec.x, moveVec.y);
        avatar!.rotation.y +=
          Math.atan2(Math.sin(target - avatar!.rotation.y), Math.cos(target - avatar!.rotation.y)) *
          Math.min(1, dt * 14);
        gait += dt * 11;
      }
      const stride = moveVec.lengthSq() > 0.000001 && !reduced.matches ? Math.sin(gait) * 0.34 : 0;
      limbs.forEach((l, i) => {
        if (l) l.rotation.x = i === 0 || i === 3 ? stride : -stride;
      });
      avatar!.position.set(feet.x, 0.063 + Math.abs(stride) * 0.09, feet.y);
      let nearest: Exhibit | null = null,
        distance = 0.6;
      for (const target of exhibits) {
        const d = feet.distanceTo(stops[target]);
        if (d < distance) {
          distance = d;
          nearest = target;
        }
      }
      if (nearest !== near) {
        near = nearest;
        onNear(near);
      }
      if (!nearest) disarmed = false;
      if (intent && !path.length && feet.distanceTo(stops[intent]) < 0.25) switchView(intent);
      else if (!intent && !disarmed && near === "tv" && feet.distanceTo(stops.tv) < 0.45) switchView("tv");
    }
    outdoors.tick(dt, reduced.matches);
    updateCamera(dt);
    renderer.render(scene, camera);
    frame = requestAnimationFrame(tick);
  }
  function resumeLoop() {
    if (alive && visible && !document.hidden && !frame) {
      lastTime = performance.now();
      frame = requestAnimationFrame(tick);
    }
  }
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  const inView = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (visible) resumeLoop();
    else clearKeys();
  });
  inView.observe(canvas);
  canvas.addEventListener("keydown", keydown);
  window.addEventListener("keyup", keyup);
  canvas.addEventListener("blur", clearKeys);
  canvas.addEventListener("pointerdown", pointerDown);
  canvas.addEventListener("pointerup", pointerUp);
  window.addEventListener("blur", clearKeys);
  document.addEventListener("visibilitychange", resumeLoop);
  resize();
  resumeLoop();
  function dispose() {
    if (!alive) return;
    alive = false;
    cancelAnimationFrame(frame);
    observer.disconnect();
    inView.disconnect();
    canvas.removeEventListener("keydown", keydown);
    window.removeEventListener("keyup", keyup);
    canvas.removeEventListener("blur", clearKeys);
    canvas.removeEventListener("pointerdown", pointerDown);
    canvas.removeEventListener("pointerup", pointerUp);
    window.removeEventListener("blur", clearKeys);
    document.removeEventListener("visibilitychange", resumeLoop);
    screen.geometry.dispose();
    screen.material.dispose();
    texture.dispose();
    shadow.geometry.dispose();
    shadow.material.dispose();
    sun.shadow.dispose();
    discardModel();
    renderer.dispose();
  }
  return {
    walkTo,
    interact,
    leave,
    setPersona,
    setSeason: outdoors.set,
    lookAtWindow: () => switchView("window"),
    dispose,
  };
}
