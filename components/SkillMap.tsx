"use client";
import { useState } from "react";

type Group = { label: string; skills: { id: string; name: string; level: number | null }[] };

export function SkillMap({ groups }: { groups: Group[] }) {
  const [active, setActive] = useState(0);
  const group = groups[active] ?? groups[0];
  return (
    <div className="mt-12 grid gap-8 md:grid-cols-[1fr_1.4fr]">
      <div className="flex flex-col items-start gap-2">
        {groups.map((g, i) => (
          <button key={g.label} className={`btn ${i === active ? "btn-accent" : ""}`} aria-pressed={i === active} onClick={() => setActive(i)}>
            {g.label} ({g.skills.length})
          </button>
        ))}
      </div>
      <ul key={group.label} className="rounded-3xl p-6 sm:p-8" style={{ background: "var(--panel)" }}>
        {group.skills.map((s, i) => (
          <li key={s.id} className="rise py-3" style={{ animationDelay: `${i * 90}ms` }}>
            <div className="flex justify-between font-semibold"><span>{s.name}</span>{s.level != null && <span>{s.level}%</span>}</div>
            {s.level != null && <div className="mt-1 h-1.5 rounded-full" style={{ background: "var(--bg)" }}><div className="grow-x h-full rounded-full" style={{ width: `${s.level}%`, background: "var(--accent)" }} /></div>}
          </li>
        ))}
      </ul>
    </div>
  );
}
