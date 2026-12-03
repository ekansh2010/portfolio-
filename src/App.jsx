import { Suspense, lazy, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, MotionConfig, motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import Lenis from "lenis";
import { ARSENAL, PROFILE, PROJECTS, RANK_COLOR, SECTIONS, SURFACE_COLOR, projectsUsing } from "./data.js";
import { EASE } from "./motion.js";
import { Scramble } from "./components/ui.jsx";
import { Awakening, DepthRail, Reticle, Warp } from "./components/Chrome.jsx";
import Palette from "./components/Palette.jsx";
import Hero from "./sections/Hero.jsx";
import Status from "./sections/Status.jsx";
import Arsenal from "./sections/Arsenal.jsx";
import Gates from "./sections/Gates.jsx";
import Quests from "./sections/Quests.jsx";
import Inventory from "./sections/Inventory.jsx";
import FinalGate from "./sections/FinalGate.jsx";
import Dossier from "./sections/Dossier.jsx";

// Three.js loads after first paint; the CSS backdrop covers the gap.
const Abyss = lazy(() => import("./components/Abyss.jsx"));

// A case study has its own URL (#/project/<slug>) so it can be shared and Back closes it.
const slugFromHash = () => {
  const m = window.location.hash.match(/^#\/project\/([\w-]+)/);
  return m && PROJECTS.some(p => p.slug === m[1]) ? m[1] : null;
};
if (typeof window !== "undefined" && "scrollRestoration" in history) history.scrollRestoration = "manual";

const SURFACE = { n: "B0", title: "Surface", label: "Top", color: SURFACE_COLOR };

export default function App() {
  const reduce = useReducedMotion();
  const lenis = useRef(null);
  const [ready, setReady] = useState(false);
  const [warp, setWarp] = useState({ phase: "idle", to: null });
  const [slug, setSlug] = useState(slugFromHash);
  const [origin, setOrigin] = useState(null);
  const [active, setActive] = useState(-1);
  const [menuOpen, setMenuOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [skill, setSkill] = useState(null);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  const floor = active >= 0 ? SECTIONS[active] : SURFACE;
  useEffect(() => { document.documentElement.style.setProperty("--floor", floor.color); }, [floor.color]);

  // Weighted wheel scrolling. Everything else reads native scroll, so it stays in sync.
  useEffect(() => {
    window.scrollTo(0, 0);
    if (reduce) return;
    const l = new Lenis({ lerp: 0.085, wheelMultiplier: 0.95 });
    lenis.current = l;
    let raf = requestAnimationFrame(function loop(t) { l.raf(t); raf = requestAnimationFrame(loop); });
    return () => { cancelAnimationFrame(raf); l.destroy(); lenis.current = null; };
  }, [reduce]);

  const overlay = !ready || !!slug || paletteOpen || menuOpen;
  useEffect(() => {
    if (overlay) { lenis.current?.stop(); document.documentElement.style.overflow = "hidden"; }
    else { lenis.current?.start(); document.documentElement.style.overflow = ""; }
  }, [overlay]);

  const jump = useCallback((target, immediate) => {
    const offset = typeof target === "string" ? 0 : 0;
    if (lenis.current) lenis.current.scrollTo(target, { offset, duration: 1.4, immediate, force: true });
    else if (typeof target === "string") document.querySelector(target)?.scrollIntoView({ behavior: immediate ? "auto" : "smooth" });
    else window.scrollTo({ top: target, behavior: immediate ? "auto" : "smooth" });
  }, []);

  const scrollTo = useCallback(target => jump(target, false), [jump]);

  // Floor jumps: the gate irises shut, the page moves, the gate opens on the new floor.
  // `to` is a floor index, -1 for the surface, or a CSS selector.
  const goTo = useCallback(to => {
    setMenuOpen(false);
    const i = typeof to === "number" ? to : SECTIONS.findIndex(s => `#${s.id}` === to);
    const dest = i >= 0 ? SECTIONS[i] : SURFACE;
    const target = i >= 0 ? `#${dest.id}` : 0;
    if (reduce) { jump(target, true); return; }
    setWarp({ phase: "cover", to: dest });
    setTimeout(() => {
      jump(target, true);
      setWarp({ phase: "reveal", to: dest });
      setTimeout(() => setWarp({ phase: "idle", to: null }), 820);
    }, 760);
  }, [jump, reduce]);

  // Which floor is on screen.
  useEffect(() => {
    const els = SECTIONS.map(s => document.getElementById(s.id)).filter(Boolean);
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) setActive(SECTIONS.findIndex(s => s.id === e.target.id)); });
    }, { rootMargin: "-45% 0px -50% 0px" });
    els.forEach(el => io.observe(el));
    const onTop = () => { if (window.scrollY < window.innerHeight * 0.6) setActive(-1); };
    window.addEventListener("scroll", onTop, { passive: true });
    return () => { io.disconnect(); window.removeEventListener("scroll", onTop); };
  }, []);

  // Case study open/close, synced with the URL. `at` is where the click happened, for the iris.
  const openProject = useCallback((s, at) => {
    setOrigin(at || null);
    setSlug(s);
    window.history.pushState(null, "", `#/project/${s}`);
  }, []);
  const closeProject = useCallback(() => { setSlug(null); window.history.pushState(null, "", window.location.pathname); }, []);
  useEffect(() => {
    const onPop = () => setSlug(slugFromHash());
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  // Keyboard: Ctrl/⌘+K or "/" toggles the console; Esc closes the top layer.
  useEffect(() => {
    const onKey = e => {
      const typing = /INPUT|TEXTAREA/.test(document.activeElement?.tagName || "");
      if ((e.key.toLowerCase() === "k" && (e.ctrlKey || e.metaKey)) || (e.key === "/" && !typing)) {
        e.preventDefault();
        if (ready) setPaletteOpen(o => !o);
        return;
      }
      if (e.key !== "Escape") return;
      if (paletteOpen) setPaletteOpen(false);
      else if (menuOpen) setMenuOpen(false);
      else if (slug) closeProject();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [slug, menuOpen, paletteOpen, ready, closeProject]);

  const copyEmail = useCallback(() => navigator.clipboard?.writeText(PROFILE.email).catch(() => {}), []);
  const openUrl = url => window.open(url, "_blank", "noopener");

  const actions = useMemo(() => {
    const a = [];
    a.push({ id: "surface", group: "Floors", label: "Back to the surface", hint: "Top", keys: "home top hero", run: () => goTo(-1), color: SURFACE_COLOR });
    SECTIONS.forEach((s, i) => a.push({ id: `f-${s.id}`, group: "Floors", label: `${s.n} · ${s.title}`, hint: s.label, keys: s.label, run: () => goTo(i), color: s.color }));
    PROJECTS.forEach(p => {
      a.push({ id: `p-${p.slug}`, group: "Gates", label: `Enter ${p.title}`, hint: `Rank ${p.rank} · case study`, keys: `${p.kind} ${p.stack.join(" ")} project`, run: () => openProject(p.slug), color: RANK_COLOR[p.rank] });
      if (p.live) a.push({ id: `l-${p.slug}`, group: "Gates", label: `Open ${p.title} live`, hint: p.live.replace("https://", ""), keys: "live app demo visit", run: () => openUrl(p.live), color: RANK_COLOR[p.rank] });
    });
    ARSENAL.flatMap(g => g.items).forEach(t => {
      const n = projectsUsing(t).length;
      a.push({ id: `s-${t}`, group: "Skills", label: t, hint: n ? `${n} project${n > 1 ? "s" : ""}` : "skill", keys: "skill tool stack", run: () => { setSkill(t); goTo(1); } });
    });
    a.push({ id: "copy", group: "Contact", label: "Copy email address", hint: PROFILE.email, keys: "mail contact", run: copyEmail });
    a.push({ id: "mail", group: "Contact", label: "Write an email", hint: "Opens your mail app", keys: "mail contact hire", run: () => { window.location.href = `mailto:${PROFILE.email}`; } });
    a.push({ id: "gh", group: "Contact", label: "GitHub", hint: "github.com/ekansh2010", keys: "code repos source", run: () => openUrl(PROFILE.github) });
    a.push({ id: "li", group: "Contact", label: "LinkedIn", hint: "Profile", keys: "social network", run: () => openUrl(PROFILE.linkedin) });
    a.push({ id: "cv", group: "Contact", label: "Download résumé", hint: "PDF", keys: "resume cv pdf", run: () => { const l = document.createElement("a"); l.href = PROFILE.resume; l.download = ""; l.click(); } });
    a.push({ id: "tel", group: "Contact", label: "Call", hint: PROFILE.phone, keys: "phone", run: () => { window.location.href = PROFILE.phoneHref; } });
    return a;
  }, [goTo, openProject, copyEmail]);

  const project = slug && PROJECTS.find(p => p.slug === slug);
  const nav = { scrollTo, goTo, openProject, ready, openPalette: () => setPaletteOpen(true) };

  return (
    <MotionConfig reducedMotion="user">
      <div className="backdrop" aria-hidden="true" />
      <Suspense fallback={null}><Abyss color={floor.color} /></Suspense>
      <div className="scanlines" aria-hidden="true" />
      <div className="vignette" aria-hidden="true" />
      <Reticle />

      <motion.header
        className="topbar"
        initial={{ y: -30, opacity: 0 }}
        animate={ready ? { y: 0, opacity: 1 } : undefined}
        transition={{ duration: 1, ease: EASE, delay: 0.5 }}
      >
        <button className="mark" onClick={() => goTo(-1)} aria-label="Back to the surface" data-cursor="Surface">
          <span className="mark-sigil" aria-hidden="true" />
          <span>Ekansh<b>Singh</b></span>
        </button>

        <div className="floor-now" aria-live="polite">
          <span className="floor-now-gem" />
          <span className="mono">{floor.n}</span>
          <Scramble key={floor.n} text={floor.title.toUpperCase()} />
        </div>

        <div className="topbar-r">
          <button className="sys-btn" onClick={() => setPaletteOpen(true)} data-cursor="Console">
            <span className="sys-dot" />System <kbd>Ctrl K</kbd>
          </button>
          <button className="btn menu-btn" onClick={() => setMenuOpen(true)}>Floors</button>
        </div>
        <motion.span className="topbar-xp" style={{ scaleX: progress }} aria-hidden="true" />
      </motion.header>

      <DepthRail active={active} progress={progress} goTo={goTo} />

      <main>
        <Hero {...nav} />
        <Status {...nav} />
        <Arsenal {...nav} skill={skill} setSkill={setSkill} />
        <Gates {...nav} />
        <Quests {...nav} />
        <Inventory />
        <FinalGate {...nav} />
      </main>

      <AnimatePresence>
        {project && <Dossier key="dossier" project={project} origin={origin} openProject={openProject} onClose={closeProject} />}
      </AnimatePresence>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="drawer"
            role="dialog"
            aria-label="Floors"
            initial={{ clipPath: "circle(0% at 100% 0%)" }}
            animate={{ clipPath: "circle(150% at 100% 0%)" }}
            exit={{ clipPath: "circle(0% at 100% 0%)" }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
            data-lenis-prevent
          >
            <div className="drawer-top">
              <span className="mono muted">Select a floor</span>
              <button className="btn" onClick={() => setMenuOpen(false)}>Close ✕</button>
            </div>
            {[SURFACE, ...SECTIONS].map((s, i) => (
              <motion.button
                key={s.n}
                className="drawer-item"
                style={{ "--c": s.color }}
                onClick={() => goTo(i - 1)}
                initial={{ x: 40, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.6, ease: EASE, delay: 0.2 + i * 0.05 }}
              >
                <span className="mono">{s.n}</span>
                <span className="di-title">{s.title}</span>
                <span className="di-label">{s.label}</span>
              </motion.button>
            ))}
            <button className="btn solid drawer-sys" onClick={() => { setMenuOpen(false); setPaletteOpen(true); }}>Open System console</button>
          </motion.div>
        )}
      </AnimatePresence>

      <Palette open={paletteOpen} onClose={() => setPaletteOpen(false)} actions={actions} />
      <Warp phase={warp.phase} to={warp.to} />
      {!ready && <AwakeningGate onDone={() => setReady(true)} />}
    </MotionConfig>
  );
}

// Skips the notice when someone lands straight on a case study link.
function AwakeningGate({ onDone }) {
  const direct = useRef(!!slugFromHash());
  useEffect(() => { if (direct.current) onDone(); }, [onDone]);
  return direct.current ? null : <Awakening onDone={onDone} />;
}
