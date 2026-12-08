import { motion } from "motion/react";
import { FACTS, INTRO, PROFILE, SECTIONS, TOTALS } from "../data.js";
import { EASE } from "../motion.js";
import { CountUp, Decode, FloorHead, Hud } from "../components/ui.jsx";

const S = SECTIONS[0];

// The player's status window. Every stat is a real count, and its "+" takes you to the proof.
const STATS = [
  { k: "Projects", v: TOTALS.projects, go: 2, note: "Gates on floor B3" },
  { k: "Commits", v: TOTALS.commits, go: 2, note: "Across the listed projects" },
  { k: "Tests", v: TOTALS.tests, go: 2, note: "Automated, across the projects" },
  { k: "Live apps", v: TOTALS.live, go: 2, note: "On the open web" },
  { k: "Internships", v: TOTALS.internships, go: 3, note: "Quest log, B4" },
  { k: "Certificates", v: TOTALS.certificates, go: 4, note: "Inventory, B5" },
];

const words = INTRO.split(" ");

export default function Status({ goTo }) {
  return (
    <section id={S.id} className="floor status">
      <div className="wrap">
        <FloorHead s={S} title="Status window" sub="Who is behind the gates, in numbers that can be checked." />

        <div className="status-grid">
          <Hud tab="Status" right="Player" className="status-win">
            <div className="sw-top">
              <div className="sw-photo">
                <img src="/profile-sky.jpg" alt="" loading="lazy" />
                <span className="sw-rank">S</span>
              </div>
              <dl className="sw-id">
                <div><dt>Name</dt><dd><Decode text={PROFILE.name} /></dd></div>
                <div><dt>Class</dt><dd>{PROFILE.role}</dd></div>
                <div><dt>Guild</dt><dd>{PROFILE.school}</dd></div>
                <div><dt>Level</dt><dd>Final year · {PROFILE.years}</dd></div>
              </dl>
            </div>
            <div className="sw-stats">
              {STATS.map((s, i) => (
                <motion.button
                  key={s.k}
                  className="stat"
                  onClick={() => goTo(s.go)}
                  data-cursor={SECTIONS[s.go].n}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 0.6, ease: EASE, delay: 0.5 + i * 0.07 }}
                >
                  <span className="stat-k">{s.k}</span>
                  <span className="stat-v"><CountUp value={s.v} /></span>
                  <span className="stat-note">{s.note}</span>
                  <span className="stat-plus" aria-hidden="true">+</span>
                </motion.button>
              ))}
            </div>
          </Hud>

          <div className="status-copy">
            <p className="intro">
              {words.map((w, i) => {
                const accent = w.startsWith("*");
                const clean = w.replace(/\*/g, "");
                return (
                  <motion.span
                    key={i}
                    className={accent ? "intro-accent" : undefined}
                    initial={{ opacity: 0.12, filter: "blur(6px)" }}
                    whileInView={{ opacity: 1, filter: "blur(0px)" }}
                    viewport={{ once: true, amount: 1, margin: "0px 0px -20% 0px" }}
                    transition={{ duration: 0.6, ease: EASE }}
                  >
                    {clean}{" "}
                  </motion.span>
                );
              })}
            </p>
            <ul className="facts">
              {FACTS.map((f, i) => (
                <motion.li
                  key={f.k}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.6 }}
                  transition={{ duration: 0.7, ease: EASE, delay: i * 0.08 }}
                >
                  <span className="facts-k">{f.k}</span>
                  <span>{f.v}</span>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
