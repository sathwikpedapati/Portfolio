import { motion } from 'framer-motion';
import { toolbox } from '../story.jsx';
import StoryChapter from '../components/StoryChapter.jsx';
import { ToolsScene } from '../components/Scenes.jsx';
import { EASE, onPage } from '../hooks.js';

const ICONS = {
  screen: <><rect x="3" y="4" width="18" height="12" rx="2" /><path d="M8 20h8M12 16v4" /></>,
  server: <><rect x="4" y="3" width="16" height="7" rx="2" /><rect x="4" y="14" width="16" height="7" rx="2" /><path d="M8 6.5h.01M8 17.5h.01" /></>,
  database: <><ellipse cx="12" cy="5.5" rx="7" ry="2.5" /><path d="M5 5.5v13c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5v-13M5 12c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5" /></>,
  code: <path d="M8 7l-5 5 5 5M16 7l5 5-5 5M13.5 4l-3 16" />,
  wrench: <path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4z" />,
};

/** Each area rises onto the page, then its tools pop out one after another, like out of the box. */
const row = {
  closed: { opacity: 0, y: 18 },
  open: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE, staggerChildren: 0.05, delayChildren: 0.15 } },
};
const tile = {
  closed: { opacity: 0, scale: 0.6, y: 10 },
  open: { opacity: 1, scale: 1, y: 0, transition: { type: 'spring', stiffness: 320, damping: 18 } },
};

function Area({ g }) {
  return (
    <motion.li className="srow" variants={row}>
      <div className="prow__id">
        <span className="prow__icon" aria-hidden="true">
          <svg viewBox="0 0 24 24">{ICONS[g.icon]}</svg>
        </span>
        <div>
          <h4 className="srow__area">{g.area}</h4>
          <p className="prow__kind">{g.role}</p>
        </div>
      </div>
      <ul className="srow__items" aria-label={`${g.area} skills`}>
        {g.items.map(([name, kind]) => (
          <motion.li key={name} className="skill" variants={tile} whileHover={{ y: -3 }}>
            <span className="skill__name">{name}</span>
            <span className="skill__kind">{kind}</span>
          </motion.li>
        ))}
      </ul>
    </motion.li>
  );
}

/** Chapter Four: the story spread, then every skill over the next two pages, one group per area. */
export default function Toolbox() {
  return (
    <StoryChapter
      id="toolbox"
      Scene={ToolsScene}
      left={(
        <ol className="skills">
          {toolbox.slice(0, 2).map((g) => <Area key={g.id} g={g} />)}
        </ol>
      )}
      right={(
        <ol className="skills">
          {toolbox.slice(2).map((g) => <Area key={g.id} g={g} />)}
        </ol>
      )}
    />
  );
}
