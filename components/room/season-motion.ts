import * as T from "three";
import { seasons, type Season } from "./room-content";

import upholstery from "./sofa-palette.json";

const lighting = {
  Spring: { sun: 0xffebcf, ground: 0xd4bfa9, intensity: 2.15 },
  Summer: { sun: 0xfff4d5, ground: 0xb7c4ae, intensity: 2.45 },
  Autumn: { sun: 0xffdbb6, ground: 0xcbad95, intensity: 1.95 },
  Winter: { sun: 0xffecd8, ground: 0xb9c7cf, intensity: 1.75 },
};
export function seasonalFurnishings(room: T.Object3D, sun: T.DirectionalLight, ambient: T.HemisphereLight) {
  const groups = seasons.map(({ id }) => ({ id, node: room.getObjectByName(id) }));
  // These three materials belong to the sofa body, cushions and piping in the CAD export.
  const fabrics = new Map<T.MeshStandardMaterial, keyof typeof upholstery.Spring>();
  const slots = ["sage", "seat", "piping"] as const;
  room.getObjectByName("Room")?.traverse((node) => {
    if (!(node instanceof T.Mesh)) return;
    for (const material of Array.isArray(node.material) ? node.material : [node.material]) {
      const slot = slots.find((name) => name === material.name);
      if (slot && material instanceof T.MeshStandardMaterial) fabrics.set(material, slot);
    }
  });
  return (season: Season) => {
    for (const [material, slot] of fabrics) material.color.set(upholstery[season][slot]);
    const light = lighting[season];
    for (const { id, node } of groups) if (node) node.visible = id === season;
    sun.color.setHex(light.sun);
    sun.intensity = light.intensity;
    ambient.groundColor.setHex(light.ground);
  };
}
