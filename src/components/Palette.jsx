import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { EASE } from "../motion.js";

// The System console. Ctrl/⌘ + K or "/" opens it; type to filter, Enter to run.
// `actions`: [{ id, group, label, hint, keys, run }]
export default function Palette({ open, onClose, actions }) {
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(0);
  const input = useRef(null);
  const list = useRef(null);

  const results = useMemo(() => {
    const t = q.trim().toLowerCase();
    if (!t) return actions;
    const words = t.split(/\s+/);
    return actions
      .map(a => {
        const hay = `${a.label} ${a.group} ${a.keys || ""}`.toLowerCase();
        if (!words.every(w => hay.includes(w))) return null;
        const score = a.label.toLowerCase().startsWith(t) ? 0 : a.label.toLowerCase().includes(t) ? 1 : 2;
        return { a, score };
      })
      .filter(Boolean)
      .sort((x, y) => x.score - y.score)
      .map(x => x.a);
  }, [q, actions]);

  useEffect(() => { setSel(0); }, [q]);
  useEffect(() => {
    if (open) { setQ(""); setSel(0); setTimeout(() => input.current?.focus(), 30); }
  }, [open]);
  useEffect(() => {
    list.current?.querySelector(`[data-i="${sel}"]`)?.scrollIntoView({ block: "nearest" });
  }, [sel]);

  const run = a => { if (!a) return; onClose(); setTimeout(() => a.run(), 60); };
  const onKey = e => {
    if (e.key === "ArrowDown") { e.preventDefault(); setSel(s => Math.min(results.length - 1, s + 1)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setSel(s => Math.max(0, s - 1)); }
    else if (e.key === "Enter") { e.preventDefault(); run(results[sel]); }
    else if (e.key === "Escape") { e.preventDefault(); onClose(); }
  };

  let lastGroup = null;
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="palette-back"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          data-lenis-prevent
        >
          <motion.div
            className="hud palette"
            role="dialog"
            aria-modal="true"
            aria-label="Command console"
            initial={{ opacity: 0, y: -16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.35, ease: EASE }}
            onClick={e => e.stopPropagation()}
          >
            <i className="hud-c tl" /><i className="hud-c tr" /><i className="hud-c bl" /><i className="hud-c br" />
            <div className="hud-tab"><span>System console</span><span className="hud-tab-r">{results.length} commands</span></div>
            <div className="palette-input">
              <span className="palette-prompt">›</span>
              <input
                ref={input}
                value={q}
                onChange={e => setQ(e.target.value)}
                onKeyDown={onKey}
                placeholder="Search projects, skills, links… try “react” or “email”"
                aria-label="Search commands"
                aria-controls="palette-list"
                aria-activedescendant={results[sel] ? `cmd-${results[sel].id}` : undefined}
                spellCheck="false"
                autoComplete="off"
              />
              <kbd>Esc</kbd>
            </div>
            <ul className="palette-list" id="palette-list" role="listbox" ref={list}>
              {results.length === 0 && <li className="palette-empty">No command matches “{q}”.</li>}
              {results.map((a, i) => {
                const head = a.group !== lastGroup;
                lastGroup = a.group;
                return (
                  <li key={a.id} role="presentation">
                    {head && <div className="palette-group">{a.group}</div>}
                    <button
                      id={`cmd-${a.id}`}
                      data-i={i}
                      role="option"
                      aria-selected={i === sel}
                      className={`palette-item ${i === sel ? "sel" : ""}`}
                      onMouseMove={() => sel !== i && setSel(i)}
                      onClick={() => run(a)}
                      data-cursor="Run"
                    >
                      <span className="pi-dot" style={a.color ? { "--c": a.color } : undefined} />
                      <span className="pi-label">{a.label}</span>
                      {a.hint && <span className="pi-hint">{a.hint}</span>}
                      <span className="pi-go">↵</span>
                    </button>
                  </li>
                );
              })}
            </ul>
            <div className="palette-foot">
              <span><kbd>↑</kbd><kbd>↓</kbd> move</span>
              <span><kbd>↵</kbd> run</span>
              <span><kbd>Ctrl</kbd><kbd>K</kbd> toggle</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
