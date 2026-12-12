import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { person, projects } from '../story.jsx';
import StoryChapter from '../components/StoryChapter.jsx';
import TechNote from '../components/TechNote.jsx';
import { BuildsScene } from '../components/Scenes.jsx';
import { PROJECT_ICONS } from '../components/icons.jsx';
import { onPage, useMediaQuery } from '../hooks.js';

/** Two apps on every spread: one on the left page, one on the right. */
const SHEETS = [];
for (let i = 0; i < projects.length; i += 2) SHEETS.push(projects.slice(i, i + 2));
const LAST = SHEETS.length - 1;
const sheetOf = (id) => Math.floor(projects.findIndex((p) => p.id === id) / 2);
const range = (s) => {
  const a = s * 2 + 1;
  const b = Math.min(a + 1, projects.length);
  return a === b ? `App ${a} of ${projects.length}` : `Apps ${a}–${b} of ${projects.length}`;
};

function ProjectLinks({ name, links }) {
  return (
    <div className="project-links">
      {links.live && (
        <a className="project-link project-link--live" href={links.live} target="_blank" rel="noopener noreferrer">
          <span className="project-link__dot" aria-hidden="true" />
          Try it live<span className="visually-hidden">: {name} (opens in a new tab)</span>
          <span aria-hidden="true">↗</span>
        </a>
      )}
      {links.code && (
        <a className="project-link" href={links.code} target="_blank" rel="noopener noreferrer">
          Source code<span className="visually-hidden">: {name} on GitHub (opens in a new tab)</span>
          <span aria-hidden="true">↗</span>
        </a>
      )}
    </div>
  );
}

function Project({ p }) {
  const n = projects.indexOf(p) + 1;
  return (
    <motion.article id={`project-${p.id}`} className="prow" variants={onPage}>
      <div className="prow__head">
        <motion.span
          className="prow__icon"
          aria-hidden="true"
          whileHover={{ rotate: -10, scale: 1.08 }}
          transition={{ type: 'spring', stiffness: 400, damping: 12 }}
        >
          <svg viewBox="0 0 24 24">{PROJECT_ICONS[p.icon]}</svg>
        </motion.span>
        <div className="prow__name">
          <h4 className="prow__title">{p.title}</h4>
          <p className="prow__kind">{p.kind}</p>
        </div>
        <span className="prow__num" aria-hidden="true">No. {n}</span>
      </div>
      <p className="prow__text">{p.text}</p>
      <TechNote>{p.tech}</TechNote>
      <p className="prow__highlight">{p.highlight}</p>
      <ul className="chips" aria-label={`Tools used in ${p.title}`}>
        {p.stack.map((s) => <li key={s} className="chip">{s}</li>)}
      </ul>
      {p.links && <ProjectLinks name={p.title} links={p.links} />}
    </motion.article>
  );
}

/** The page after the seventh app: the end of the shelf. */
function ShelfEnd() {
  return (
    <motion.div className="shelf-end" variants={onPage}>
      <svg className="shelf-end__stars" viewBox="0 0 120 60" aria-hidden="true">
        <path d="M30 8l4.5 9.5 10.5 1.3-7.7 7.2 2 10.4L30 31.3l-9.3 5.1 2-10.4-7.7-7.2 10.5-1.3z" />
        <path d="M60 2l5.6 11.8 13 1.6-9.6 9 2.5 12.8L60 30.9l-11.5 6.3 2.5-12.8-9.6-9 13-1.6z" />
        <path d="M90 8l4.5 9.5 10.5 1.3-7.7 7.2 2 10.4L90 31.3l-9.3 5.1 2-10.4-7.7-7.2 10.5-1.3z" />
      </svg>
      <p className="shelf-end__title">That’s all seven apps!</p>
      <p className="shelf-end__text">Every one is on GitHub, with its source code.</p>
      <div className="shelf-end__links">
        <a className="project-link" href={person.github} target="_blank" rel="noopener noreferrer">
          All the code on GitHub<span className="visually-hidden"> (opens in a new tab)</span> <span aria-hidden="true">↗</span>
        </a>
        <a className="page__turn" href="#experience">
          On to Chapter Three <span className="page__turn-arrow" aria-hidden="true">→</span>
        </a>
      </div>
    </motion.div>
  );
}

