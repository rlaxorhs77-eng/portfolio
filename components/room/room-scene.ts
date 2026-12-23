import * as T from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { drawLaptop } from "./room-laptop";
import { createWindowFilm } from "./window-film";
import { seasonalFurnishings } from "./season-motion";
import { personas, type RoomView } from "./room-content";
import type { Display, Zoom } from "./room-game";

export async function createDisplay(
  canvas: HTMLCanvasElement,
  context: WebGL2RenderingContext,
  video: HTMLVideoElement,
  signal: AbortSignal,
): Promise<Display> {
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
  let avatar = characters.get("Panda")!;
  let renderer: T.WebGLRenderer;
  try {
    renderer = new T.WebGLRenderer({
      canvas,
      context,
      antialias: true,
      alpha: true,
      powerPreference: "low-power",
    });
  } catch (error) {
    discardModel();
    throw error;
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.8));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFShadowMap;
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
  const setFurnishings = seasonalFurnishings(room, sun, ambient);
  const film = await createWindowFilm();
  const landscape = new T.CanvasTexture(film.canvas);
  landscape.colorSpace = T.SRGBColorSpace;
  landscape.generateMipmaps = false;
  landscape.minFilter = T.LinearFilter;
  const surfaceMaterial = new T.MeshBasicMaterial({ map: landscape, toneMapped: false });
  landscape.flipY = false;
  // glTF UVs use the top-left image convention.
  let season: import("./room-content").Season = "Spring";
  room.traverse((o) => {
    if (o instanceof T.Mesh) {
      const mats = Array.isArray(o.material) ? o.material : [o.material];
      if (mats.some((m) => m.name === "LandscapeScreen")) o.material = surfaceMaterial;
    }
    if (/Bough[0-9]+$|Drift[0-9]+$/.test(o.name))
      o.traverse((c) => {
        if (c instanceof T.Mesh) c.visible = false;
      });
  });
  let laptopPage = 0,
    compactPage = false;
  const laptopCanvas = drawLaptop(0),
    pageTexture = new T.CanvasTexture(laptopCanvas);
  pageTexture.colorSpace = T.SRGBColorSpace;
  pageTexture.flipY = false;
  const pageMaterial = new T.MeshBasicMaterial({ map: pageTexture, toneMapped: false });
  room.traverse((node) => {
    if (node instanceof T.Mesh && !Array.isArray(node.material) && node.material.name === "LaptopPage")
      node.material = pageMaterial;
  });
  const quilts: T.Mesh[] = [];
  room.traverse((node) => {
    if (node instanceof T.Mesh && node.morphTargetDictionary?.Tucked !== undefined) quilts.push(node);
  });
  const hourHand = room.getObjectByName("ClockHour"),
    minuteHand = room.getObjectByName("ClockMinute");
  const pin = new T.Vector3();
  const legacy = room.getObjectByName("WindowOutside");
  if (legacy) legacy.visible = false;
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
    width = 1,
    height = 1;
  const limbs = new Map(
    personas.map(({ id }) => [
      id,
      ["LegL", "LegR", "ArmL", "ArmR"].map((name) => room.getObjectByName(id + name)),
    ]),
  );
  const aim = new T.Vector3(0, 0.86, 0),
    wantedAim = new T.Vector3(),
    wantedPosition = new T.Vector3();
  camera.position.set(6.5, 7.26, 9.0);
  let viewHeight = 7;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  function updateCamera(dt: number, snap = false, zoom?: Zoom) {
    const aspect = width / height;
    let destHeight: number;
    if (mode === "room") {
      wantedAim.set(0, 0.86, 0);
      wantedPosition.set(6.5, 7.26, 9.0);
      destHeight = Math.max(7.04, 9.95 / aspect);
    } else if (mode === "tv") {
      wantedAim.set(0.95, 1.3, -1.84);
      wantedPosition.set(0.95, 1.3, 0.35);
      destHeight = Math.max(1.52, 2.15 / aspect);
    } else if (mode === "window" || mode === "switch") {
      if (mode === "window") {
        destHeight = Math.max(1.62, 3.05 / aspect);
        wantedAim.set(-3.22, 1.68, -0.28);
        wantedPosition.set(1.9, 1.68, -0.28);
      } else {
        destHeight = Math.max(1.86, 2.3 / aspect);
        wantedAim.set(2.91, 1.52, -2.32);
        wantedPosition.set(2.91, 1.55, -0.9);
      }
    } else if (mode === "desk") {
      destHeight = Math.max(0.326, (width < 600 ? 0.56 : 0.62) / aspect);
      wantedAim.set(2.904, 0.98, -0.02);
      wantedPosition.set(1.98, 1.045, -0.02);
    } else if (mode === "notebook") {
      destHeight = Math.max(2.9, 3.9 / aspect);
      wantedAim.set(0.28, 0.58, -0.27);
      wantedPosition.set(1.88, 3.25, 2.83);
    } else {
      destHeight = Math.max(1.75, 2.95 / aspect);
      const shelfAim = 1.45 - (width < 480 ? 0.3 : 0.23) * destHeight;
      const shelfX = mode === "skills" ? -2.44 : mode === "trophy" ? -1.07 : -1.66;
      wantedAim.set(shelfX, shelfAim, -2.07);
      wantedPosition.set(shelfX, shelfAim, 0.25);
    }
    const f = snap || reduced.matches ? 1 : 1 - Math.exp(-5.8 * dt);
    aim.lerp(wantedAim, f);
    camera.position.lerp(wantedPosition, f);
    viewHeight += (destHeight - viewHeight) * f;
    camera.top = viewHeight / 2;
    camera.bottom = -viewHeight / 2;
    camera.right = (viewHeight * aspect) / 2;
    camera.left = -camera.right;
    if (zoom && mode === "room") {
      const halfW = camera.right,
        halfH = camera.top;
      const dx = (zoom.centerX * 2 - 1) * halfW,
        dy = (1 - zoom.centerY * 2) * halfH;
      camera.left = dx - halfW / zoom.scale;
      camera.right = dx + halfW / zoom.scale;
      camera.top = dy + halfH / zoom.scale;
      camera.bottom = dy - halfH / zoom.scale;
    }
    camera.lookAt(aim);
    camera.updateProjectionMatrix();
  }
  function dispose() {
    screen.geometry.dispose();
    screen.material.dispose();
    landscape.dispose();
    surfaceMaterial.dispose();
    pageTexture.dispose();
    pageMaterial.dispose();
    texture.dispose();
    shadow.geometry.dispose();
    shadow.material.dispose();
    sun.shadow.dispose();
    discardModel();
    renderer.dispose();
  }
  return {
    dispose,
    projectPoint(x, y, z) {
      pin.set(x, y, z).project(camera);
      return [(pin.x + 1) / 2, (1 - pin.y) / 2];
    },
    setClock(angles) {
      if (hourHand) hourHand.rotation.z = -angles.hour;
      if (minuteHand) minuteHand.rotation.z = -angles.minute;
    },
    setPage(index) {
      laptopPage = index;
      drawLaptop(index, laptopCanvas, compactPage);
      pageTexture.needsUpdate = true;
    },
    setSeason(value) {
      season = value;
      setFurnishings(value);
    },
    resize(w, h) {
      width = w;
      height = h;
      if (compactPage !== w < 600) {
        compactPage = w < 600;
        drawLaptop(laptopPage, laptopCanvas, compactPage);
        pageTexture.needsUpdate = true;
      }
      renderer.setSize(w, h, false);
      updateCamera(0, true);
    },
    draw(player, view, dt, reducedMotion, zoom) {
      mode = view;
      avatar = characters.get(player.persona)!;
      for (const [id, node] of characters) if (node) node.visible = id === player.persona && mode === "room";
      const stride = player.moving && !reducedMotion ? Math.sin(player.gait) * 0.43 : 0;
      const t = player.bed,
        k = t * t * (3 - 2 * t);
      avatar.rotation.order = "YXZ";
      avatar.rotation.set(-Math.PI * (79 / 180) * k, player.heading, 0, "YXZ");
      for (const q of quilts) {
        const weights = q.morphTargetInfluences,
          keys = q.morphTargetDictionary;
        if (weights && keys) {
          weights[keys.Tucked] = k;
          weights[keys.Lift] = Math.sin(Math.PI * t);
        }
      }
      avatar.position.set(
        player.x,
        player.bed > 0 ? player.bedY : player.seated ? 0.38 : 0.065 + Math.abs(stride) * 0.09,
        player.z,
      );
      limbs.get(player.persona)?.forEach((limb, i) => {
        if (limb)
          limb.rotation.x = player.seated ? (i < 2 ? -1.15 : -0.35) : i === 0 || i === 3 ? stride : -stride;
      });
      if (film.tick(season, dt, reducedMotion)) landscape.needsUpdate = true;
      updateCamera(dt, false, zoom);
      renderer.render(scene, camera);
    },
  };
}
