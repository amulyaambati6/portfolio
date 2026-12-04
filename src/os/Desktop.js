import { useCallback, useEffect, useRef, useState } from "react";
import PixelIcon from "./PixelIcon";
import Window from "./Window";
import {
  BootScreen,
  Clock,
  HeyBubble,
  LoadingWidget,
  MoodPlayer,
  Sky,
  SparkleTrail,
  StickyNote,
  Toast,
  Widget,
} from "./Widgets";
import {
  AboutApp,
  ContactApp,
  CvApp,
  DataApp,
  EducationApp,
  ExperienceApp,
  PasswordApp,
  ProjectApp,
  ProjectsApp,
  SkillsApp,
  Welcome,
} from "./AppContent";
import { profile, projects } from "../data/profile";
import { HOME_TITLE } from "../pages/Home";
import "./os.css";

const APPS = {
  projects: { title: "Projects", icon: "folder", w: 900, h: 760, C: ProjectsApp },
  about: { title: "about_me.png", icon: "heart", w: 880, h: 720, C: AboutApp },
  experience: { title: "Experience", icon: "briefcase", w: 780, h: 720, C: ExperienceApp },
  education: { title: "Education", icon: "cap", w: 780, h: 680, C: EducationApp },
  skills: { title: "skills.exe", icon: "code", w: 820, h: 660, C: SkillsApp },
  cv: { title: "CV.pdf", icon: "doc", w: 720, h: 440, C: CvApp },
  contact: { title: "contact.mail", icon: "mail", w: 740, h: 580, C: ContactApp },
  data: { title: "data_viz.exe", icon: "chart", w: 1000, h: 760, C: DataApp },
  password: { title: "password_check.exe", icon: "lock", w: 720, h: 700, C: PasswordApp },
  welcome: { title: "welcome.txt", icon: "sparkle", w: 860, h: 900, C: Welcome },
};
const DESKTOP_ICONS = ["projects", "about", "experience", "education", "skills", "cv", "contact", "data", "password", "welcome"];

const isTest = process.env.NODE_ENV === "test";
const reduced = () =>
  typeof window !== "undefined" && window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function useMobile() {
  const q = "(max-width: 760px)";
  const get = () => typeof window !== "undefined" && !!window.matchMedia && window.matchMedia(q).matches;
  const [m, setM] = useState(get);
  useEffect(() => {
    if (!window.matchMedia) return undefined;
    const mq = window.matchMedia(q);
    const on = () => setM(mq.matches);
    mq.addEventListener ? mq.addEventListener("change", on) : mq.addListener(on);
    return () => (mq.removeEventListener ? mq.removeEventListener("change", on) : mq.removeListener(on));
  }, []);
  return m;
}

function shouldBoot() {
  if (isTest || reduced()) return false;
  try {
    if (sessionStorage.getItem("amulyaos-booted")) return false;
    sessionStorage.setItem("amulyaos-booted", "1");
  } catch (e) {
    /* storage unavailable: just show it */
  }
  return true;
}

const projectId = (slug) => `project:${slug}`;
const basePath = () => `${window.location.pathname}${window.location.search}`;

