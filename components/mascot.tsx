const layers = [
  ["arm", "/img/mascot/left-arm.webp"],
  ["point", "/img/mascot/right-arm.webp"],
  ["body", "/img/mascot/torso.webp"],
  ["helmet", "/img/mascot/head.webp"],
  ["eyes", "/img/mascot/eyes-default.webp"],
  ["smile", "/img/mascot/mouth-smile.webp"],
] as const;

// All layers use the same 1024 px registration as the team's SiteAssistantMascot.
export function Mascot() {
  return (
    <span className="vg-mascot" aria-hidden="true">
      {layers.map(([part, src]) => (
        <img
          key={part}
          className={`vg-${part}`}
          src={src}
          width="1024"
          height="1024"
          alt=""
          draggable={false}
        />
      ))}
    </span>
  );
}
