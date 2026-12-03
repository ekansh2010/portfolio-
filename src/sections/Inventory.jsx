import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { CERTIFICATES, PROFILE, SECTIONS } from "../data.js";
import { EASE } from "../motion.js";
import { FloorHead, Hud } from "../components/ui.jsx";

const S = SECTIONS[4];
const HUES = ["#f0c46a", "#5fb2ff", "#a77bff", "#ff7a52", "#7fe0c8"];

// Degree, certificates and résumé as an inventory. Items tilt toward the cursor and a
// light catches their face.
export default function Inventory() {
  return (
    <section id={S.id} className="floor inventory">
      <div className="wrap">
        <FloorHead s={S} title="Inventory" sub="Credentials collected along the way." />

        <div className="inv-grid">
          <Hud tab="Equipped" right={PROFILE.years} className="inv-main">
            <p className="q-label">Main equipment</p>
            <h3 className="inv-degree">{PROFILE.degree}</h3>
            <p className="inv-school">{PROFILE.school}</p>
            <p className="muted inv-note">Final year. Graduating 2027.</p>
            <a className="btn solid" href={PROFILE.resume} download data-cursor="Download">Download résumé ↓</a>
          </Hud>

          <div className="inv-slots">
            {CERTIFICATES.map((c, i) => <Slot key={c.name} c={c} i={i} />)}
          </div>
        </div>
      </div>
    </section>
  );
}

function Slot({ c, i }) {
  const ref = useRef(null);
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rx = useSpring(useTransform(my, [0, 1], [9, -9]), { stiffness: 200, damping: 18 });
  const ry = useSpring(useTransform(mx, [0, 1], [-11, 11]), { stiffness: 200, damping: 18 });
  const shine = useTransform([mx, my], ([x, y]) => `radial-gradient(circle at ${x * 100}% ${y * 100}%, rgba(255,255,255,0.16), transparent 55%)`);
  const move = e => {
    const r = ref.current.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width);
    my.set((e.clientY - r.top) / r.height);
  };
  const reset = () => { mx.set(0.5); my.set(0.5); };

  return (
    <motion.div
      ref={ref}
      className="slot"
      style={{ rotateX: rx, rotateY: ry, "--c": HUES[i % HUES.length] }}
      onPointerMove={move}
      onPointerLeave={reset}
      initial={{ opacity: 0, y: 30, rotateX: 30 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.8, ease: EASE, delay: i * 0.08 }}
    >
      <motion.span className="slot-shine" style={{ background: shine }} />
      <span className="slot-icon" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
      <span className="slot-by">{c.by}</span>
      <span className="slot-name">{c.name}</span>
      <span className="slot-year mono">{c.year}</span>
    </motion.div>
  );
}
