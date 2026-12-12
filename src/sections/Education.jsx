import { motion } from 'framer-motion';
import { education } from '../story.jsx';
import StoryChapter from '../components/StoryChapter.jsx';
import { EducationScene } from '../components/Scenes.jsx';
import { onPage } from '../hooks.js';

const ICONS = {
  cap: <><path d="M2 9l10-5 10 5-10 5z" /><path d="M6 11v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5M22 9v6" /></>,
  book: <><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z" /><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5" /></>,
  school: <><path d="M3 21h18M5 21V10l7-5 7 5v11" /><path d="M10 21v-5h4v5" /></>,
};

/** The score sits in a round stamp that thumps onto the page. */
const stamp = {
  closed: { opacity: 0, scale: 1.8, rotate: -24 },
  open: { opacity: 1, scale: 1, rotate: -8, transition: { type: 'spring', stiffness: 260, damping: 15, delay: 0.25 } },
};

function Stage({ e }) {
  return (
    <motion.li className="erow" variants={onPage}>
      <p className="erow__when">{e.when}</p>
      <span className="prow__icon erow__icon" aria-hidden="true"><svg viewBox="0 0 24 24">{ICONS[e.icon]}</svg></span>
      <div className="erow__text">
        <h4 className="erow__title">{e.level}</h4>
        <p className="erow__place">{e.place}</p>
        {e.note && <p className="erow__note">{e.note}</p>}
      </div>
      <motion.p className="erow__score" variants={stamp}>
        <strong>{e.score}</strong>
        <span>{e.unit}</span>
      </motion.p>
    </motion.li>
  );
}

/** Chapter One: the story spread, then the report card over the next two pages. */
export default function Education() {
  const [college, ...school] = education.items;
  return (
    <StoryChapter
      id="education"
      Scene={EducationScene}
      intro={(
        <p className="edu__home">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></svg>
          From {education.hometown}
        </p>
      )}
      left={(
        <ol className="edu edu__list">
          <Stage e={college} />
        </ol>
      )}
      right={(
        <ol className="edu__list">
          {school.map((e) => <Stage key={e.level} e={e} />)}
        </ol>
      )}
    />
  );
}
