import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ARSENAL, PROJECTS, RANK_COLOR, SECTIONS, TOOL_EVIDENCE, projectsUsing } from "../data.js";
import { EASE } from "../motion.js";
import { FloorHead, Hud } from "../components/ui.jsx";

const S = SECTIONS[1];
const GROUP_COLOR = ["#5fb2ff", "#a77bff", "#f0c46a", "#ff7a52"];
const CENTERS = [[230, 190], [730, 170], [300, 470], [740, 450]];

// The skills as a constellation. Stars are sized by how many projects use them, and two
// stars are joined when they were used together in the same project.
function layout() {
  const nodes = [];
  ARSENAL.forEach((g, gi) => {
    const [cx, cy] = CENTERS[gi];
    const n = g.items.length;
    g.items.forEach((t, i) => {
      const a = -Math.PI / 2 + (i / n) * Math.PI * 2 + gi * 0.6;
      const r = n <= 2 ? 80 : 118;
      const used = projectsUsing(t);
      nodes.push({
        t, gi, group: g.group, used,
        x: cx + Math.cos(a) * r * 1.25,
        y: cy + Math.sin(a) * r * 0.85,
        r: 6 + Math.min(4, used.length) * 2.6,
      });
    });
  });
  const links = [];
  for (let i = 0; i < nodes.length; i++) {
    for (let j = i + 1; j < nodes.length; j++) {
      const shared = nodes[i].used.filter(p => nodes[j].used.includes(p));
      if (shared.length) links.push({ a: nodes[i], b: nodes[j], w: shared.length });
    }
  }
  return { nodes, links };
}

export default function Arsenal({ skill, setSkill, openProject }) {
  const { nodes, links } = useMemo(layout, []);
  const [hover, setHover] = useState(null);
  const focus = hover || skill;
  const node = nodes.find(n => n.t === focus);
  const near = new Set(focus ? links.filter(l => l.a.t === focus || l.b.t === focus).flatMap(l => [l.a.t, l.b.t]) : []);

  return (
    <section id={S.id} className="floor arsenal">
      <div className="wrap">
        <FloorHead s={S} title="Arsenal" sub="Every tool here shipped in a real project. Bigger stars were used more; lines join tools used together." />

        <div className="arsenal-grid">
          <div className="sky">
            <svg viewBox="0 0 1000 640" className="sky-svg" role="group" aria-label="Skill constellation">
              <defs>
                <radialGradient id="starGlow">
                  <stop offset="0%" stopColor="#fff" stopOpacity="0.9" />
                  <stop offset="100%" stopColor="#fff" stopOpacity="0" />
                </radialGradient>
              </defs>
              {ARSENAL.map((g, gi) => (
                <motion.text
                  key={g.group}
                  x={CENTERS[gi][0]}
                  y={CENTERS[gi][1] + 6}
                  textAnchor="middle"
                  className="sky-group"
                  fill={GROUP_COLOR[gi]}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 0.5 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.3 }}
                >
                  {g.group.toUpperCase()}
                </motion.text>
              ))}
              {links.map((l, i) => {
                const on = focus && (l.a.t === focus || l.b.t === focus);
                return (
                  <motion.line
                    key={i}
                    x1={l.a.x} y1={l.a.y} x2={l.b.x} y2={l.b.y}
                    className={`sky-link ${on ? "on" : ""} ${focus && !on ? "dim" : ""}`}
                    stroke={on ? GROUP_COLOR[node.gi] : "#8ea2d8"}
                    strokeWidth={on ? 1.4 + l.w * 0.4 : 0.6 + l.w * 0.25}
                    initial={{ pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 1.6, ease: EASE, delay: 0.2 + (i % 12) * 0.05 }}
                  />
                );
              })}
              {nodes.map((n, i) => {
                const on = n.t === focus;
                const lit = on || near.has(n.t);
                return (
                  <motion.g
                    key={n.t}
                    className={`star ${on ? "on" : ""} ${focus && !lit ? "dim" : ""}`}
                    style={{ "--c": GROUP_COLOR[n.gi] }}
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.7, ease: EASE, delay: 0.4 + i * 0.05 }}
                    onPointerEnter={() => setHover(n.t)}
                    onPointerLeave={() => setHover(null)}
                    onClick={() => setSkill(skill === n.t ? null : n.t)}
                    onKeyDown={e => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), setSkill(skill === n.t ? null : n.t))}
                    tabIndex={0}
                    role="button"
                    aria-pressed={skill === n.t}
                    aria-label={`${n.t}: used in ${n.used.length} project${n.used.length === 1 ? "" : "s"}`}
                    data-cursor="Inspect"
                  >
                    <circle cx={n.x} cy={n.y} r={n.r * 3.2} fill="url(#starGlow)" className="star-glow" />
                    <circle cx={n.x} cy={n.y} r={n.r} className="star-core" />
                    {on && <circle cx={n.x} cy={n.y} r={n.r + 9} className="star-ring" />}
                    <circle cx={n.x} cy={n.y} r={Math.max(22, n.r + 10)} fill="transparent" />
                    <text x={n.x} y={n.y + n.r + 22} textAnchor="middle" className="star-label">{n.t}</text>
                  </motion.g>
                );
              })}
            </svg>

            {/* Phones: the same data as grouped chips. */}
            <div className="sky-list">
              {ARSENAL.map((g, gi) => (
                <div key={g.group} className="sky-list-g" style={{ "--c": GROUP_COLOR[gi] }}>
                  <span className="mono">{g.group}</span>
                  <div>
                    {g.items.map(t => (
                      <button key={t} className={`chip ${skill === t ? "on" : ""}`} onClick={() => setSkill(skill === t ? null : t)}>
                        {t}<small>{projectsUsing(t).length || ""}</small>
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <Hud tab="Skill info" right={node ? node.group : "—"} className="skill-win">
            <AnimatePresence mode="wait">
              {node ? (
                <motion.div
                  key={node.t}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.3, ease: EASE }}
                >
                  <h3 className="skill-name" style={{ color: GROUP_COLOR[node.gi] }}>{node.t}</h3>
                  <p className="skill-meta">
                    {node.used.length
                      ? <>Used in <b>{node.used.length}</b> of {PROJECTS.length} projects</>
                      : TOOL_EVIDENCE[node.t] || "Used across my workflow"}
                  </p>
                  {node.used.length > 0 && (
                    <ul className="skill-uses">
                      {node.used.map(p => (
                        <li key={p.slug}>
                          <button onClick={e => openProject(p.slug, { x: e.clientX, y: e.clientY })} data-cursor="Enter">
                            <span className="rank-gem" style={{ "--c": RANK_COLOR[p.rank] }}>{p.rank}</span>
                            <span>{p.title}</span>
                            <span className="muted">{p.kind}</span>
                            <span className="go">→</span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                  {node.used.length > 0 && TOOL_EVIDENCE[node.t] && <p className="skill-note">Also: {TOOL_EVIDENCE[node.t]}</p>}
                  {near.size > 1 && (
                    <p className="skill-pair">
                      Paired with {[...near].filter(t => t !== node.t).join(", ")}
                    </p>
                  )}
                </motion.div>
              ) : (
                <motion.div key="empty" className="skill-empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <p>Hover or tap a star to see where that skill was used.</p>
                  <div className="skill-legend">
                    {ARSENAL.map((g, gi) => <span key={g.group}><i style={{ background: GROUP_COLOR[gi] }} />{g.group}</span>)}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </Hud>
        </div>
      </div>
    </section>
  );
}
