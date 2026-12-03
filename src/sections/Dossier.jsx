import { useEffect, useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { PROJECTS, RANKS, RANK_COLOR } from "../data.js";
import { EASE, EASE_IO } from "../motion.js";
import { CountUp, Decode, Hud, Item, Stagger } from "../components/ui.jsx";

// Inside a gate: the full case study. It irises open from wherever you clicked,
// in the gate's rank colour, and closes back to the same spot.
export default function Dossier({ project: p, origin, openProject, onClose }) {
  const scroller = useRef(null);
  const i = PROJECTS.findIndex(x => x.slug === p.slug);
  const prev = PROJECTS[(i - 1 + PROJECTS.length) % PROJECTS.length];
  const next = PROJECTS[(i + 1) % PROJECTS.length];
  const { scrollYProgress } = useScroll({ container: scroller });
  const read = useSpring(scrollYProgress, { stiffness: 160, damping: 30 });
  const c = RANK_COLOR[p.rank];
  const at = origin ? `${origin.x}px ${origin.y}px` : "50% 50%";

  useEffect(() => { scroller.current?.scrollTo({ top: 0 }); }, [p.slug]);

  return (
    <motion.div
      className="dossier"
      style={{ "--rank": c }}
      role="dialog"
      aria-modal="true"
      aria-label={`${p.title} case study`}
      initial={{ clipPath: `circle(0% at ${at})` }}
      animate={{ clipPath: `circle(150% at ${at})`, transition: { duration: 1.05, ease: EASE_IO } }}
      exit={{ clipPath: `circle(0% at ${at})`, transition: { duration: 0.75, ease: EASE_IO } }}
    >
      <div className="dossier-bar wrap">
        <button className="btn" onClick={onClose}>← Leave gate</button>
        <span className="mono muted hide-sm">Gate {String(i + 1).padStart(2, "0")} / {String(PROJECTS.length).padStart(2, "0")} · Rank {p.rank}</span>
        <button className="btn" onClick={onClose} aria-label="Close case study">Close ✕</button>
        <motion.span className="dossier-read" style={{ scaleX: read }} aria-hidden="true" />
      </div>

      <div className="dossier-scroll" ref={scroller} data-lenis-prevent>
        <div className="wrap" key={p.slug}>
          <header className="d-head">
            <motion.p className="d-rank" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}>
              <span className="rank-gem big" style={{ "--c": c }}>{p.rank}</span>
              <span>{RANKS[p.rank]}</span>
            </motion.p>
            <h1 className="d-title"><Decode text={p.title} play delay={0.5} speed={0.9} /></h1>
            <motion.p className="d-lede" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: EASE, delay: 0.75 }}>
              {p.oneLine}
            </motion.p>
            <motion.div className="d-actions" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: EASE, delay: 0.85 }}>
              {p.live
                ? <a className="btn solid" href={p.live} target="_blank" rel="noreferrer" data-cursor="Visit">Open live app ↗</a>
                : <span className="btn disabled" title="No public URL">{p.source ? "Runs locally · no public URL" : "No public demo yet"}</span>}
              {p.source
                ? <a className="btn" href={p.source} target="_blank" rel="noreferrer" data-cursor="Code">Source code ↗</a>
                : <span className="btn disabled" title="The repository is private">Private repo</span>}
              <span className="mono muted d-meta">{p.kind} · {p.year}{p.commits ? ` · ${p.commits} commit${p.commits === 1 ? "" : "s"}` : ""}</span>
            </motion.div>
          </header>

          <Stagger className="d-metrics" amount={0.3}>
            {p.metrics.map(m => (
              <Item key={m.label} className="d-metric">
                <b><CountUp value={m.value} prefix={m.prefix} suffix={m.suffix} /></b>
                <span>{m.label}</span>
              </Item>
            ))}
          </Stagger>

          {p.image && (
            <motion.figure
              className="d-shot"
              initial={{ clipPath: "circle(0% at 50% 50%)" }}
              whileInView={{ clipPath: "circle(75% at 50% 50%)" }}
              viewport={{ once: true, amount: 0.25, root: scroller }}
              transition={{ duration: 1.3, ease: EASE_IO }}
            >
              <img src={p.image} alt={`${p.title} screenshot`} />
            </motion.figure>
          )}

          <div className="d-body">
            <Hud tab="Briefing" className="d-brief-win">
              <p className="d-brief">{p.brief}</p>
            </Hud>
            <div>
              <p className="q-label">What I built</p>
              <Stagger as="ol" className="d-built">
                {p.built.map((b, k) => (
                  <Item as="li" key={k}><span className="mono">{String(k + 1).padStart(2, "0")}</span><p>{b}</p></Item>
                ))}
              </Stagger>
            </div>
          </div>

          <div className="d-flow">
            <p className="q-label">How it flows</p>
            <div className="pipe">
              {p.flow.map((f, k) => (
                <motion.div
                  key={f}
                  className="pipe-step"
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.5, root: scroller }}
                  transition={{ duration: 0.6, ease: EASE, delay: k * 0.12 }}
                >
                  <span className="pipe-node" />
                  <span className="mono muted">{String(k + 1).padStart(2, "0")}</span>
                  <b>{f}</b>
                </motion.div>
              ))}
            </div>
            <p className="q-label" style={{ marginTop: 44 }}>Stack · {p.stack.length} tools</p>
            <div className="tags">{p.stack.map(s => <span key={s} className="chip static">{s}</span>)}</div>
          </div>

          <nav className="d-nav">
            <button onClick={() => openProject(prev.slug)} data-cursor="Prev">
              <span className="mono muted">← Previous gate</span>
              <span className="d-nav-t">{prev.title}</span>
            </button>
            <button onClick={() => openProject(next.slug)} data-cursor="Next" style={{ textAlign: "right" }}>
              <span className="mono muted">Next gate →</span>
              <span className="d-nav-t">{next.title}</span>
            </button>
          </nav>
        </div>
      </div>
    </motion.div>
  );
}
