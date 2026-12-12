import { useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from 'framer-motion';
import { useStory } from '../context.jsx';
import { chapterById, person } from '../story.jsx';
import ThemeToggle from './ThemeToggle.jsx';

const NAV = [
  { id: 'education', label: 'Education' },
  { id: 'builds', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'toolbox', label: 'Skills' },
  { id: 'next', label: 'Contact' },
];

export default function TopBar() {
  const { chapter } = useStory();
  const { scrollY, scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });
  const [atTop, setAtTop] = useState(true);
  useMotionValueEvent(scrollY, 'change', (v) => setAtTop(v < 12));
  const ch = chapterById[chapter];
  const label = chapter === 'prologue' ? 'A storybook portfolio' : `Chapter ${ch.num} · ${ch.short}`;

  return (
    <header className={`topbar${atTop ? ' is-top' : ''}`} data-ch={chapter}>
      <div className="topbar__inner">
        <a href="#prologue" className="topbar__brand" aria-label="Sathwik Pedapati, back to the start">
          <span className="topbar__mono" aria-hidden="true">SP</span>
          <span className="topbar__name">Sathwik Pedapati</span>
        </a>

        <nav className="topbar__nav" aria-label="Sections">
          <div className="topbar__pills">
            {NAV.map((n) => {
              const active = chapter === n.id;
              return (
                <a key={n.id} href={`#${n.id}`} className={`topbar__link${active ? ' is-active' : ''}`} aria-current={active ? 'true' : undefined}>
                  {active && <motion.span layoutId="nav-pill" className="topbar__pill" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
                  <span>{n.label}</span>
                </a>
              );
            })}
            <span className="topbar__sep" aria-hidden="true" />
            <a className="topbar__link topbar__link--resume" href={person.resume} download>
              <span>Resume</span>
            </a>
          </div>
        </nav>

        <div className="topbar__chapter">
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
            >
              {label}
            </motion.span>
          </AnimatePresence>
        </div>

        <div className="topbar__actions">
          <ThemeToggle />
          <a className="topbar__cta" href="#next" aria-label="Get in touch">
            <span className="topbar__cta-text">Get in touch</span>
            <span className="topbar__cta-arrow" aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
      <motion.div className="topbar__progress" style={{ scaleX }} />
    </header>
  );
}
