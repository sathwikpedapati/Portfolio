import { motion } from 'framer-motion';
import { experience as xp } from '../story.jsx';
import StoryChapter from '../components/StoryChapter.jsx';
import { WorkScene } from '../components/Scenes.jsx';
import { onPage } from '../hooks.js';

/** A group on the page whose own items follow one after another. */
const group = (stagger = 0.08) => ({
  closed: {},
  open: { transition: { staggerChildren: stagger } },
});

/** Chapter Three: the story spread, then the job at Revidd over the next two pages. */
export default function Experience() {
  return (
    <StoryChapter
      id="experience"
      Scene={WorkScene}
      left={(
        <div className="xp">
          <motion.header className="xp__head" variants={onPage}>
            <span className="prow__icon" aria-hidden="true">
              <svg viewBox="0 0 24 24"><rect x="2.5" y="4" width="19" height="13" rx="2" /><path d="M10 8.2v4.6l4-2.3zM8 21h8" /></svg>
            </span>
            <div className="xp__who">
              <h4 className="xp__company">{xp.company}</h4>
              <p className="xp__kind">{xp.kind} · {xp.place}</p>
            </div>
            <span className="xp__when">{xp.when}</span>
          </motion.header>
          <motion.p className="xp__summary" variants={onPage}>{xp.summary}</motion.p>

          <motion.h5 className="xp__label" variants={onPage}>Roles</motion.h5>
          <motion.ol className="xp__roles" variants={group(0.15)}>
            {xp.roles.map((r) => (
              <motion.li key={r.title} className={`xp__role${r.current ? ' is-current' : ''}`} variants={onPage}>
                <span className="xp__dot" aria-hidden="true" />
                <div className="xp__role-text">
                  <strong>{r.title}</strong>
                  <span>{r.type} · {r.when}</span>
                </div>
                {r.current && <span className="xp__badge">Current</span>}
              </motion.li>
            ))}
          </motion.ol>

          <motion.h5 className="xp__label" variants={onPage}>Tools</motion.h5>
          <motion.ul className="chips" aria-label="Tools used at Revidd" variants={onPage}>
            {xp.stack.map((s) => <li key={s} className="chip">{s}</li>)}
          </motion.ul>
        </div>
      )}
      right={(
        <div className="xp">
          <motion.h5 className="xp__label" variants={onPage}>What I did</motion.h5>
          <motion.ul className="xp__work" variants={group()}>
            {xp.work.map((w) => <motion.li key={w} variants={onPage}>{w}</motion.li>)}
          </motion.ul>

          <motion.h5 className="xp__label" variants={onPage}>Parts of the platform I worked on</motion.h5>
          <motion.ul className="xp__areas" variants={group(0.06)}>
            {xp.areas.map((a, i) => (
              <motion.li key={a.name} className="xp__area" variants={onPage} whileHover={{ y: -3, rotate: i % 2 ? 1 : -1 }}>
                <span className="xp__area-num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <strong>{a.name}</strong>
                <span>{a.note}</span>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      )}
    />
  );
}
