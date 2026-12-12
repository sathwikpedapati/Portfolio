import { useRef, useState, useSyncExternalStore } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { useChapterTracker } from '../context.jsx';
import { CHAPTERS, chapterById } from '../story.jsx';
import { EASE, onPage, useMediaQuery } from '../hooks.js';
import { SplitWords } from './Motion.jsx';

/* ---------- "Read it to me": the browser's own speech, nothing is sent anywhere ---------- */
const speech = typeof window !== 'undefined' && 'speechSynthesis' in window ? window.speechSynthesis : null;
let reading = null; // { id, word } for the page being read aloud
const listeners = new Set();
const emit = () => listeners.forEach((l) => l());
const subscribe = (l) => { listeners.add(l); return () => listeners.delete(l); };
const getReading = () => reading;
const useReading = () => useSyncExternalStore(subscribe, getReading, getReading);

/** Where each word starts in the text, so the spoken word can be highlighted. */
const wordStarts = (words) => {
  let at = 0;
  return words.map((w) => { const s = at; at += w.length + 1; return s; });
};

function stopReading() {
  speech?.cancel();
  reading = null;
  emit();
}

function startReading(id, text) {
  if (!speech) return;
  speech.cancel();
  const starts = wordStarts(text.split(' '));
  const u = new SpeechSynthesisUtterance(text);
  u.rate = 0.92;
  reading = { id, word: -1 };
  emit();
  u.onboundary = (e) => {
    if ((e.name && e.name !== 'word') || reading?.id !== id) return;
    let i = starts.length - 1;
    while (i > 0 && starts[i] > e.charIndex) i -= 1;
    reading = { id, word: i };
    emit();
  };
  const done = () => { if (reading?.id === id) { reading = null; emit(); } };
  u.onend = done;
  u.onerror = done;
  speech.speak(u);
}

function ReadAloud({ id, text }) {
  const r = useReading();
  if (!speech) return null;
  const on = r?.id === id;
  return (
    <button
      type="button"
      className={`page__btn${on ? ' is-on' : ''}`}
      aria-pressed={on}
      onClick={() => (on ? stopReading() : startReading(id, text))}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        {on
          ? <rect x="7" y="7" width="10" height="10" rx="2" />
          : <><path d="M4 9.5h3.5L12 6v12l-4.5-3.5H4z" /><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11" /></>}
      </svg>
      {on ? 'Stop reading' : 'Read it to me'}
    </button>
  );
}

/* ---------- the story text: a drop cap, then the words drift in one by one ---------- */
const wordV = {
  closed: { opacity: 0, y: 8 },
  open: { opacity: 1, y: 0, transition: { duration: 0.45, ease: EASE } },
};

function StoryText({ id, text }) {
  const r = useReading();
  const active = r?.id === id ? r.word : -1;
  const words = text.split(' ');
  return (
    <motion.p
      className="story"
      variants={{ closed: {}, open: { transition: { staggerChildren: 0.014, delayChildren: 0.55 } } }}
    >
      <span className="visually-hidden">{text}</span>
      <motion.span
        className={`story__cap${active === 0 ? ' is-reading' : ''}`}
        aria-hidden="true"
        variants={{
          closed: { opacity: 0, scale: 0.4, rotate: -16 },
          open: { opacity: 1, scale: 1, rotate: 0, transition: { type: 'spring', stiffness: 220, damping: 14, delay: 0.45 } },
        }}
      >
        {words[0][0]}
      </motion.span>
      <span aria-hidden="true">
        {words.map((w, i) => (
          <motion.span key={i} className={`story__word${i === active ? ' is-reading' : ''}`} variants={wordV}>
            {i === 0 ? w.slice(1) : w}{i < words.length - 1 ? ' ' : ''}
          </motion.span>
        ))}
      </span>
    </motion.p>
  );
}

/* ---------- how a page opens ----------
   Every screen: the two pages unfold from the spine. Side by side on wide screens, the spine is
   upright (rotateY); stacked on phones and tablets, it runs across between them (rotateX).
   With reduced motion they only fade in. `items` staggers whatever sits on the page. */
/* Every way of opening ends at the same flat page and resets both turns, so switching between a
   phone and a wide screen (or rotating a phone) can never leave a page stuck half-turned. */
const FLAT = { opacity: 1, rotateX: 0, rotateY: 0, y: 0 };

function usePageVariants() {
  const phone = useMediaQuery('(max-width: 899px)');
  const reduce = useReducedMotion();
  return (side, items = false) => {
    const later = side === 'right';
    const kids = items ? { staggerChildren: 0.09, delayChildren: reduce ? 0 : later ? 0.55 : 0.45 } : {};
    if (reduce) return { closed: { ...FLAT, opacity: 0 }, open: { ...FLAT, transition: { duration: 0.4, ...kids } } };
    const closed = phone
      ? { ...FLAT, opacity: 0, rotateX: later ? -70 : 70 }
      : { ...FLAT, opacity: 0, rotateY: later ? -70 : 70 };
    const open = { ...FLAT, transition: { duration: phone ? 0.95 : 1.05, ease: EASE, delay: later ? (phone ? 0.12 : 0.1) : 0, ...kids } };
    return { closed, open };
  };
}

/** Each page turns on the edge it shares with the spine: the right or bottom edge of the first page,
    the left or top edge of the second. */
const SPINE = { left: { originX: 1, originY: 1 }, right: { originX: 0, originY: 0 } };

/** Page numbers run through the whole book: each chapter has a story spread, then a details spread. */
const firstFolio = (chapter) => (CHAPTERS.findIndex((c) => c.id === chapter.id) - 1) * 4 + 1;

/* ---------- the open book: picture on the left page, story on the right ---------- */
export function Spread({ chapter, Scene }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.25 });
  const [run, setRun] = useState(0);
  const page = usePageVariants();
  const index = CHAPTERS.findIndex((c) => c.id === chapter.id);
  const next = CHAPTERS[index + 1];
  const folio = firstFolio(chapter);

  return (
    <motion.div
      ref={ref}
      className="spread"
      initial="closed"
      whileInView="open"
      viewport={{ once: true, amount: 0.25 }}
    >
      <motion.figure className="page page--left page--art" variants={page('left')} style={SPINE.left}>
        <div className="page__scene">
          {inView && <Scene key={run} />}
        </div>
        <figcaption className="page__foot">
          <span className="page__folio" aria-hidden="true">{folio}</span>
          <span className="page__caption">{chapter.caption}</span>
          <button type="button" className="page__replay" onClick={() => setRun((n) => n + 1)}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12a8 8 0 1 0 2.6-5.9M4 4v4.5h4.5" /></svg>
            Play again<span className="visually-hidden"> (the picture for chapter {chapter.word})</span>
          </button>
        </figcaption>
      </motion.figure>

      <motion.div className="page page--right page--text" variants={page('right')} style={SPINE.right}>
        <p className="page__chapter">
          <em>Chapter {chapter.word}</em>
          <span>{chapter.short} · {chapter.when}</span>
        </p>
        <SplitWords text={chapter.title} className="page__title" accent={chapter.accent} />
        <StoryText id={chapter.id} text={chapter.story} />
        <div className="page__tools">
          <ReadAloud id={chapter.id} text={chapter.story} />
          {next && (
            <a className="page__turn" href={`#${next.id}`}>
              Turn the page<span className="visually-hidden">: chapter {next.word}, {next.title}</span>
              <span className="page__turn-arrow" aria-hidden="true">→</span>
            </a>
          )}
        </div>
        <span className="page__folio page__folio--right" aria-hidden="true">{folio + 1}</span>
      </motion.div>
    </motion.div>
  );
}

