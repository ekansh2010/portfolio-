import { motion } from "motion/react";
import { PROFILE, SECTIONS } from "../data.js";
import { EASE } from "../motion.js";
import { CopyButton, Decode, Hud } from "../components/ui.jsx";

const S = SECTIONS[5];

// The last floor: a red gate, and a party invite.
export default function FinalGate({ goTo }) {
  return (
    <section id={S.id} className="floor final">
      <div className="final-gate" aria-hidden="true">
        <span className="fg-ring r1" />
        <span className="fg-ring r2" />
        <span className="fg-ring r3" />
        <span className="fg-core" />
      </div>

      <div className="wrap final-inner">
        <div className="floor-tag center">
          <span className="floor-gem" />
          <span>Floor {S.n}</span>
          <span className="floor-rule" />
          <span className="muted">{S.label}</span>
        </div>
        <h2 className="final-title">
          <Decode text="Raid the next" />
          <span className="final-em">gate together.</span>
        </h2>

        <Hud tab="Party invite" right="Pending" className="invite">
          <p className="invite-msg">
            <b>{PROFILE.name}</b> wants to join your party as an <b>{PROFILE.role}</b>.
            Open to AI/ML and full-stack internships and roles. Email is the fastest way to reach me.
          </p>
          <div className="invite-mail">
            <a href={`mailto:${PROFILE.email}`} data-cursor="Write">{PROFILE.email}</a>
            <CopyButton value={PROFILE.email} label="Copy" />
          </div>
          <div className="invite-actions">
            <a className="btn solid ember" href={`mailto:${PROFILE.email}`} data-cursor="Accept">Accept · Send email</a>
            <a className="btn" href={PROFILE.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
            <a className="btn" href={PROFILE.github} target="_blank" rel="noreferrer">GitHub ↗</a>
            <a className="btn" href={PROFILE.phoneHref}>{PROFILE.phone}</a>
            <a className="btn" href={PROFILE.resume} download>Résumé ↓</a>
          </div>
        </Hud>
      </div>

      <motion.footer
        className="wrap colophon"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: EASE }}
      >
        <span>© 2026 {PROFILE.name}</span>
        <span className="hide-sm">Built with React, Motion and Three.js · Press <kbd>/</kbd> for the System</span>
        <button onClick={() => goTo(-1)}>Return to surface ↑</button>
      </motion.footer>
    </section>
  );
}
