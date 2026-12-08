import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { EASE, item, stagger } from "../motion.js";

// Number that counts up once it is on screen.
export function CountUp({ value, prefix = "", suffix = "", duration = 1.4 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const [n, setN] = useState(0);
  const decimals = Number.isInteger(value) ? 0 : (String(value).split(".")[1] || "").length;
  const scale = 10 ** decimals;
  useEffect(() => {
    if (!inView) return;
    if (reduce) { setN(value); return; }
    let raf;
    const t0 = performance.now();
    const tick = now => {
      const t = Math.min(1, (now - t0) / (duration * 1000));
      setN(Math.round(value * scale * (1 - Math.pow(1 - t, 3))) / scale);
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    const done = setTimeout(() => setN(value), duration * 1000 + 300);
    return () => { cancelAnimationFrame(raf); clearTimeout(done); };
  }, [inView, value, duration, reduce]);
  return <span ref={ref}>{prefix}{n.toLocaleString("en-IN", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}{suffix}</span>;
}

export function Stagger({ children, className, style, as = "div", amount = 0.15 }) {
  const Tag = motion[as];
  return (
    <Tag className={className} style={style} variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, amount }}>
      {children}
    </Tag>
  );
}
export function Item({ children, className, style, as = "div", ...rest }) {
  const Tag = motion[as];
  return <Tag className={className} style={style} variants={item} {...rest}>{children}</Tag>;
}

// Text that decodes from glyphs into the real string, left to right, the first time it is seen.
const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&+=/<>";
const rand = () => GLYPHS[(Math.random() * GLYPHS.length) | 0];
export function Decode({ text, delay = 0, speed = 1, className = "", as = "span", play }) {
  const Tag = as;
  const ref = useRef(null);
  const seen = useInView(ref, { once: true, amount: 0.5 });
  const go = play ?? seen;
  const [out, setOut] = useState(() => text.replace(/\S/g, " "));
  useEffect(() => {
    if (!go) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setOut(text); return; }
    let raf, start;
    const total = (380 + text.length * 28) / speed;
    const tick = now => {
      if (start === undefined) start = now;
      const t = (now - start) / total;
      if (t < 0) { raf = requestAnimationFrame(tick); return; }
      const settled = Math.floor(t * text.length);
      setOut(text.split("").map((c, i) => (c === " " || i < settled ? c : i < settled + 6 ? rand() : " ")).join(""));
      if (t < 1) raf = requestAnimationFrame(tick);
      else setOut(text);
    };
    const id = setTimeout(() => { raf = requestAnimationFrame(tick); }, delay * 1000);
    const safety = setTimeout(() => setOut(text), delay * 1000 + total + 400);
    return () => { clearTimeout(id); clearTimeout(safety); cancelAnimationFrame(raf); };
  }, [go, text, delay, speed]);
  return (
    <Tag ref={ref} className={`decode ${className}`} aria-label={text}>
      <span aria-hidden="true">{out}</span>
    </Tag>
  );
}

// Hover scramble for small labels.
export function Scramble({ text }) {
  const [out, setOut] = useState(text);
  const raf = useRef(0);
  useEffect(() => setOut(text), [text]);
  const run = () => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    cancelAnimationFrame(raf.current);
    let f = 0;
    const total = text.length * 2 + 6;
    const tick = () => {
      f++;
      const settled = Math.floor((f / total) * text.length);
      setOut(text.split("").map((c, i) => (i < settled || c === " " ? c : rand())).join(""));
      if (f < total) raf.current = requestAnimationFrame(tick);
      else setOut(text);
    };
    raf.current = requestAnimationFrame(tick);
  };
  useEffect(() => () => cancelAnimationFrame(raf.current), []);
  return <span className="scramble" onPointerEnter={run} aria-label={text}><span aria-hidden="true">{out}</span></span>;
}

