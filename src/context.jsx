import { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { useInView } from 'framer-motion';

const StoryContext = createContext(null);
const THEME_COLOR = { light: '#F7F3EA', dark: '#16151A' };

// index.html sets data-theme before first paint (saved choice, else the system setting).
function initialTheme() {
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
}

export function StoryProvider({ children }) {
  const [theme, setThemeState] = useState(initialTheme);
  const [chapter, setChapter] = useState('prologue');

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLOR[theme]);
  }, [theme]);

  const value = useMemo(() => ({
    theme,
    setTheme(next) {
      setThemeState(next);
      try { localStorage.setItem('theme', next); } catch { /* storage unavailable */ }
    },
    chapter,
    setChapter,
  }), [theme, chapter]);

  return <StoryContext.Provider value={value}>{children}</StoryContext.Provider>;
}

export function useStory() {
  return useContext(StoryContext);
}

/** Marks a section as the current chapter while it crosses the middle of the screen. */
export function useChapterTracker(id) {
  const ref = useRef(null);
  const { setChapter } = useStory();
  const inView = useInView(ref, { margin: '-50% 0px -50% 0px' });
  useEffect(() => {
    if (inView) setChapter(id);
  }, [inView, id, setChapter]);
  return ref;
}
