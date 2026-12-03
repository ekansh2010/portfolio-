import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { PROFILE, SECTIONS } from "../data.js";
import { EASE, EASE_IO } from "../motion.js";
import { Decode } from "./ui.jsx";

const fine = typeof window !== "undefined" && window.matchMedia("(hover: hover) and (pointer: fine)").matches;

// Targeting reticle. Over a link or button its four brackets lock onto the element's
// box, like a detector drawing a bounding box, with the action as the label.
export function Reticle() {
  const box = useRef(null);
  const dot = useRef(null);
  const [label, setLabel] = useState("");
  const [locked, setLocked] = useState(false);
  const [on, setOn] = useState(false);

  useEffect(() => {
    if (!fine) return;
    const p = { x: innerWidth / 2, y: innerHeight / 2 };
    const b = { x: p.x - 11, y: p.y - 11, w: 22, h: 22 };
    let el = null;
    let raf;
    const move = e => {
      p.x = e.clientX; p.y = e.clientY; setOn(true);
      const hit = e.target.closest?.("a, button, [data-cursor]");
      if (hit !== el) {
        el = hit;
        setLocked(!!hit);
        setLabel(hit ? hit.dataset.cursor || (hit.tagName === "A" ? "Link" : "Select") : "");
      }
    };
    const leave = () => setOn(false);
    let frame = 0;
    const loop = () => {
      // Re-check what is under the pointer now and then: overlays can open without the mouse moving.
      if (++frame % 10 === 0) {
        const under = document.elementFromPoint(p.x, p.y)?.closest?.("a, button, [data-cursor]") || null;
        if (under !== el) {
          el = under;
          setLocked(!!under);
          setLabel(under ? under.dataset.cursor || (under.tagName === "A" ? "Link" : "Select") : "");
        }
      }
      let tx, ty, tw, th;
      if (el && el.isConnected) {
        const r = el.getBoundingClientRect();
        tx = r.left - 6; ty = r.top - 6; tw = r.width + 12; th = r.height + 12;
      } else {
        tx = p.x - 11; ty = p.y - 11; tw = 22; th = 22;
      }
      const k = el ? 0.26 : 0.32;
      b.x += (tx - b.x) * k; b.y += (ty - b.y) * k; b.w += (tw - b.w) * k; b.h += (th - b.h) * k;
      if (box.current) {
        box.current.style.transform = `translate3d(${b.x}px, ${b.y}px, 0)`;
        box.current.style.width = `${b.w}px`;
        box.current.style.height = `${b.h}px`;
      }
      if (dot.current) dot.current.style.transform = `translate3d(${p.x}px, ${p.y}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("pointermove", move);
    document.addEventListener("pointerleave", leave);
    raf = requestAnimationFrame(loop);
    document.documentElement.classList.add("has-cursor");
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", leave);
      document.documentElement.classList.remove("has-cursor");
    };
  }, []);

  if (!fine) return null;
  return (
    <div className={`reticle ${on ? "on" : ""} ${locked ? "locked" : ""}`} aria-hidden="true">
      <span ref={dot} className="reticle-dot" />
      <span ref={box} className="reticle-box">
        <i /><i /><i /><i />
        <span className="reticle-label">{label}</span>
      </span>
    </div>
  );
}

// First load: the System's notice. A real load bar fills, then it asks you to accept.
export function Awakening({ onDone }) {
  const [pct, setPct] = useState(0);
  const [asking, setAsking] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const btn = useRef(null);

  useEffect(() => {
    const imgs = ["/profile-studio.png"];
    const jobs = [document.fonts?.ready, ...imgs.map(src => new Promise(res => { const im = new Image(); im.onload = im.onerror = res; im.src = src; }))];
    let done = 0, target = 0, shown = 0, raf;
    jobs.forEach(j => Promise.resolve(j).finally(() => { done++; target = (done / jobs.length) * 100; }));
    const t0 = performance.now();
    const tick = now => {
      const floor = Math.min(100, ((now - t0) / 1300) * 100);
      const goal = Math.max(Math.min(target, floor), now - t0 > 4000 ? 100 : 0);
      shown += (goal - shown) * 0.12;
      setPct(Math.min(100, Math.round(shown + 0.4)));
      if (shown < 99.5) raf = requestAnimationFrame(tick);
      else { setPct(100); setAsking(true); }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    if (!asking) return;
    btn.current?.focus({ preventScroll: true });
    const auto = setTimeout(() => setLeaving(true), 6000); // never trap anyone on the notice
    return () => clearTimeout(auto);
  }, [asking]);

  return (
    <AnimatePresence onExitComplete={onDone}>
      {!leaving && (
        <motion.div
          className="awaken"
          exit={{ opacity: 0, transition: { duration: 0.7, ease: EASE_IO, delay: 0.35 } }}
        >
          <motion.div
            className="hud awaken-box"
            initial={{ scaleX: 0.02, scaleY: 0.02, opacity: 0 }}
            animate={{ scaleX: [0.02, 1, 1], scaleY: [0.02, 0.02, 1], opacity: 1 }}
            exit={{ scaleY: 0.02, scaleX: [1, 1, 0], opacity: [1, 1, 0], transition: { duration: 0.5, ease: EASE_IO } }}
            transition={{ duration: 0.9, times: [0, 0.5, 1], ease: EASE_IO }}
          >
            <div className="hud-tab"><span><span className="alert">!</span>Notification</span><span className="hud-tab-r">System</span></div>
            <p className="awaken-msg">
              <Decode text="Loading the player profile of" delay={0.8} />
              <b className="awaken-name"><Decode text={PROFILE.name.toUpperCase()} delay={1.1} /></b>
            </p>
            <div className="awaken-bar"><span style={{ transform: `scaleX(${pct / 100})` }} /></div>
            <div className="awaken-foot">
              <span>{PROFILE.role}</span>
              <span className="mono-num">{String(pct).padStart(3, "0")}%</span>
            </div>
            <AnimatePresence>
              {asking && (
                <motion.div
                  className="awaken-ask"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, ease: EASE }}
                >
                  <p>You have been invited to view this portfolio. Will you accept?</p>
                  <button ref={btn} className="btn solid" onClick={() => setLeaving(true)}>Accept</button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// Floor jumps: a gate irises shut over the page, the page moves, and the gate opens again.
export function Warp({ phase, to }) {
  // phase: "idle" | "cover" | "reveal"
  if (phase === "idle") return null;
  const covering = phase === "cover";
  return (
    <div className="warp" aria-hidden="true" style={{ "--warp": to?.color }}>
      <motion.div
        className="warp-fill"
        initial={{ clipPath: covering ? "circle(0% at 50% 50%)" : "circle(80% at 50% 50%)" }}
        animate={{ clipPath: covering ? "circle(80% at 50% 50%)" : "circle(0% at 50% 50%)" }}
        transition={{ duration: covering ? 0.7 : 0.75, ease: EASE_IO }}
      >
        {to && (
          <div className="warp-label">
            <span>Descending to</span>
            <b>{to.n} · {to.title}</b>
          </div>
        )}
      </motion.div>
      <motion.span
        className="warp-ring"
        initial={{ scale: covering ? 0 : 1, opacity: 1 }}
        animate={{ scale: covering ? 1.6 : 0, opacity: covering ? 0.2 : 1 }}
        transition={{ duration: 0.72, ease: EASE_IO }}
      />
    </div>
  );
}

// Fixed depth gauge on the left: one notch per floor, click to descend there.
export function DepthRail({ active, progress, goTo }) {
  return (
    <nav className="rail" aria-label="Floors">
      <span className="rail-cap">Surface</span>
      <div className="rail-track">
        <motion.span className="rail-fill" style={{ scaleY: progress }} />
        {SECTIONS.map((s, i) => (
          <button
            key={s.id}
            className={`rail-stop ${active === i ? "on" : ""} ${active > i ? "past" : ""}`}
            style={{ top: `${(i / (SECTIONS.length - 1)) * 100}%`, "--c": s.color }}
            onClick={() => goTo(i)}
            data-cursor={s.n}
            aria-label={`Go to ${s.label}`}
            aria-current={active === i}
          >
            <span className="rail-gem" />
            <span className="rail-name">{s.n} · {s.label}</span>
          </button>
        ))}
      </div>
      <span className="rail-cap">Depth</span>
    </nav>
  );
}
