import type * as T from "three";
import { seasons, type Season } from "./room-content";

const lighting = {
  Spring: { sun: 0xffebcf, ground: 0xd4bfa9, intensity: 2.15 },
  Summer: { sun: 0xfff4d5, ground: 0xb7c4ae, intensity: 2.45 },
  Autumn: { sun: 0xffdbb6, ground: 0xcbad95, intensity: 1.95 },
  Winter: { sun: 0xffecd8, ground: 0xb9c7cf, intensity: 1.75 },
};
export function seasonalFurnishings(room: T.Object3D, sun: T.DirectionalLight, ambient: T.HemisphereLight) {
  const groups = seasons.map(({ id }) => ({ id, node: room.getObjectByName(id) }));
  return (season: Season) => {
    const light = lighting[season];
    for (const { id, node } of groups) if (node) node.visible = id === season;
    sun.color.setHex(light.sun);
    sun.intensity = light.intensity;
    ambient.groundColor.setHex(light.ground);
  };
}
