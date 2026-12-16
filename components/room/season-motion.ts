import * as T from "three";
import { seasons, type Season } from "./room-content";

const weather = {
  Spring: { period: 29, sky: 0xcde6e3, sun: 0xffebcf, ground: 0xd4bfa9, intensity: 2.15 },
  Summer: { period: 37, sky: 0x97cddb, sun: 0xfff4d5, ground: 0xb7c4ae, intensity: 2.45 },
  Autumn: { period: 31, sky: 0xebc3a1, sun: 0xffdbb6, ground: 0xcbad95, intensity: 1.95 },
  Winter: { period: 41, sky: 0xc1d4df, sun: 0xffecd8, ground: 0xb9c7cf, intensity: 1.75 },
} as const;
const tau = 2 * Math.PI;
export function seasonMotion(room: T.Object3D, sun: T.DirectionalLight, ambient: T.HemisphereLight) {
  const objects: T.Object3D[] = [];
  room.traverse((n) => objects.push(n));
  const root = (name: string) => room.getObjectByName(name);
  const skyMaterials = new Set<T.MeshStandardMaterial>();
  for (const o of objects) {
    if (!(o instanceof T.Mesh)) continue;
    for (const m of Array.isArray(o.material) ? o.material : [o.material]) {
      if (m.name === "springSky" && m instanceof T.MeshStandardMaterial) skyMaterials.add(m);
    }
  }
  const perSeason = Object.fromEntries(
    seasons.map(({ id }) => [
      id,
      {
        root: root(id),
        boughs: objects.filter((o) => new RegExp("^" + id + "Bough[0-9]+$").test(o.name)),
        drifting: objects
          .filter((o) => new RegExp("^" + id + "Drift[0-9]+$").test(o.name))
          .map((o) => ({ node: o, origin: o.position.clone() })),
      },
    ]),
  ) as Record<
    Season,
    { root?: T.Object3D; boughs: T.Object3D[]; drifting: { node: T.Object3D; origin: T.Vector3 }[] }
  >;
  const sparrow = root("Sparrow"),
    magpie = root("Magpie");
  const birdOrigins = [sparrow?.position.clone(), magpie?.position.clone()];
  const birds = [sparrow, magpie].map((b) => ({
    head: root(b?.name + "Head"),
    left: root(b?.name + "WingL"),
    right: root(b?.name + "WingR"),
  }));
  let active: Season = "Spring",
    clock = 0;
  function set(value: Season) {
    active = value;
    clock = 0;
    const light = weather[value];
    for (const { id } of seasons) {
      const group = perSeason[id].root;
      if (group) group.visible = id === value;
    }
    if (sparrow) sparrow.visible = value === "Spring";
    if (magpie) magpie.visible = value === "Winter";
    skyMaterials.forEach((m) => m.color.setHex(light.sky));
    sun.color.setHex(light.sun);
    sun.intensity = light.intensity;
    ambient.groundColor.setHex(light.ground);
    tick(0, false);
  }
  function tick(dt: number, reduced: boolean) {
    const { period } = weather[active];
    clock = (clock + dt) % period;
    const t = reduced ? 0.18 : clock / period,
      phase = t * tau;
    const props = perSeason[active];
    props.boughs.forEach((b, i) => {
      b.rotation.x = Math.sin(phase * 2 + i * 0.63) * 0.04 + Math.sin(phase * 3 + i * 0.92) * 0.017;
    });
    props.drifting.forEach(({ node, origin }, i) => {
      const falling = (t + i * (active === "Spring" ? 0.127 : 0.191)) % 1;
      const span = active === "Spring" ? 0.59 : active === "Autumn" ? 0.115 : 0.16;
      node.visible = !reduced && falling < span && (active !== "Summer" || (t > 0.42 && t < 0.7));
      if (!node.visible) return;
      const f = falling / span;
      node.position.copy(origin);
      node.position.y -= f * (active === "Summer" ? 0.85 : 1.04);
      node.position.z += Math.sin(f * 5.4 + i) * 0.1 + f * (active === "Spring" ? 0.19 : 0.065);
      node.rotation.x = active === "Summer" ? 0 : f * 4 + i;
      node.rotation.y = active === "Summer" ? 0 : Math.sin(f * 5 + i);
      node.scale.setScalar(Math.min(1, f * 12, (1 - f) * 12));
    });
    const isWinter = active === "Winter";
    const bird = isWinter ? magpie : active === "Spring" ? sparrow : null;
    if (!bird) return;
    const i = isWinter ? 1 : 0,
      origin = birdOrigins[i];
    if (!origin) return;
    bird.position.copy(origin);
    bird.visible = true;
    let flap = 0;
    if (isWinter) {
      // Perch, glance twice, depart beyond the frame and return from the same side.
      if (t >= 0.48 && t < 0.62) {
        const f = (t - 0.48) / 0.14;
        bird.position.z -= 2.5 * f * f;
        bird.position.y += 0.63 * f;
        flap = Math.sin(f * tau * 5) * 0.83;
        bird.rotation.y = 0.9 * f;
      } else if (t >= 0.62 && t < 0.79) {
        bird.visible = false;
      } else if (t >= 0.79 && t < 0.98) {
        const f = (t - 0.79) / 0.19;
        bird.position.z -= 2.5 * (1 - f);
        bird.position.y += 0.63 * (1 - f);
        flap = Math.sin(f * tau * 6) * 0.8 * (1 - 0.5 * f);
        bird.rotation.y = -0.75 * (1 - f);
      } else bird.rotation.y = 0;
    } else {
      bird.position.y += 0.04 * Math.max(0, Math.sin(phase * 3)) ** 8;
      bird.rotation.y = 0.16 * Math.sin(phase);
    }
    if (birds[i].head) birds[i].head!.rotation.y = 0.49 * Math.sin(3 * phase) + 0.16 * Math.sin(5 * phase);
    if (birds[i].left) birds[i].left!.rotation.z = flap;
    if (birds[i].right) birds[i].right!.rotation.z = -flap;
  }
  set(active);
  return { set, tick };
}