/* ---------- the next two pages of the chapter: the details, on paper like the story ---------- */
export function DetailPages({ chapter, intro, left, right, overlay, className = '' }) {
  const page = usePageVariants();
  const folio = firstFolio(chapter) + 2;
  return (
    <motion.div
      className={`spread spread--more ${className}`}
      initial="closed"
      whileInView="open"
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
    >
      <motion.div className="page page--left page--more" variants={page('left', true)} style={SPINE.left}>
        <motion.header className="page__head" variants={onPage}>
          <p className="page__chapter">
            <em>Chapter {chapter.word}, continued</em>
            <span>{chapter.details}</span>
          </p>
          <h3 className="page__title page__title--more">{chapter.more}</h3>
          {intro}
        </motion.header>
        {left}
        <span className="page__folio page__folio--left" aria-hidden="true">{folio}</span>
      </motion.div>

      <motion.div className="page page--right page--more" variants={page('right', true)} style={SPINE.right}>
        <motion.p className="page__running" aria-hidden="true" variants={onPage}>{chapter.title}</motion.p>
        {right}
        <span className="page__folio page__folio--right" aria-hidden="true">{folio + 1}</span>
      </motion.div>
      {overlay}
    </motion.div>
  );
}

/** One chapter of the book: the story spread, then the details spread after it. */
export default function StoryChapter({ id, Scene, className = '', intro, left, right, overlay, moreClass, children, after }) {
  const ref = useChapterTracker(id);
  const chapter = chapterById[id];
  return (
    <section id={id} ref={ref} className={`chapter ${className}`}>
      <div className="container">
        <Spread chapter={chapter} Scene={Scene} />
        {(left || right) && <DetailPages chapter={chapter} intro={intro} left={left} right={right} overlay={overlay} className={moreClass} />}
        {children}
      </div>
      {after}
    </section>
  );
}
