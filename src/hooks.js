import { useEffect, useState } from 'react';

export const EASE = [0.22, 1, 0.36, 1];

/** Something on a details page: it rises into place after its page has opened. */
export const onPage = {
  closed: { opacity: 0, y: 18 },
  open: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } },
};

/** True while the media query matches (e.g. phone-sized screens). */
export function useMediaQuery(query) {
  const [match, setMatch] = useState(() => typeof window !== 'undefined' && window.matchMedia(query).matches);
  useEffect(() => {
    const m = window.matchMedia(query);
    const update = () => setMatch(m.matches);
    update();
    m.addEventListener('change', update);
    return () => m.removeEventListener('change', update);
  }, [query]);
  return match;
}