function Desktop() {
  const mobile = useMobile();
  const [booting, setBooting] = useState(shouldBoot);
  const [wins, setWins] = useState([]);
  const [startOpen, setStartOpen] = useState(false);
  const [toast, setToast] = useState(false);
  const zTop = useRef(10);

  const spec = (id) => {
    if (id.startsWith("project:")) {
      const p = projects.find((x) => x.slug === id.slice(8));
      return p && { title: `${p.short}.case`, icon: p.visual ? "sparkle" : "window", w: 1060, h: 820 };
    }
    return APPS[id];
  };

  const open = useCallback((id) => {
    const s = spec(id);
    if (!s) return;
    setStartOpen(false);
    zTop.current += 1;
    const z = zTop.current;
    setWins((prev) => {
      const found = prev.find((w) => w.id === id);
      if (found) return prev.map((w) => (w.id === id ? { ...w, z, minimized: false, closing: false } : w));
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const w = Math.min(s.w, vw - 48);
      const h = Math.min(s.h, vh - 100);
      const n = prev.length % 6;
      // Centre the window, but keep the desktop icons (left ~290px) visible when there is room.
      const maxX = vw - w - 16;
      const x = Math.max(16, Math.min(290, maxX), Math.min((vw - w) / 2 + (n - 2) * 30, maxX));
      const y = Math.max(12, Math.min(20 + n * 26, vh - h - 74));
      return [...prev, { id, title: s.title, icon: s.icon, x, y, w, h, z, minimized: false, maximized: false }];
    });
    if (id.startsWith("project:")) {
      window.history.replaceState(null, "", `${basePath()}#/projects/${id.slice(8)}`);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const openProject = useCallback((slug) => open(projectId(slug)), [open]);

  const close = useCallback((id) => {
    setWins((prev) => prev.map((w) => (w.id === id ? { ...w, closing: true } : w)));
    setTimeout(() => setWins((prev) => prev.filter((w) => w.id !== id)), isTest || reduced() ? 0 : 180);
    if (id.startsWith("project:") && window.location.hash === `#/projects/${id.slice(8)}`) {
      window.history.replaceState(null, "", basePath());
    }
  }, []);

  const update = (id, patch) => setWins((prev) => prev.map((w) => (w.id === id ? { ...w, ...patch } : w)));
  const focus = (id) => {
    const top = wins.reduce((a, w) => (w.z > a ? w.z : a), 0);
    const me = wins.find((w) => w.id === id);
    if (me && me.z === top) return;
    zTop.current += 1;
    update(id, { z: zTop.current });
  };

  // First load: open what the link asks for, otherwise the welcome window.
  useEffect(() => {
    document.title = HOME_TITLE;
    const h = window.location.hash;
    const m = h.match(/^#\/projects\/([\w-]+)/);
    if (m && projects.some((p) => p.slug === m[1])) {
      open("welcome");
      openProject(m[1]);
    } else if (APPS[h.slice(1)]) open(h.slice(1));
    else open("welcome");
    const onHash = () => {
      const mm = window.location.hash.match(/^#\/projects\/([\w-]+)/);
      if (mm) openProject(mm[1]);
      else if (APPS[window.location.hash.slice(1)]) open(window.location.hash.slice(1));
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, [open, openProject]);

  useEffect(() => {
    if (booting || isTest) return undefined;
    const t = setTimeout(() => setToast(true), 3500);
    return () => clearTimeout(t);
  }, [booting]);

  const visible = wins.filter((w) => !w.minimized && !w.closing);
  const topZ = visible.reduce((a, w) => Math.max(a, w.z), 0);
  const focusedId = visible.find((w) => w.z === topZ)?.id;

  useEffect(() => {
    const onKey = (e) => {
      if (e.key !== "Escape" || e.defaultPrevented) return;
      if (document.querySelector(".lightbox")) return;
      if (startOpen) return setStartOpen(false);
      if (focusedId) close(focusedId);
      return undefined;
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [focusedId, startOpen, close]);

  const taskClick = (w) => {
    if (w.id === focusedId && !w.minimized) update(w.id, { minimized: true });
    else open(w.id);
  };

  const render = (w) => {
    if (w.id.startsWith("project:")) return <ProjectApp slug={w.id.slice(8)} openProject={openProject} />;
    const C = APPS[w.id].C;
    return <C open={open} openProject={openProject} />;
  };

  return (
    <div className={`os${mobile ? " os--mobile" : ""}`}>
      {booting && <BootScreen onDone={() => setBooting(false)} />}
      <Sky />
      <SparkleTrail />

      <h1 className="sr-only">
        {profile.name}: portfolio desktop. Use the icons to open projects, about me, CV and contact.
      </h1>

      <div className="desk">
        <nav className="icons" aria-label="Desktop">
          {DESKTOP_ICONS.map((id) => (
            <button key={id} type="button" className="icon" onClick={() => open(id)} aria-label={APPS[id].title}>
              <PixelIcon name={APPS[id].icon} size={mobile ? 48 : 58} />
              <span>{APPS[id].title.replace(/([_.])/g, "$1\u200B")}</span>
            </button>
          ))}
        </nav>
        {mobile && (
          <div className="mwidgets">
            <LoadingWidget />
            <StickyNote />
            <MoodPlayer />
          </div>
        )}
      </div>

      {!mobile && (
        <div className="widgets">
          <Widget x={window.innerWidth - 270} y={28} label="Greeting">
            <HeyBubble />
          </Widget>
          <Widget x={window.innerWidth - 310} y={96} label="Music player (decorative)">
            <MoodPlayer />
          </Widget>
          <Widget x={window.innerWidth - 300} y={300} label="Internship status">
            <LoadingWidget />
          </Widget>
          <Widget x={window.innerWidth - 250} y={470} label="Current project">
            <StickyNote />
          </Widget>
        </div>
      )}

      {wins.map((w) => (
        <Window
          key={w.id}
          win={{ ...w, focused: w.id === focusedId }}
          mobile={mobile}
          onFocus={() => focus(w.id)}
          onClose={() => close(w.id)}
          onMinimize={() => update(w.id, { minimized: true })}
          onToggleMax={() => update(w.id, { maximized: !w.maximized })}
          onMove={(x, y) => update(w.id, { x, y })}
        >
          {render(w)}
        </Window>
      ))}

      {toast && (
        <Toast
          onOpen={() => {
            setToast(false);
            open("contact");
          }}
          onClose={() => setToast(false)}
        />
      )}

      {startOpen && (
        <div className="start" role="menu" aria-label="Start menu">
          <p className="start__head">
            <PixelIcon name="heart" size={18} /> {profile.name}
          </p>
          {DESKTOP_ICONS.map((id) => (
            <button key={id} type="button" role="menuitem" onClick={() => open(id)}>
              <PixelIcon name={APPS[id].icon} size={18} /> {APPS[id].title}
            </button>
          ))}
          <a role="menuitem" href="?view=classic">
            <PixelIcon name="window" size={18} /> Classic view (one page)
          </a>
        </div>
      )}

      <footer className="taskbar">
        <button
          type="button"
          className={`start-btn${startOpen ? " is-on" : ""}`}
          aria-expanded={startOpen}
          onClick={() => setStartOpen((v) => !v)}
        >
          <PixelIcon name="heart" size={18} /> Start
        </button>
        <div className="taskbar__wins">
          {wins
            .filter((w) => !w.closing)
            .map((w) => (
              <button
                key={w.id}
                type="button"
                className={`task${w.id === focusedId ? " is-on" : ""}`}
                onClick={() => taskClick(w)}
                aria-label={`${w.title}${w.minimized ? " (minimised)" : ""}`}
              >
                <PixelIcon name={w.icon} size={16} />
                <span>{w.title}</span>
              </button>
            ))}
        </div>
        <button type="button" className="taskbar__status" onClick={() => open("contact")}>
          <span className="dot" aria-hidden="true" /> open to internships
        </button>
        <Clock />
      </footer>
    </div>
  );
}

export default Desktop;
