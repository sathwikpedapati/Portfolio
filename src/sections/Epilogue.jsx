import { useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { person } from '../story.jsx';
import StoryChapter from '../components/StoryChapter.jsx';
import { NextScene } from '../components/Scenes.jsx';
import { EASE, onPage } from '../hooks.js';

const Icon = {
  mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></>,
  linkedin: <><rect x="3" y="3" width="18" height="18" rx="3" /><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7" /></>,
  github: <path d="M9 19c-4 1.5-4-2-6-2.5M15 21v-3.5a3 3 0 0 0-.9-2.3c3-.3 6-1.5 6-6.6a5 5 0 0 0-1.4-3.6 4.7 4.7 0 0 0-.1-3.5s-1.1-.3-3.6 1.4a12.4 12.4 0 0 0-6.5 0C6 1.2 4.9 1.5 4.9 1.5a4.7 4.7 0 0 0-.1 3.5A5 5 0 0 0 3.4 8.6c0 5.1 3 6.3 6 6.6a3 3 0 0 0-.9 2.3V21" />,
  phone: <path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2" />,
  doc: <><path d="M6 2h9l5 5v15H6z" /><path d="M14 2v6h6M12 11v6M9 14l3 3 3-3" /></>,
  copy: <><rect x="9" y="9" width="12" height="12" rx="2" /><path d="M5 15V5a2 2 0 0 1 2-2h10" /></>,
  check: <path d="M5 12l5 5 9-10" />,
};

function copyText(text) {
  if (navigator.clipboard?.writeText) return navigator.clipboard.writeText(text);
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.setAttribute('readonly', '');
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  const ok = document.execCommand('copy');
  ta.remove();
  return ok ? Promise.resolve() : Promise.reject(new Error('copy failed'));
}

function EmailCard() {
  const [state, setState] = useState('idle');
  const timer = useRef(null);
  const onCopy = async () => {
    try { await copyText(person.email); setState('copied'); } catch { setState('failed'); }
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setState('idle'), 2200);
  };
  return (
    <motion.div className="letter" variants={onPage}>
      <p className="letter__note">
        Dear reader, if you have a role, a project or an idea, write to me.
        <span>Email is the fastest way.</span>
      </p>
      <span className="contact__label">
        <svg viewBox="0 0 24 24" aria-hidden="true">{Icon.mail}</svg>
        Email
      </span>
      <a className="letter__email" href={`mailto:${person.email}`}>{person.email}</a>
      <div className="contact__actions">
        <a className="btn btn--primary btn--sm" href={`mailto:${person.email}`}>Write to me</a>
        <button type="button" className="btn btn--ghost btn--sm" onClick={onCopy} aria-live="polite">
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={state}
              className="btn__swap"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.15 }}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">{state === 'copied' ? Icon.check : Icon.copy}</svg>
              {state === 'copied' ? 'Copied!' : state === 'failed' ? 'Press Ctrl+C' : 'Copy address'}
            </motion.span>
          </AnimatePresence>
        </button>
      </div>
    </motion.div>
  );
}

const LINKS = [
  { icon: 'linkedin', label: 'LinkedIn', value: person.linkedinLabel, href: person.linkedin, external: true },
  { icon: 'github', label: 'GitHub', value: person.githubLabel, href: person.github, external: true },
  { icon: 'phone', label: 'Phone', value: person.phone, href: person.phoneHref },
  { icon: 'doc', label: 'Resume', value: 'Download PDF', href: person.resume, download: true },
];

/** The back cover of the book: "The End… for now", a flourish that draws itself, and a way back to the front. */
function TheEnd() {
  const reduce = useReducedMotion();
  const again = () => window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  return (
    <motion.div
      className="the-end"
      style={{ transformPerspective: 1200 }}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.6 }}
      variants={{
        hidden: { opacity: 0, rotateX: 18, y: 30 },
        show: { opacity: 1, rotateX: 0, y: 0, transition: { duration: 0.8, ease: EASE, staggerChildren: 0.18, delayChildren: 0.3 } },
      }}
    >
      <svg className="the-end__flourish" viewBox="0 0 240 24" aria-hidden="true">
        <motion.path
          d="M4 12 C40 12 52 4 76 4 S108 20 120 12 S150 4 164 4 S200 12 236 12"
          variants={{ hidden: { pathLength: 0 }, show: { pathLength: 1, transition: { duration: 1.4, ease: 'easeInOut' } } }}
        />
        <motion.circle cx="120" cy="12" r="3.5" variants={{ hidden: { scale: 0 }, show: { scale: 1, transition: { delay: 0.9 } } }} />
      </svg>
      <motion.p className="the-end__title" variants={{ hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } } }}>
        The End<span>… for now</span>
      </motion.p>
      <motion.button
        type="button"
        className="the-end__again"
        onClick={again}
        variants={{ hidden: { opacity: 0 }, show: { opacity: 1 } }}
        whileHover={{ y: -2 }}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12a8 8 0 1 0 2.6-5.9M4 4v4.5h4.5" /></svg>
        Read it again
      </motion.button>
    </motion.div>
  );
}

const footer = (
  <footer className="footer container">
    <span>© 2026 {person.name}</span>
    <span>{person.location}</span>
    <a href="#prologue" className="footer__top">Back to the cover ↑</a>
  </footer>
);

/** Chapter Five: the story spread, the letterbox over the next two pages, then the back cover. */
export default function Epilogue() {
  return (
    <StoryChapter
      id="next"
      Scene={NextScene}
      className="epilogue"
      after={footer}
      left={<EmailCard />}
      right={(
        <ul className="contacts">
          {LINKS.map((l) => (
            <motion.li key={l.label} variants={onPage}>
              <motion.a
                className="contact"
                href={l.href}
                {...(l.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                {...(l.download ? { download: true } : {})}
                whileHover={{ x: 4 }}
              >
                <span className="contact__icon" aria-hidden="true"><svg viewBox="0 0 24 24">{Icon[l.icon]}</svg></span>
                <span className="contact__text">
                  <span className="contact__label">{l.label}</span>
                  <span className="contact__value">{l.value}</span>
                </span>
                <span className="contact__arrow" aria-hidden="true">{l.download ? '↓' : '↗'}</span>
                {l.external && <span className="visually-hidden"> (opens in a new tab)</span>}
              </motion.a>
            </motion.li>
          ))}
        </ul>
      )}
    >
      <TheEnd />
    </StoryChapter>
  );
}
