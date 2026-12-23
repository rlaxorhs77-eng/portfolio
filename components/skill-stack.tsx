"use client";

import { useState } from "react";
import { UiIcon } from "./ui-icon";
import { skillGroups as groups } from "@/content/skills";

export function SkillStack() {
  const [filter, setFilter] = useState("all");
  return <div className="skill-stack">
    <div className="skill-filters" role="group" aria-label="기술 분야 필터">
      {[{ id: "all", name: "전체" }, ...groups].map(group => <button type="button" key={group.id} aria-pressed={filter === group.id} onClick={() => setFilter(group.id)}>{group.name}</button>)}
    </div>
    <div className="skill-groups">
      {groups.filter(group => filter === "all" || filter === group.id).map(group => <div className="skill-group" key={group.id}>
        <div className="skill-group-heading"><h3>{group.name}</h3><p>{group.description}</p></div>
        <ul className="skill-items">{group.items.map(item => <li key={item.name}>
          <span className="skill-logo"><UiIcon name={item.icon} /></span>
          <span><strong>{item.name}</strong><small>{item.detail}</small></span>
        </li>)}</ul>
      </div>)}
    </div>
  </div>;
}
