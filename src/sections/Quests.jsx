import { useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { EXPERIENCE, EXPERIENCE_STATS, SECTIONS } from "../data.js";
import { EASE } from "../motion.js";
import { FloorHead, Hud } from "../components/ui.jsx";

const S = SECTIONS[3];
const MAIN = EXPERIENCE.filter(e => e.type === "Internship");
const SIDE = EXPERIENCE.filter(e => e.type !== "Internship");

// Work history as a quest log. A gold line burns down the page as you read, and each
// objective ticks itself off as it comes into view.
export default function Quests({ openProject }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.7", "end 0.6"] });
  const burn = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <section id={S.id} className="floor quests">
      <div className="wrap">
        <FloorHead s={S} title="Quest log" sub="Internships are main quests. Campus clubs are side quests." />

        <div className="quest-path" ref={ref}>
          <div className="qp-line" aria-hidden="true"><motion.span style={{ scaleY: burn }} /></div>

          {MAIN.map((q, qi) => (
            <div className="quest" key={q.org}>
              <span className="qp-node" aria-hidden="true" />
              <Hud tab="Quest info" right={q.when} className="quest-win">
                <div className="q-head">
                  <span className="q-state done">Completed</span>
                  <span className="mono muted">Main quest {String(qi + 1).padStart(2, "0")}</span>
                </div>
                <h3 className="q-title">{q.role}</h3>
                <p className="q-org">{q.org}</p>

                <p className="q-label">Objectives</p>
                <ul className="q-goals">
                  {q.objectives.map((o, i) => (
                    <motion.li
                      key={i}
                      initial="off"
                      whileInView="on"
                      viewport={{ once: true, amount: 0.8 }}
                    >
                      <svg viewBox="0 0 20 20" className="q-check" aria-hidden="true">
                        <rect x="1" y="1" width="18" height="18" />
                        <motion.path
                          d="M5 10.5 L8.6 14 L15 6.5"
                          variants={{ off: { pathLength: 0 }, on: { pathLength: 1, transition: { duration: 0.5, ease: EASE, delay: 0.25 + i * 0.18 } } }}
                        />
                      </svg>
                      <span>{o}</span>
                      <motion.span
                        className="q-tick"
                        variants={{ off: { opacity: 0 }, on: { opacity: 1, transition: { delay: 0.6 + i * 0.18 } } }}
                      >
                        [Complete]
                      </motion.span>
                    </motion.li>
                  ))}
                </ul>

                {EXPERIENCE_STATS[q.org] && (
                  <div className="q-stats">
                    {EXPERIENCE_STATS[q.org].map(s => (
                      <div key={s.l}><b>{s.v}</b><span>{s.l}</span></div>
                    ))}
                  </div>
                )}

                <div className="q-foot">
                  <div className="q-rewards">
                    <span className="q-label">Rewards</span>
                    {q.gained.map(g => <span key={g} className="reward">+ {g}</span>)}
                  </div>
                  {q.link && (
                    <button className="btn" onClick={e => openProject(q.link.slug, { x: e.clientX, y: e.clientY })} data-cursor="Enter">
                      See {q.link.label} →
                    </button>
                  )}
                </div>
              </Hud>
            </div>
          ))}

          <div className="quest side">
            <span className="qp-node small" aria-hidden="true" />
            <div className="side-list">
              <p className="q-label">Side quests</p>
              {SIDE.map((q, i) => (
                <motion.div
                  key={q.role}
                  className="side-q"
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.6 }}
                  transition={{ duration: 0.7, ease: EASE, delay: i * 0.1 }}
                >
                  <span className={`q-state ${q.active ? "live" : "done"}`}>{q.active ? "Active" : "Completed"}</span>
                  <div>
                    <b>{q.role}</b> · {q.org}
                    <p className="muted">{q.objectives[0]}</p>
                  </div>
                  <span className="mono muted">{q.when}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
