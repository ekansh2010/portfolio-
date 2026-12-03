import { useEffect, useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useSpring, useTransform } from "motion/react";
import { PROJECTS, RANKS, RANK_COLOR, SECTIONS } from "../data.js";
import { EASE } from "../motion.js";
import { Decode } from "../components/ui.jsx";

const S = SECTIONS[2];
const N = PROJECTS.length;
const fmt = m => `${m.prefix || ""}${m.value.toLocaleString("en-IN")}${m.suffix || ""}`;

// A tunnel of gates. Scrolling walks you forward through it: the next gate grows out of
// the dark, you pass through the current one, and it falls away behind you.
export default function Gates({ openProject, scrollTo }) {
  const track = useRef(null);
  const [active, setActive] = useState(0);
  const [vw, setVw] = useState(() => window.innerWidth);
  const { scrollYProgress } = useScroll({ target: track, offset: ["start start", "end end"] });
  const raw = useTransform(scrollYProgress, [0.06, 0.94], [0, N - 1]);
  const pos = useSpring(raw, { stiffness: 90, damping: 22, mass: 0.7 });
  const bar = useTransform(scrollYProgress, [0.06, 0.94], [0, 1]);

  useMotionValueEvent(pos, "change", v => {
    const a = Math.max(0, Math.min(N - 1, Math.round(v)));
    setActive(prev => (prev === a ? prev : a));
  });
  useEffect(() => {
    const r = () => setVw(window.innerWidth);
    window.addEventListener("resize", r);
    return () => window.removeEventListener("resize", r);
  }, []);

  const bringToFront = i => {
    const el = track.current;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const span = el.offsetHeight - window.innerHeight;
    scrollTo(top + (0.06 + (i / (N - 1)) * 0.88) * span);
  };

  const p = PROJECTS[active];
  const c = RANK_COLOR[p.rank];

  return (
    <section id={S.id} className="floor gates" style={{ "--rank": c }}>
      <div ref={track} className="gates-track" style={{ height: `${N * 80 + 60}vh` }}>
        <div className="gates-sticky">
          <div className="wrap gates-top">
            <div className="floor-tag">
              <span className="floor-gem" />
              <span>Floor {S.n}</span>
              <span className="floor-rule" />
              <span className="muted">{S.label}</span>
            </div>
            <div className="gates-count mono">
              Gate <b style={{ color: c }}>{String(active + 1).padStart(2, "0")}</b> / {String(N).padStart(2, "0")}
            </div>
          </div>

          <div className="tunnel">
            {PROJECTS.map((x, i) => (
              <Gate key={x.slug} p={x} i={i} pos={pos} vw={vw} front={i === active} onClick={e => (i === active ? openProject(x.slug, { x: e.clientX, y: e.clientY }) : bringToFront(i))} />
            ))}
          </div>

          <div className="wrap gates-bottom">
            <motion.div
              key={p.slug}
              className="hud gate-info"
              initial={{ clipPath: "inset(0% 100% 0% 0%)" }}
              animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
              transition={{ duration: 0.6, ease: EASE }}
            >
              <i className="hud-c tl" /><i className="hud-c tr" /><i className="hud-c bl" /><i className="hud-c br" />
              <div className="hud-tab">
                <span>Gate detected</span>
                <span className="hud-tab-r" style={{ color: c }}>Rank {p.rank}</span>
              </div>
              <h3 className="gi-title"><Decode text={p.title} play speed={1.6} /></h3>
              <p className="gi-kind">{p.kind} · {p.year}</p>
              <p className="gi-line">{p.oneLine}</p>
              <p className="gi-metric"><b style={{ color: c }}>{fmt(p.metrics[0])}</b> {p.metrics[0].label}</p>
              <div className="gi-actions">
                <button className="btn solid" onClick={e => openProject(p.slug, { x: e.clientX, y: e.clientY })} data-cursor="Enter">Enter gate</button>
                {p.live
                  ? <a className="btn" href={p.live} target="_blank" rel="noreferrer" data-cursor="Visit">Live app ↗</a>
                  : p.source
                    ? <a className="btn" href={p.source} target="_blank" rel="noreferrer" data-cursor="Code">Source ↗</a>
                    : <span className="btn disabled" title="The repository is private">Private repo</span>}
              </div>
            </motion.div>

            <div className="gate-index" role="group" aria-label="Jump to a gate">
              {PROJECTS.map((x, i) => (
                <button
                  key={x.slug}
                  className={i === active ? "on" : ""}
                  style={{ "--c": RANK_COLOR[x.rank] }}
                  onClick={() => bringToFront(i)}
                  aria-label={`${x.title}, rank ${x.rank}`}
                  data-cursor={x.rank}
                >
                  <span className="gx-rank">{x.rank}</span>
                  <span className="gx-name">{x.title}</span>
                </button>
              ))}
              <p className="gate-legend">Rank {p.rank}: {RANKS[p.rank]}</p>
            </div>
          </div>

          <div className="gates-progress" aria-hidden="true"><motion.span style={{ scaleX: bar }} /></div>
        </div>
      </div>
    </section>
  );
}

function Gate({ p, i, pos, vw, front, onClick }) {
  const small = vw < 760;
  const D = small ? 700 : 1100;
  const rel = useTransform(pos, v => i - v); // >0 ahead in the dark, <0 already passed
  const transform = useTransform(rel, r => {
    const x = Math.sin(r * 0.9) * (small ? 60 : vw * 0.16);
    const y = -Math.min(r, 3) * (small ? 14 : 28);
    return `translate3d(${x}px, ${y}px, ${-r * D}px)`;
  });
  const opacity = useTransform(rel, r => (r < 0 ? Math.max(0, 1 + r * 2.4) : Math.max(0, 1 - r * 0.26)));
  const zIndex = useTransform(rel, r => Math.round(100 - r * 10));
  const c = RANK_COLOR[p.rank];
  const runes = `${p.kind} · ${p.stack.join(" · ")} · RANK ${p.rank} · `.toUpperCase();

  return (
    <motion.button
      className={`gate ${front ? "front" : ""}`}
      style={{ transform, opacity, zIndex, "--c": c }}
      onClick={onClick}
      data-cursor={front ? "Enter" : "Approach"}
      aria-label={front ? `Enter ${p.title}` : `Walk to ${p.title}`}
      tabIndex={front ? 0 : -1}
    >
      <span className="gate-ring" />
      <svg className="gate-runes" viewBox="0 0 200 200" aria-hidden="true">
        <defs><path id={`rp-${p.slug}`} d="M100,100 m-88,0 a88,88 0 1,1 176,0 a88,88 0 1,1 -176,0" /></defs>
        <text><textPath href={`#rp-${p.slug}`}>{runes.repeat(2)}</textPath></text>
      </svg>
      <span className="gate-core">
        {p.image
          ? <img src={p.image} alt="" draggable="false" loading="lazy" />
          : <span className="gate-blank">{p.title}</span>}
        <span className="gate-swirl" />
      </span>
      <span className="gate-rank">{p.rank}</span>
    </motion.button>
  );
}
