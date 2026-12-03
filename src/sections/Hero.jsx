import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { PROFILE, TOTALS } from "../data.js";
import { EASE, EASE_IO } from "../motion.js";
import { Decode, Waveform } from "../components/ui.jsx";

function useIST() {
  const fmt = () => new Date().toLocaleTimeString("en-GB", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit", second: "2-digit" });
  const [t, setT] = useState(fmt);
  useEffect(() => { const id = setInterval(() => setT(fmt()), 1000); return () => clearInterval(id); }, []);
  return t;
}

// The entrance. A gate (the WebGL vortex behind) with the player standing in it,
// tagged like a detector would tag him. Scrolling dives through the gate.
export default function Hero({ ready, goTo, openPalette }) {
  const ref = useRef(null);
  const time = useIST();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const photoScale = useTransform(scrollYProgress, [0, 1], [1, 1.45]);
  const photoY = useTransform(scrollYProgress, [0, 1], ["0%", "-8%"]);
  const photoO = useTransform(scrollYProgress, [0, 0.55, 0.85], [1, 0.7, 0]);
  const photoBlur = useTransform(scrollYProgress, [0.2, 0.85], ["blur(0px)", "blur(10px)"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-60%"]);
  const textO = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const tagsO = useTransform(scrollYProgress, [0, 0.3], [1, 0]);

  const show = d => ({
    initial: { opacity: 0, y: 24 },
    animate: ready ? { opacity: 1, y: 0 } : undefined,
    transition: { duration: 1, ease: EASE, delay: d },
  });

  return (
    <section ref={ref} className="hero" id="top">
      <div className="hero-sticky">
        <motion.div className="hero-photo" style={{ scale: photoScale, y: photoY, opacity: photoO, filter: photoBlur }}>
          <motion.div
            className="ph-stack"
            initial={{ clipPath: "inset(100% -25% -10% -25%)" }}
            animate={ready ? { clipPath: "inset(-25% -25% -10% -25%)" } : undefined}
            transition={{ duration: 1.6, ease: EASE_IO, delay: 0.15 }}
          >
            <div className="ph-aura" />
            <img className="ph-main" src={PROFILE.photo} alt={`Portrait of ${PROFILE.name}`} draggable="false" />
            <div className="ph-tone" />
            <div className="ph-lines" />
          </motion.div>
          {/* The scan bar that "prints" the portrait on load. */}
          <motion.span
            className="ph-scanbar"
            initial={{ top: "100%", opacity: 0 }}
            animate={ready ? { top: ["100%", "0%"], opacity: [1, 1, 0] } : undefined}
            transition={{ duration: 1.6, ease: EASE_IO, delay: 0.15, opacity: { duration: 1.9, times: [0, 0.8, 1], delay: 0.15 } }}
          />
          <motion.div className="detect face" style={{ opacity: tagsO }} {...show(1.6)}>
            <i /><i /><i /><i />
            <span className="detect-label">player · 0.99</span>
          </motion.div>
        </motion.div>

        <motion.div className="hero-tags" style={{ opacity: tagsO }}>
          <motion.div className="tag-chip t1" {...show(1.8)}>
            <span className="k">Class</span><Decode text={PROFILE.role} play={ready} delay={1.9} />
          </motion.div>
          <motion.div className="tag-chip t2" {...show(1.95)}>
            <span className="k">Location</span><span>Dehradun · <span className="mono-num">{time}</span> IST</span>
          </motion.div>
          <motion.button className="tag-chip t3" onClick={() => goTo(2)} {...show(2.1)} data-cursor="Gates">
            <span className="k">Gates cleared</span><span><b>{TOTALS.projects}</b> projects · <b>{TOTALS.live}</b> live</span>
          </motion.button>
        </motion.div>

        <motion.div className="hero-text" style={{ y: textY, opacity: textO }}>
          <motion.p className="hero-kicker" {...show(0.9)}>
            <span className="sys-dot" /> A gate has opened · Rank S
          </motion.p>
          <h1 className="hero-name" aria-label={PROFILE.name}>
            {["Ekansh", "Singh"].map((w, i) => (
              <span className="hn-line" key={w}>
                <motion.span
                  className={i ? "hn-b" : "hn-a"}
                  initial={{ y: "105%", skewY: 8 }}
                  animate={ready ? { y: "0%", skewY: 0 } : undefined}
                  transition={{ duration: 1.3, ease: EASE, delay: 0.55 + i * 0.12 }}
                >
                  {w}
                </motion.span>
              </span>
            ))}
          </h1>
          <motion.p className="hero-line" {...show(1.2)}>
            I build software that <em>listens</em>, <em>sees</em> and <em className="gold">ships</em>: real-time voice agents,
            computer-vision models, and the full-stack products around them.
          </motion.p>
          <motion.div className="hero-cta" {...show(1.35)}>
            <button className="btn solid" onClick={() => goTo(2)} data-cursor="Enter">Enter the gates ↓</button>
            <button className="btn" onClick={openPalette} data-cursor="Console">Ask the System <kbd>/</kbd></button>
          </motion.div>
        </motion.div>

        <motion.div className="hero-wave" style={{ opacity: textO }} {...show(1.5)}>
          <span className="mono">Signal</span>
          <Waveform />
          <span className="mono">Scroll to dive</span>
        </motion.div>
      </div>
    </section>
  );
}