/** Chapter Two: the story spread, then a flip-book of the seven apps, two to a spread. */
export default function ProjectIndex() {
  const [sheet, setSheet] = useState(0);
  const [turn, setTurn] = useState(null); // { id, dir } while a page is turning
  const phone = useMediaQuery('(max-width: 899px)');
  const reduce = useReducedMotion();

  // Desktop turns a paper leaf over the spine; phones and reduced motion just swap the pages.
  const leafy = !phone && !reduce;
  const go = (to) => {
    if (to === sheet || to < 0 || to > LAST) return;
    if (leafy) setTurn((t) => ({ id: (t?.id ?? 0) + 1, dir: to > sheet ? 1 : -1 }));
    setSheet(to);
  };

  // Tapping an app in the picture turns the book to its page.
  useEffect(() => {
    const open = (e) => go(sheetOf(e.detail));
    window.addEventListener('open-project', open);
    return () => window.removeEventListener('open-project', open);
  });

  const stack = (side) => (
    <div className="flip__stack">
      {SHEETS.map((pair, s) => {
        const p = side === 'left' ? pair[0] : pair[1];
        const active = s === sheet;
        return (
          <div key={s} className={`flip__sheet${active ? ' is-active' : ''}`} aria-hidden={!active} inert={!active}>
            {p ? <Project p={p} /> : <ShelfEnd />}
          </div>
        );
      })}
    </div>
  );

  const showLeaf = turn && leafy;
  const leaf = (
    <AnimatePresence>
      {showLeaf && (
        <motion.div
          key={turn.id}
          className={`flip__leaf flip__leaf--${turn.dir > 0 ? 'next' : 'back'}`}
          aria-hidden="true"
          style={{ originX: turn.dir > 0 ? 0 : 1 }}
          initial={{ rotateY: 0, opacity: 1 }}
          animate={{ rotateY: turn.dir > 0 ? -180 : 180 }}
          exit={{ opacity: 0, transition: { duration: 0.15 } }}
          transition={{ duration: 0.9, ease: [0.45, 0, 0.2, 1] }}
          onAnimationComplete={() => setTurn(null)}
        />
      )}
    </AnimatePresence>
  );

  return (
    <StoryChapter
      id="builds"
      Scene={BuildsScene}
      moreClass={`flip${turn ? ` is-turning dir-${turn.dir > 0 ? 'next' : 'back'}` : ''}`}
      left={stack('left')}
      right={stack('right')}
      overlay={leaf}
    >
      <nav className="flip__nav" aria-label="Turn the pages of the app book">
        <button type="button" className="flip__btn" onClick={() => go(sheet - 1)} disabled={sheet === 0}>
          <span aria-hidden="true">←</span> Back
        </button>
        <div className="flip__dots">
          {SHEETS.map((pair, s) => (
            <button
              key={s}
              type="button"
              className={`flip__dot${s === sheet ? ' is-on' : ''}`}
              aria-current={s === sheet ? 'page' : undefined}
              onClick={() => go(s)}
            >
              {pair.map((p) => (
                <svg key={p.id} viewBox="0 0 24 24" aria-hidden="true">{PROJECT_ICONS[p.icon]}</svg>
              ))}
              <span className="visually-hidden">{pair.map((p) => p.title).join(' and ')}</span>
            </button>
          ))}
        </div>
        <button type="button" className="flip__btn flip__btn--next" onClick={() => go(sheet + 1)} disabled={sheet === LAST}>
          Turn the page <span aria-hidden="true">→</span>
        </button>
        <p className="flip__count" aria-live="polite">{range(sheet)}</p>
      </nav>
    </StoryChapter>
  );
}
