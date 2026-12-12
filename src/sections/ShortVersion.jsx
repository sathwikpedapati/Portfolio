import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { person } from '../story.jsx';

/** The 20-second version, for readers in a hurry. Morphs out of its button. */
export default function ShortVersion({ open, onClose, items, onBegin }) {
  const closeRef = useRef(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (!open) return undefined;
    const prev = document.activeElement;
    const t = setTimeout(() => closeRef.current?.focus(), 50);
    const onKey = (e) => { if (e.key === 'Escape') onCloseRef.current(); };
    document.addEventListener('keydown', onKey);
    document.documentElement.classList.add('is-locked');
    return () => {
      clearTimeout(t);
      document.removeEventListener('keydown', onKey);
      document.documentElement.classList.remove('is-locked');
      const back = prev instanceof HTMLElement && prev.isConnected && prev !== document.body ? prev : null;
      // Wait for the card to morph back into its button before moving focus there.
      setTimeout(() => (back ?? document.getElementById('tldr-trigger'))?.focus({ preventScroll: true }), 650);
    };
  }, [open]);

  // Portal to <body> so the dialog sits above the fixed top bar.
  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          className="modal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { delay: 0.1 } }}
          onClick={onClose}
        >
          <motion.div
            layoutId="tldr"
            className="modal__card"
            role="dialog"
            aria-modal="true"
            aria-labelledby="tldr-title"
            onClick={(e) => e.stopPropagation()}
            style={{ borderRadius: 28 }}
            transition={{ type: 'spring', stiffness: 260, damping: 30 }}
          >
            {/* The cover grows out of the button, then the paper page appears inside it. */}
            <motion.div
              className="modal__paper"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { delay: 0.15, duration: 0.25 } }}
              exit={{ opacity: 0, transition: { duration: 0.1 } }}
            >
              <div className="modal__head">
                <img className="modal__photo" src={person.photo} alt={`Portrait of ${person.name}`} width="200" height="200" />
                <div className="modal__who">
                  <p className="modal__kicker">The short version</p>
                  <h2 id="tldr-title" className="modal__title">{person.name}</h2>
                  <p className="modal__role">Software Engineer · Full-stack web &amp; Android</p>
                </div>
                <button ref={closeRef} type="button" className="icon-btn" onClick={onClose} aria-label="Close the short version">
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
                </button>
              </div>
              <dl className="tldr">
                {items.map((it, i) => (
                  <motion.div
                    key={it.k}
                    className="tldr__row"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 + i * 0.06 }}
                  >
                    <dt>{it.k}</dt>
                    <dd>
                      {Array.isArray(it.v) ? (
                        <ul className="tldr__list">
                          {it.v.map(([name, note]) => <li key={name}><b>{name}</b> · {note}</li>)}
                        </ul>
                      ) : it.v}
                    </dd>
                  </motion.div>
                ))}
              </dl>
              <div className="modal__actions">
                <a className="btn btn--primary btn--sm" href={`mailto:${person.email}`}>Email Sathwik</a>
                <a className="btn btn--ghost btn--sm" href={person.resume} download>Download resume</a>
                <button type="button" className="btn btn--link btn--sm" onClick={onBegin}>Or read the full story ↓</button>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
