import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useChapterTracker } from '../context.jsx';
import { EASE } from '../hooks.js';
import { hero, person, shortVersion } from '../story.jsx';
import ShortVersion from './ShortVersion.jsx';

/** Split text into visible characters (keeps Telugu and Hindi letters whole). */
const graphemes = (word) =>
  typeof Intl !== 'undefined' && Intl.Segmenter
    ? [...new Intl.Segmenter(undefined, { granularity: 'grapheme' }).segment(word)].map((g) => g.segment)
    : Array.from(word);

/** "నమస్కారం, I'm" typed out, cycling through a few languages. */
function Greeting() {
  const reduce = useReducedMotion();
  const [state, setState] = useState({ word: 0, count: 0, deleting: false });
  const parts = graphemes(hero.greetings[state.word]);

  useEffect(() => {
    if (reduce) return undefined;
    const full = state.count === parts.length;
    const empty = state.count === 0;
    let delay = state.deleting ? 70 : 140;
    if (!state.deleting && full) delay = 2200;
    if (state.deleting && empty) delay = 350;
    const t = setTimeout(() => {
      setState((s) => {
        if (!s.deleting && s.count === parts.length) return { ...s, deleting: true };
        if (s.deleting && s.count === 0) return { word: (s.word + 1) % hero.greetings.length, count: 0, deleting: false };
        return { ...s, count: s.count + (s.deleting ? -1 : 1) };
      });
    }, delay);
    return () => clearTimeout(t);
  }, [state, parts.length, reduce]);

  const shown = reduce ? hero.greetings[0] : parts.slice(0, state.count).join('');
  return (
    <motion.p
      className="hero__hello"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.15, duration: 0.6, ease: EASE }}
    >
      <span className="visually-hidden">Hello, I’m</span>
      <span aria-hidden="true">
        <span className="hero__greet" lang={['te', 'en', 'hi'][state.word]}>{shown}</span>
        <span className={`hero__caret${reduce ? ' is-still' : ''}`} />
        <span className="hero__im">, I’m</span>
      </span>
    </motion.p>
  );
}

export default function Prologue() {
  const ref = useChapterTracker('prologue');
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const nameY = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const photoY = useTransform(scrollYProgress, [0, 1], [0, 40]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const begin = () => {
    document.getElementById('education')?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  };

  return (
    <section id="prologue" ref={ref} className="hero">
      {/* The front cover of the book: the same hard cover and paper as every page after it. */}
      <motion.div
        className="hero__book"
        initial={reduce ? { opacity: 0 } : { opacity: 0, y: 28, rotateX: 10 }}
        animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0, rotateX: 0 }}
        transition={{ duration: 0.9, ease: EASE }}
      >
        <div className="hero__page">
          <div className="hero__glow" aria-hidden="true" />

          <div className="hero__inner">
            <div className="hero__top">
              <Greeting />
              <motion.p
                className="hero__series"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.6 }}
              >
                A storybook in five chapters
              </motion.p>
            </div>

            <div className="hero__stage">
              <motion.h1 className="hero__name" style={{ y: nameY }}>
                <span className="visually-hidden">{person.name}, Software Engineer</span>
                {person.first.toUpperCase().split('').map((ch, i) => (
                  <motion.span
                    key={i}
                    className="hero__letter"
                    aria-hidden="true"
                    initial={{ opacity: 0, y: '18%' }}
                    animate={{ opacity: 1, y: '0%' }}
                    transition={{ duration: 0.8, ease: EASE, delay: 0.2 + i * 0.06 }}
                  >
                    {ch}
                  </motion.span>
                ))}
              </motion.h1>

              <motion.div className="hero__portrait" style={{ y: photoY }}>
                <motion.img
                  src="/sathwik-cutout.webp"
                  alt={`Portrait of ${person.name}`}
                  width="1320"
                  height="1029"
                  initial={{ opacity: 0, y: 40, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 1, ease: EASE, delay: 0.55 }}
                />
              </motion.div>
            </div>

            <motion.div className="hero__bottom" style={{ opacity: fade }}>
              <motion.div
                className="hero__intro"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9, duration: 0.7, ease: EASE }}
              >
                <h2 className="hero__headline">{hero.headline}</h2>
                <p className="hero__text">{hero.intro}</p>
                <div className="hero__links">
                  <motion.button
                    type="button"
                    className="hero__begin"
                    onClick={begin}
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.97 }}
                  >
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H12v18H6.5A2.5 2.5 0 0 1 4 18.5zM12 3h5.5A2.5 2.5 0 0 1 20 5.5v13a2.5 2.5 0 0 1-2.5 2.5H12" /></svg>
                    Begin the story
                    <span className="hero__begin-arrow" aria-hidden="true">↓</span>
                  </motion.button>
                  <p className="hero__socials">
                    <a className="hero__social" href={person.linkedin} target="_blank" rel="noopener noreferrer">
                      LinkedIn<span className="visually-hidden"> (opens in a new tab)</span> <span aria-hidden="true">↗</span>
                    </a>
                    <a className="hero__social" href={person.github} target="_blank" rel="noopener noreferrer">
                      GitHub<span className="visually-hidden"> (opens in a new tab)</span> <span aria-hidden="true">↗</span>
                    </a>
                  </p>
                </div>
              </motion.div>

              <motion.aside
                className="hero__now"
                aria-label="Currently"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.05, duration: 0.7, ease: EASE }}
              >
                <p className="hero__now-kicker">
                  <span className="project-link__dot" aria-hidden="true" />
                  Currently <span aria-hidden="true">·</span> {hero.now.place}
                </p>
                <p className="hero__now-role">{hero.now.role}</p>
                <dl className="hero__stats">
                  {hero.stats.map((s) => (
                    <div key={s.k} className="hero__stat">
                      <dt>{s.k}</dt>
                      <dd>{s.v}</dd>
                    </div>
                  ))}
                </dl>
                <ul className="hero__stack" aria-label="Main tools">
                  {hero.stack.map((t) => <li key={t}>{t}</li>)}
                </ul>
                <AnimatePresence initial={false}>
                  {!open && (
                    <motion.button
                      key="tldr-btn"
                      id="tldr-trigger"
                      type="button"
                      layoutId="tldr"
                      className="hero__tldr"
                      onClick={() => setOpen(true)}
                      style={{ borderRadius: 14 }}
                    >
                      <motion.span layout="position">Skip to the short version</motion.span>
                      <span className="hero__tldr-arrow" aria-hidden="true">↗</span>
                    </motion.button>
                  )}
                </AnimatePresence>
              </motion.aside>
            </motion.div>
          </div>
        </div>
      </motion.div>

      <ShortVersion open={open} onClose={() => setOpen(false)} items={shortVersion} onBegin={() => { setOpen(false); setTimeout(begin, 350); }} />
    </section>
  );
}
