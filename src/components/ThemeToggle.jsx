import { motion } from 'framer-motion';
import { useStory } from '../context.jsx';

const OPTIONS = [
  {
    id: 'light',
    label: 'Light',
    icon: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></>,
  },
  {
    id: 'dark',
    label: 'Dark',
    icon: <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" />,
  },
];

/** Light / dark switch; the choice is remembered for the next visit. */
export default function ThemeToggle() {
  const { theme, setTheme } = useStory();
  return (
    <div className="theme-toggle" role="group" aria-label="Colour theme">
      {OPTIONS.map((o) => {
        const active = theme === o.id;
        return (
          <button
            key={o.id}
            type="button"
            aria-pressed={active}
            className={`theme-toggle__opt${active ? ' is-active' : ''}`}
            onClick={() => setTheme(o.id)}
          >
            {active && (
              <motion.span
                layoutId="theme-pill"
                className="theme-toggle__pill"
                transition={{ type: 'spring', stiffness: 500, damping: 38 }}
              />
            )}
            <svg className="theme-toggle__icon" viewBox="0 0 24 24" aria-hidden="true">{o.icon}</svg>
            <span className="theme-toggle__label">{o.label}</span>
          </button>
        );
      })}
    </div>
  );
}
