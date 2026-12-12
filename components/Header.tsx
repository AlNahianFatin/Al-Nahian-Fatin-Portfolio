"use client";
import { useEffect, useState } from "react";
import { startSound, stopSound, tick } from "../lib/sound";
import { Menu, Volume2, VolumeX, X } from "lucide-react";

const themes = [["cream", "Cream", "#047857"], ["cocoa", "Cocoa", "#24160e"], ["berry", "Berry", "#a3265a"], ["ocean", "Ocean", "#1d4ed8"]];

export function Header({ name, links, audioUrl }: { name: string; links: string[][]; audioUrl?: string }) {
  const [open, setOpen] = useState(false);
  const [sound, setSound] = useState(false);
  const [theme, setTheme] = useState("cream");

  useEffect(() => {
    setTheme(document.documentElement.dataset.theme || "cream");
    return stopSound;
  }, []);

  function pick(id: string) {
    setTheme(id);
    document.documentElement.dataset.theme = id;
    try { localStorage.setItem("theme", id); } catch { }
  }

  // Off until the visitor asks for it (browsers block autoplay anyway).
  async function toggleSound() {
    if (sound) stopSound();
    else await startSound(audioUrl);
    setSound(!sound);
  }

  const [first, ...rest] = name.toLowerCase().split(" ");
  return (
    <header className="fixed inset-x-0 top-0 z-50" style={{ background: "var(--bg)" }} onKeyDown={(e) => e.key === "Escape" && setOpen(false)}>
      <div className="wrap flex h-16 items-center justify-between">
        <a href="#home" className="display text-xl">{first}<span style={{ color: "var(--accent)" }}>/</span>{rest.at(-1)}</a>
        <div className="flex gap-2">
          <button className="btn px-3! py-1.5! text-sm" onClick={toggleSound} aria-pressed={sound}>
            {sound ? <Volume2 size={16} /> : <VolumeX size={16} />} Sound {sound ? "on" : "off"}
          </button>
          <button className="btn px-3! py-1.5! text-sm" onClick={() => setOpen(!open)} aria-expanded={open}>
            {open ? <X size={16} /> : <Menu size={16} />} Menu
          </button>
        </div>
      </div>
      {open && (
        <nav className="h-[calc(100dvh-4rem)] overflow-y-auto" style={{ background: "var(--bg)" }}>
          <div className="wrap flex flex-col gap-10 py-8">
            <div className="flex flex-col">
              {links.map(([label, id], i) => <a style={{ animationDelay: `${i * 70}ms` }} onPointerEnter={() => tick()} key={id} href={`#${id}`} onClick={() => setOpen(false)} className="rise display py-1 text-4xl sm:text-6xl hover:text-(--accent)">{label}</a>)}
            </div>
            <div>
              <p className="mb-3 font-semibold">Colour theme</p>
              <div className="flex flex-wrap gap-2">
                {themes.map(([id, label, dot]) => (
                  <button key={id} className={`btn text-sm ${theme === id ? "btn-accent" : ""}`} aria-pressed={theme === id} onClick={() => pick(id)}>
                    <span className="h-3 w-3 rounded-full border border-white" style={{ background: dot }} />{label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