// A System window. It materialises the way game HUD panels do: a thin line opens
// sideways, then drops open, then the contents fade up.
export function Hud({ tab, children, className = "", style, as = "div", delay = 0, right }) {
  // The observer sits on an unclipped wrapper: a fully clipped element never reports as visible.
  const Tag = motion[as];
  return (
    <motion.div className="hud-wrap" initial="off" whileInView="on" viewport={{ once: true, amount: 0.15 }}>
      <Tag
        className={`hud ${className}`}
        style={style}
        variants={{
          off: { clipPath: "inset(49.5% 50% 49.5% 50%)" },
          on: {
            clipPath: ["inset(49.5% 50% 49.5% 50%)", "inset(49.5% 0% 49.5% 0%)", "inset(0% 0% 0% 0%)"],
            transitionEnd: { clipPath: "none" },
            transition: { duration: 0.9, times: [0, 0.45, 1], ease: EASE, delay },
          },
        }}
      >
        <i className="hud-c tl" /><i className="hud-c tr" /><i className="hud-c bl" /><i className="hud-c br" />
        {tab && (
          <div className="hud-tab">
            <span>{tab}</span>
            {right && <span className="hud-tab-r">{right}</span>}
          </div>
        )}
        {children}
      </Tag>
    </motion.div>
  );
}

// Floor heading: "[ FLOOR B3 ]  Gates" plus a big decoded title.
export function FloorHead({ s, title, sub }) {
  return (
    <header className="floor-head">
      <div className="floor-tag">
        <span className="floor-gem" />
        <span>Floor {s.n}</span>
        <span className="floor-rule" />
        <span className="muted">{s.label}</span>
      </div>
      <h2 className="floor-title"><Decode text={title || s.title} /></h2>
      {sub && (
        <motion.p
          className="floor-sub"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.8, ease: EASE, delay: 0.3 }}
        >
          {sub}
        </motion.p>
      )}
    </header>
  );
}

// A live signal line. It breathes on its own and spikes where the cursor moves fast.
export function Waveform({ className = "" }) {
  const ref = useRef(null);
  useEffect(() => {
    const c = ref.current;
    const ctx = c.getContext("2d");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0, h = 0, raf, energy = 0, px = 0.5, last = null;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const size = () => {
      const r = c.getBoundingClientRect();
      w = r.width; h = r.height;
      c.width = w * dpr; c.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const move = e => {
      const r = c.getBoundingClientRect();
      px = (e.clientX - r.left) / r.width;
      if (last) energy = Math.min(1, energy + Math.hypot(e.clientX - last.x, e.clientY - last.y) / 260);
      last = { x: e.clientX, y: e.clientY };
    };
    size();
    window.addEventListener("resize", size);
    window.addEventListener("pointermove", move);
    const draw = t => {
      ctx.clearRect(0, 0, w, h);
      const time = reduce ? 0 : t / 1000;
      energy *= 0.96;
      const grad = ctx.createLinearGradient(0, 0, w, 0);
      grad.addColorStop(0, "rgba(79,157,255,0)");
      grad.addColorStop(0.2, "#4f9dff");
      grad.addColorStop(0.55, "#9a72ff");
      grad.addColorStop(0.8, "#f0c46a");
      grad.addColorStop(1, "rgba(255,95,61,0)");
      for (let layer = 0; layer < 3; layer++) {
        ctx.beginPath();
        for (let x = 0; x <= w; x += 3) {
          const u = x / w;
          const env = Math.sin(Math.PI * u);
          const bump = Math.exp(-Math.pow((u - px) * 6, 2));
          const amp = h * (0.08 + 0.05 * Math.sin(time * 0.9 + layer) + energy * 0.34 * bump) * env;
          const y = h / 2
            + Math.sin(u * (18 + layer * 7) + time * (2.2 + layer * 0.7)) * amp
            + Math.sin(u * 47 - time * 3.1) * amp * 0.25;
          x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
        ctx.strokeStyle = grad;
        ctx.globalAlpha = layer === 0 ? 0.95 : 0.35;
        ctx.lineWidth = layer === 0 ? 1.6 : 1;
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", size); window.removeEventListener("pointermove", move); };
  }, []);
  return <canvas ref={ref} className={`wave ${className}`} aria-hidden="true" />;
}

// Copy-to-clipboard button with a short confirmation.
export function CopyButton({ value, label = "Copy", className = "btn" }) {
  const [done, setDone] = useState(false);
  return (
    <button
      className={className}
      data-cursor="Copy"
      onClick={async () => {
        try { await navigator.clipboard.writeText(value); setDone(true); setTimeout(() => setDone(false), 1600); } catch { /* clipboard blocked */ }
      }}
    >
      {done ? "Copied ✓" : label}
    </button>
  );
}
