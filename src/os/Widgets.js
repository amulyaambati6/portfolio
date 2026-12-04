import { useEffect, useRef, useState } from "react";
import PixelIcon from "./PixelIcon";
import { profile } from "../data/profile";

const reduceMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function BootScreen({ onDone }) {
  const [p, setP] = useState(0);
  useEffect(() => {
    const start = performance.now();
    let raf;
    const tick = (t) => {
      const v = Math.min(1, (t - start) / 1700);
      setP(v);
      if (v < 1) raf = requestAnimationFrame(tick);
      else setTimeout(onDone, 250);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [onDone]);
  const blocks = 12;
  return (
    <div className="boot" onClick={onDone} role="status" aria-live="polite">
      <div className="boot__win">
        <div className="boot__bar">
          <span>AmulyaOS</span>
          <span aria-hidden="true">□ ×</span>
        </div>
        <div className="boot__body">
          <PixelIcon name="heart" size={56} className="boot__heart" />
          <p className="boot__text">LOADING{".".repeat(1 + Math.floor(p * 6) % 3)}</p>
          <div className="boot__progress" aria-hidden="true">
            {Array.from({ length: blocks }, (_, i) => (
              <span key={i} className={i < Math.round(p * blocks) ? "on" : ""} />
            ))}
          </div>
          <p className="boot__skip">click anywhere to skip</p>
        </div>
      </div>
    </div>
  );
}

export function Clock() {
  const fmt = () =>
    new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Europe/Paris" }).format(
      new Date()
    );
  const [t, setT] = useState(fmt);
  useEffect(() => {
    const id = setInterval(() => setT(fmt()), 15000);
    return () => clearInterval(id);
  }, []);
  return (
    <span className="clock" title="Time in Nice, France">
      {t} <small>Nice</small>
    </span>
  );
}

// Small draggable desktop widget with a gentle float animation.
export function Widget({ className = "", x, y, children, label }) {
  const [pos, setPos] = useState({ x, y });
  const drag = useRef(null);
  const down = (e) => {
    if (e.target.closest("button")) return;
    drag.current = { dx: e.clientX - pos.x, dy: e.clientY - pos.y };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const move = (e) => {
    if (!drag.current) return;
    setPos({
      x: Math.min(Math.max(e.clientX - drag.current.dx, 0), window.innerWidth - 80),
      y: Math.min(Math.max(e.clientY - drag.current.dy, 0), window.innerHeight - 120),
    });
  };
  const up = () => (drag.current = null);
  return (
    <div
      className={`widget ${className}`}
      style={{ left: pos.x, top: pos.y }}
      onPointerDown={down}
      onPointerMove={move}
      onPointerUp={up}
      onPointerCancel={up}
      aria-label={label}
      role="group"
    >
      <div className="widget__float">{children}</div>
    </div>
  );
}

export function MoodPlayer() {
  const [playing, setPlaying] = useState(!reduceMotion());
  return (
    <div className="mini-win mood">
      <div className="mini-win__bar">
        mood.mp3 <span aria-hidden="true">_ □ ×</span>
      </div>
      <div className="mood__body">
        <div className={`eq${playing ? " is-on" : ""}`} aria-hidden="true">
          {Array.from({ length: 9 }, (_, i) => (
            <span key={i} style={{ animationDelay: `${i * 0.09}s` }} />
          ))}
        </div>
        <p className="mood__track">now playing: building cool things ♪</p>
        <div className="mood__ctrl">
          <button type="button" aria-label="Previous (just for fun)">|◁</button>
          <button type="button" onClick={() => setPlaying((v) => !v)} aria-label={playing ? "Pause animation" : "Play animation"}>
            {playing ? "❚❚" : "▷"}
          </button>
          <button type="button" aria-label="Next (just for fun)">▷|</button>
        </div>
      </div>
    </div>
  );
}

export function LoadingWidget() {
  return (
    <div className="mini-win">
      <div className="mini-win__bar">
        internship.exe <span aria-hidden="true">×</span>
      </div>
      <div className="loadw">
        <p>LOADING NEXT CHAPTER...</p>
        <div className="loadw__bar" aria-hidden="true">
          <span />
        </div>
        <p className="loadw__sub">Mar → Aug 2027 · France</p>
      </div>
    </div>
  );
}

export function HeyBubble() {
  return (
    <div className="hey">
      <PixelIcon name="heart" size={22} /> hey there!
    </div>
  );
}

export function StickyNote() {
  return (
    <div className="sticky">
      <p className="sticky__title">currently ✦</p>
      <p>building an AI funding-call screening platform for ENSOSP</p>
    </div>
  );
}

export function Toast({ onOpen, onClose }) {
  return (
    <div className="toast" role="status">
      <div className="mini-win__bar">
        <span>
          <PixelIcon name="bell" size={14} /> 1 new message
        </span>
        <button type="button" onClick={onClose} aria-label="Dismiss message">
          ×
        </button>
      </div>
      <div className="toast__body">
        <p>
          <strong>{profile.firstName}</strong> is open to a 6-month internship, Mar–Aug 2027 ✦
        </p>
        <button type="button" className="pbtn pbtn--small pbtn--pink" onClick={onOpen}>
          Say hi
        </button>
      </div>
    </div>
  );
}

export function Sky() {
  const stars = [
    [6, 12], [18, 70], [32, 30], [48, 82], [62, 18], [74, 60], [88, 36], [94, 78], [40, 55], [80, 8],
  ];
  return (
    <div className="sky" aria-hidden="true">
      {stars.map(([x, y], i) => (
        <span key={i} className="sky__star" style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${i * 0.37}s` }}>
          <PixelIcon name={i % 3 === 0 ? "sparkle" : "star"} size={i % 2 ? 18 : 24} />
        </span>
      ))}
      <span className="sky__cloud sky__cloud--1" />
      <span className="sky__cloud sky__cloud--2" />
      <span className="sky__cloud sky__cloud--3" />
      <span className="sky__moon" />
    </div>
  );
}

export function SparkleTrail() {
  useEffect(() => {
    if (reduceMotion() || (window.matchMedia && window.matchMedia("(pointer: coarse)").matches)) return undefined;
    const colors = ["#f4a6c6", "#b9b4f5", "#bff3c8", "#ffd76a"];
    let last = 0;
    const onMove = (e) => {
      const now = performance.now();
      if (now - last < 45) return;
      last = now;
      const s = document.createElement("span");
      s.className = "trail";
      s.style.left = `${e.clientX + (Math.random() * 10 - 5)}px`;
      s.style.top = `${e.clientY + (Math.random() * 10 - 5)}px`;
      s.style.setProperty("--c", colors[Math.floor(Math.random() * colors.length)]);
      document.body.appendChild(s);
      setTimeout(() => s.remove(), 750);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);
  return null;
}
