import { useEffect, useRef } from 'react';
import { animate, motion, useMotionValue, useReducedMotion, useTransform } from 'framer-motion';
import { EASE } from '../hooks.js';
import { projects } from '../story.jsx';
import { PROJECT_ICONS } from './icons.jsx';

/*
 * The storybook pictures, one per chapter. Each one plays when its page opens
 * (and again with "Play again"). Colours come from CSS variables, so the dark
 * theme turns every scene into night: moon, stars and lit windows.
 * Entrances use Framer Motion; the gentle loops (clouds, waves, twinkles) are CSS.
 */

const fill = (v) => ({ style: { fill: `var(--${v})` } });
const spring = (delay = 0, stiffness = 260, damping = 15) => ({ type: 'spring', stiffness, damping, delay });

function Pop({ delay = 0, children, origin }) {
  return (
    <motion.g
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={spring(delay)}
      style={origin === 'bottom' ? { originY: 1 } : undefined}
    >
      {children}
    </motion.g>
  );
}

function Draw({ delay = 0, duration = 1, ...rest }) {
  return (
    <motion.path
      initial={{ pathLength: 0 }}
      animate={{ pathLength: 1 }}
      transition={{ delay, duration, ease: 'easeInOut' }}
      fill="none"
      strokeLinecap="round"
      {...rest}
    />
  );
}

function Svg({ children }) {
  return (
    <svg className="scene" viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      {children}
    </svg>
  );
}

/** Moves its children along a path (a little traveller, a paper plane). */
function Traveller({ pathRef, delay = 0, duration = 2, turn = false, children }) {
  const reduce = useReducedMotion();
  const p = useMotionValue(0);
  const at = (v, d = 0) => {
    const el = pathRef.current;
    if (!el) return { x: -100, y: -100 };
    const len = el.getTotalLength();
    return el.getPointAtLength(Math.min(len, Math.max(0, v * len + d)));
  };
  const x = useTransform(p, (v) => at(v).x);
  const y = useTransform(p, (v) => at(v).y);
  const rotate = useTransform(p, (v) => {
    const a = at(v, -2);
    const b = at(v, 2);
    return (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI;
  });
  useEffect(() => {
    if (reduce) { p.set(1); return undefined; }
    const c = animate(p, 1, { delay, duration, ease: 'easeInOut' });
    return () => c.stop();
  }, [p, delay, duration, reduce]);
  return <motion.g style={{ x, y, rotate: turn ? rotate : 0 }}>{children}</motion.g>;
}

/* ---------- shared scenery ---------- */
const STARS = [[30, 30, 1.4], [96, 54, 1], [142, 24, 1.6], [210, 46, 1.1], [252, 18, 1.3], [292, 60, 1], [352, 30, 1.5], [384, 76, 1], [62, 112, 1], [182, 98, 1.2], [372, 132, 1.1], [124, 142, 0.9]];

function Sky({ id }) {
  return (
    <>
      <defs>
        <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" style={{ stopColor: 'var(--sky-a)' }} />
          <stop offset="1" style={{ stopColor: 'var(--sky-b)' }} />
        </linearGradient>
      </defs>
      <rect width="400" height="400" fill={`url(#${id}-sky)`} />
      <g className="s-stars" style={{ opacity: 'var(--star-op)' }}>
        {STARS.map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} style={{ animationDelay: `${(i % 5) * 0.6}s` }} />)}
      </g>
    </>
  );
}

function Room({ id }) {
  return (
    <>
      <defs>
        <radialGradient id={`${id}-glow`} cx="50%" cy="62%" r="58%">
          <stop offset="0" style={{ stopColor: 'var(--accent)', stopOpacity: 0.26 }} />
          <stop offset="1" style={{ stopColor: 'var(--accent)', stopOpacity: 0 }} />
        </radialGradient>
        <pattern id={`${id}-dots`} width="22" height="22" patternUnits="userSpaceOnUse">
          <circle cx="11" cy="11" r="1.5" style={{ fill: 'var(--ink)' }} opacity="0.07" />
        </pattern>
      </defs>
      <rect width="400" height="400" {...fill('room')} />
      <rect width="400" height="330" fill={`url(#${id}-dots)`} />
      <rect width="400" height="400" fill={`url(#${id}-glow)`} className="s-glow" />
    </>
  );
}

/** Sun by day; with the dark theme it becomes the moon (craters show, rays hide). */
function Sun({ cx, cy, r = 22, delay = 0.2 }) {
  const rays = Array.from({ length: 12 }, (_, i) => {
    const a = (i * Math.PI) / 6;
    return [cx + Math.cos(a) * (r + 7), cy + Math.sin(a) * (r + 7), cx + Math.cos(a) * (r + 14), cy + Math.sin(a) * (r + 14)];
  });
  return (
    <motion.g initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 1.2, ease: EASE, delay }}>
      <g className="s-spin" style={{ transformOrigin: `${cx}px ${cy}px`, opacity: 'calc(1 - var(--star-op))' }}>
        {rays.map(([x1, y1, x2, y2], i) => (
          <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} style={{ stroke: 'var(--sun)' }} strokeWidth="3" strokeLinecap="round" />
        ))}
      </g>
      <circle cx={cx} cy={cy} r={r} {...fill('sun')} />
      <g style={{ opacity: 'calc(var(--star-op) * 0.16)' }} fill="#000">
        <circle cx={cx - r * 0.3} cy={cy - r * 0.25} r={r * 0.22} />
        <circle cx={cx + r * 0.35} cy={cy + r * 0.2} r={r * 0.15} />
        <circle cx={cx - r * 0.05} cy={cy + r * 0.48} r={r * 0.1} />
      </g>
    </motion.g>
  );
}

function Cloud({ x, y, s = 1, slow = false }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g className={`s-drift${slow ? ' is-slow' : ''}`} {...fill('cloud')}>
        <circle cx="18" cy="20" r="12" />
        <circle cx="36" cy="12" r="15" />
        <circle cx="54" cy="20" r="11" />
        <rect x="6" y="18" width="60" height="14" rx="7" />
      </g>
    </g>
  );
}

function Tree({ x, y, s = 1, delay = 0 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Pop delay={delay} origin="bottom">
        <rect x="-2.5" y="-14" width="5" height="14" rx="2" {...fill('trunk')} />
        <circle cx="0" cy="-23" r="12" {...fill('tree')} />
        <circle cx="4" cy="-27" r="6" {...fill('tree-b')} />
      </Pop>
    </g>
  );
}

function Tag({ x, y, text, delay = 0, accent = false, size = 12 }) {
  const w = Math.round(text.length * size * 0.56 + 22);
  return (
    <Pop delay={delay}>
      <g className={`s-tag${accent ? ' is-accent' : ''}`}>
        <rect x={x - w / 2} y={y - 11} width={w} height="22" rx="11" />
        <text x={x} y={y + 4.2} textAnchor="middle" fontSize={size}>{text}</text>
      </g>
    </Pop>
  );
}

function Sparkles({ points }) {
  return points.map(([x, y, s = 1], i) => (
    <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
      <path
        className="s-twinkle"
        style={{ animationDelay: `${i * 0.45}s`, fill: 'var(--sun)' }}
        d="M0 -9 C1 -2 2 -1 9 0 C2 1 1 2 0 9 C-1 2 -2 1 -9 0 C-2 -1 -1 -2 0 -9Z"
      />
    </g>
  ));
}

/* =========================================================
   Chapter 1: the road from home to school to college
   ========================================================= */
function House({ x, y, delay }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <Pop delay={delay} origin="bottom">
        <rect x="8" y="-46" width="7" height="14" {...fill('roof')} />
        <rect x="-20" y="-26" width="40" height="26" {...fill('wall')} />
        <path d="M-26 -24 L0 -48 L26 -24Z" {...fill('roof')} />
        <rect x="-5" y="-14" width="10" height="14" rx="1.5" {...fill('door')} />
        <rect x="-16" y="-20" width="8" height="8" rx="1" {...fill('glass')} />
        <rect x="8" y="-20" width="8" height="8" rx="1" {...fill('glass')} />
      </Pop>
    </g>
  );
}

function School({ x, y, delay }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <Pop delay={delay} origin="bottom">
        <line x1="0" y1="-52" x2="0" y2="-68" style={{ stroke: 'var(--door)' }} strokeWidth="2" />
        <path className="s-flag" d="M0 -68 L14 -63.5 L0 -59Z" {...fill('roof')} />
        <rect x="-30" y="-34" width="60" height="34" {...fill('wall')} />
        <path d="M-35 -32 L0 -52 L35 -32Z" {...fill('roof')} />
        <circle cx="0" cy="-40" r="5" {...fill('wall')} />
        <path d="M0 -43 V-40 H2.5" style={{ stroke: 'var(--door)' }} strokeWidth="1.3" fill="none" strokeLinecap="round" />
        <rect x="-6" y="-16" width="12" height="16" rx="1.5" {...fill('door')} />
        {[-24, -15, 9, 18].map((wx) => <rect key={wx} x={wx} y="-26" width="6" height="8" rx="1" {...fill('glass')} />)}
      </Pop>
    </g>
  );
}

function College({ x, y, delay }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <Pop delay={delay} origin="bottom">
        <rect x="-41" y="-4" width="82" height="6" rx="1" {...fill('wall-b')} />
        <rect x="-36" y="-44" width="72" height="40" {...fill('wall')} />
        <path d="M-43 -43 L0 -67 L43 -43Z" {...fill('roof')} />
        <rect x="-39" y="-47" width="78" height="5" rx="1" {...fill('wall-b')} />
        {[-29, -16, 10, 23].map((cx) => <rect key={cx} x={cx} y="-41" width="6" height="37" {...fill('wall-b')} />)}
        <rect x="-5.5" y="-22" width="11" height="18" rx="5.5" {...fill('door')} />
        <circle cx="0" cy="-54" r="4" {...fill('wall')} />
      </Pop>
    </g>
  );
}

function Cap({ x, y, delay }) {
  return (
    <motion.g initial={{ y: 70, opacity: 0, rotate: -40 }} animate={{ y: 0, opacity: 1, rotate: 0 }} transition={spring(delay, 110, 9)}>
      <g className="s-bob">
        <path d={`M${x - 11} ${y + 3} v8 q11 6 22 0 v-8`} {...fill('cap')} />
        <path d={`M${x - 21} ${y} L${x} ${y - 9} L${x + 21} ${y} L${x} ${y + 9}Z`} {...fill('cap')} />
        <path d={`M${x} ${y} L${x + 15} ${y + 4} V${y + 15}`} style={{ stroke: 'var(--sun)' }} strokeWidth="2" fill="none" strokeLinecap="round" />
        <circle cx={x + 15} cy={y + 17} r="2.6" {...fill('sun')} />
      </g>
    </motion.g>
  );
}

export function EducationScene() {
  const road = useRef(null);
  return (
    <Svg>
      <Sky id="edu" />
      <Sun cx={70} cy={78} />
      <Cloud x={150} y={50} s={0.9} />
      <Cloud x={262} y={38} s={0.65} slow />
      <path {...fill('hill-a')} d="M0 238 C70 205 130 214 200 232 S330 200 400 214 V400 H0Z" />
      <path {...fill('hill-b')} d="M0 292 C90 256 170 268 240 286 S350 262 400 270 V400 H0Z" />
      <path {...fill('hill-c')} d="M0 340 C110 322 260 326 400 338 V400 H0Z" />
      <Tree x={28} y={320} delay={0.3} />
      <Tree x={130} y={300} s={0.8} delay={0.4} />
      <Tree x={252} y={306} s={0.9} delay={0.5} />
      <Tree x={372} y={254} s={0.85} delay={0.6} />
      <Tree x={350} y={338} s={1.1} delay={0.65} />
      <Draw ref={road} d="M78 326 C120 322 150 306 190 292 S262 262 316 236" style={{ stroke: 'var(--road)' }} strokeWidth="9" delay={0.5} duration={1.8} />
      <House x={78} y={326} delay={0.2} />
      <School x={190} y={292} delay={0.9} />
      <College x={318} y={236} delay={1.5} />
      <Traveller pathRef={road} delay={0.7} duration={2.3}>
        <circle r="10" className="s-pulse" style={{ fill: 'var(--accent)' }} />
        <circle r="5.5" style={{ fill: 'var(--accent)', stroke: 'var(--tag-bg)' }} strokeWidth="2" />
      </Traveller>
      <Tag x={96} y={256} text="Home · Chodavaram" delay={0.5} />
      <Tag x={190} y={206} text="School · 96%" delay={1.15} />
      <Tag x={298} y={120} text="College · CGPA 8.74" delay={1.9} accent />
      <Cap x={318} y={150} delay={2.2} />
    </Svg>
  );
}

/* =========================================================
   Chapter 2: seven apps fly out of the laptop
   ========================================================= */
const APP_SPOTS = [[72, 108], [157, 88], [243, 88], [328, 108], [115, 180], [200, 166], [285, 180]];

/** Where an element sits once its page has opened: offsetTop ignores the fold-open transforms. */
const layoutTop = (el) => {
  let y = 0;
  for (let n = el; n; n = n.offsetParent) y += n.offsetTop;
  return y;
};

/** Turn the flip-book to that app's page, scroll its title to just under the top bar, then light it up. */
function jumpToProject(id, reduce) {
  window.dispatchEvent(new CustomEvent('open-project', { detail: id }));
  requestAnimationFrame(() => {
    const el = document.getElementById(`project-${id}`);
    if (!el) return;
    const bar = document.querySelector('.topbar')?.offsetHeight ?? 64;
    window.scrollTo({ top: layoutTop(el) - bar - 16, behavior: reduce ? 'auto' : 'smooth' });
    el.classList.remove('is-flash');
    setTimeout(() => {
      void el.offsetWidth; // restart the highlight
      el.classList.add('is-flash');
    }, reduce ? 0 : 650);
  });
}

export function BuildsScene() {
  const reduce = useReducedMotion();
  const lines = [[153, 252, 196, 'var(--accent)'], [159, 263, 230, '#7DD3A8'], [159, 274, 212, '#8EC5FF'], [153, 285, 222, 'var(--accent)'], [159, 296, 198, '#7DD3A8']];
  return (
    <Svg>
      <Room id="builds" />
      <Sparkles points={[[34, 52], [366, 50, 0.8], [200, 30, 0.7], [30, 236, 0.7], [372, 236, 0.9]]} />

      {/* desk */}
      <rect y="318" width="400" height="14" {...fill('wood')} />
      <rect y="332" width="400" height="68" {...fill('wood-b')} />

      {/* plant */}
      <Pop delay={0.2} origin="bottom">
        <path d="M70 300 C58 292 54 278 58 266 C68 274 72 288 70 300Z" {...fill('tree')} />
        <path d="M70 300 C80 290 86 278 84 264 C74 272 70 286 70 300Z" {...fill('tree-b')} />
        <path d="M70 300 C64 294 50 292 44 284 C56 282 66 290 70 300Z" {...fill('tree-b')} />
        <path d="M58 298 H82 L78 318 H62Z" {...fill('roof')} />
      </Pop>

      {/* mug with steam */}
      <Pop delay={0.3} origin="bottom">
        <rect x="314" y="296" width="22" height="22" rx="4" {...fill('roof')} />
        <path d="M336 301 q9 0 9 7 t-9 7" fill="none" style={{ stroke: 'var(--roof)' }} strokeWidth="3" />
      </Pop>
      <path className="s-steam" d="M321 290 q-4 -6 0 -12 t0 -12" fill="none" style={{ stroke: 'var(--muted)' }} strokeWidth="2" strokeLinecap="round" />
      <path className="s-steam is-late" d="M330 290 q-4 -6 0 -12 t0 -12" fill="none" style={{ stroke: 'var(--muted)' }} strokeWidth="2" strokeLinecap="round" />

      {/* laptop, typing code */}
      <motion.g initial={{ y: 24, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.7, ease: EASE, delay: 0.15 }}>
        <rect x="146" y="236" width="108" height="72" rx="7" {...fill('metal')} />
        <rect x="152" y="242" width="96" height="60" rx="3" {...fill('screen')} />
        {lines.map(([x1, y, x2, color], i) => (
          <Draw key={i} d={`M${x1} ${y} H${x2}`} style={{ stroke: color }} strokeWidth="3.5" delay={0.5 + i * 0.16} duration={0.3} />
        ))}
        <path d="M130 308 H270 L286 318 H114Z" {...fill('metal-b')} />
        <rect x="186" y="310.5" width="28" height="3.5" rx="1.75" {...fill('metal')} />
      </motion.g>

      {/* the seven apps */}
      {projects.map((p, i) => {
        const [x, y] = APP_SPOTS[i];
        return (
          <motion.g
            key={p.id}
            className="s-app"
            initial={{ x: 200 - x, y: 272 - y, scale: 0, opacity: 0 }}
            animate={{ x: 0, y: 0, scale: 1, opacity: 1 }}
            transition={spring(1.25 + i * 0.12, 170, 14)}
            whileHover={{ scale: 1.12 }}
            whileTap={{ scale: 0.92 }}
            onClick={() => jumpToProject(p.id, reduce)}
          >
            <g className="s-bob" style={{ animationDelay: `${i * 0.35}s` }}>
              <circle cx={x} cy={y} r="22" className="s-app__disc" />
              <g transform={`translate(${x - 12} ${y - 12})`} className="s-app__icon">{PROJECT_ICONS[p.icon]}</g>
              <text x={x} y={y + 35} textAnchor="middle" className="s-app__label">{p.title}</text>
            </g>
          </motion.g>
        );
      })}
    </Svg>
  );
}

/* =========================================================
   Chapter 3: Visakhapatnam, the city by the sea, and Revidd
   ========================================================= */
const BUILDINGS = [
  { x: 22, w: 36, h: 72 }, { x: 62, w: 30, h: 110 }, { x: 96, w: 44, h: 62 },
  { x: 264, w: 32, h: 92 }, { x: 300, w: 42, h: 70 }, { x: 346, w: 34, h: 112 },
];

function Windows({ x, y, w, h, gap = 10, row = 14 }) {
  const cols = Math.max(1, Math.floor((w - 8) / gap));
  const rows = Math.max(1, Math.floor((h - 14) / row));
  const gx = (w - (cols * gap - 4)) / 2;
  const out = [];
  for (let r = 0; r < rows; r += 1) {
    for (let c = 0; c < cols; c += 1) {
      const dim = (c * 7 + r * 3 + Math.round(x)) % 5 === 0;
      out.push(<rect key={`${r}-${c}`} x={x + gx + c * gap} y={y + 10 + r * row} width="6" height="8" rx="1" {...fill('glass')} opacity={dim ? 0.35 : 1} />);
    }
  }
  return out;
}

function Building({ x, w, h, delay, tone }) {
  return (
    <motion.g initial={{ scaleY: 0 }} animate={{ scaleY: 1 }} transition={{ duration: 0.8, ease: EASE, delay }} style={{ originY: 1 }}>
      <rect x={x} y={300 - h} width={w} height={h} rx="2" {...fill(tone)} />
      <Windows x={x} y={300 - h} w={w} h={h} />
    </motion.g>
  );
}

const wave = (y) => {
  let d = `M-20 ${y}`;
  for (let i = 0; i < 22; i += 1) d += ' q5 -4 10 0 t10 0';
  return d;
};

export function WorkScene() {
  const signal = (side, r) => (side === 'l'
    ? `M136 ${139 - r} A${r} ${r} 0 0 0 136 ${139 + r}`
    : `M264 ${139 - r} A${r} ${r} 0 0 1 264 ${139 + r}`);
  return (
    <Svg>
      <defs>
        <linearGradient id="work-screen" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" style={{ stopColor: 'var(--accent)' }} />
          <stop offset="1" style={{ stopColor: 'var(--sun)' }} />
        </linearGradient>
      </defs>
      <Sky id="work" />
      <Sun cx={334} cy={70} r={20} />
      <Cloud x={226} y={30} s={0.7} />
      <path {...fill('hill-a')} d="M0 262 C50 236 100 240 150 256 S260 236 310 250 S380 238 400 244 V320 H0Z" />

      {BUILDINGS.map((b, i) => <Building key={b.x} {...b} delay={0.25 + i * 0.08} tone={['city-a', 'city-b', 'city-c'][i % 3]} />)}

      {/* Revidd: the building with the big screen */}
      <motion.g initial={{ scaleY: 0 }} animate={{ scaleY: 1 }} transition={{ duration: 0.9, ease: EASE, delay: 0.5 }} style={{ originY: 1 }}>
        <rect x="150" y="184" width="100" height="116" rx="3" {...fill('wall')} />
        <rect x="150" y="184" width="100" height="22" rx="3" {...fill('roof')} />
        <text x="200" y="199.5" textAnchor="middle" className="s-sign">REVIDD</text>
        <Windows x={150} y={200} w={100} h={78} gap={12} row={15} />
        <rect x="190" y="282" width="20" height="18" rx="2" {...fill('door')} />
      </motion.g>
      <Pop delay={1.2}>
        <rect x="176" y="172" width="4" height="12" {...fill('door')} />
        <rect x="220" y="172" width="4" height="12" {...fill('door')} />
        <rect x="140" y="104" width="120" height="70" rx="8" {...fill('screen')} />
        <rect x="146" y="110" width="108" height="52" rx="4" fill="url(#work-screen)" />
        <circle cx="200" cy="136" r="15" fill="#fff" opacity="0.92" className="s-play" />
        <path d="M195 128.5 L207 136 L195 143.5Z" style={{ fill: 'var(--accent)' }} />
        <rect x="152" y="166" width="96" height="3" rx="1.5" fill="#fff" opacity="0.25" />
        <rect x="152" y="166" width="96" height="3" rx="1.5" fill="#fff" className="s-progress" />
      </Pop>
      {[10, 18, 26].map((r, i) => (
        <g key={r}>
          <path className="s-signal" style={{ animationDelay: `${1.6 + i * 0.25}s`, stroke: 'var(--accent)' }} d={signal('l', r)} fill="none" strokeWidth="2.5" strokeLinecap="round" />
          <path className="s-signal" style={{ animationDelay: `${1.6 + i * 0.25}s`, stroke: 'var(--accent)' }} d={signal('r', r)} fill="none" strokeWidth="2.5" strokeLinecap="round" />
        </g>
      ))}

      {/* the sea */}
      <rect y="300" width="400" height="100" {...fill('sea')} />
      {[318, 340, 364].map((y, i) => (
        <path key={y} className={`s-wave${i % 2 ? ' is-back' : ''}`} d={wave(y)} fill="none" style={{ stroke: 'var(--sea-b)' }} strokeWidth="2" strokeLinecap="round" />
      ))}
      <motion.g initial={{ x: -120 }} animate={{ x: 0 }} transition={{ duration: 2.2, ease: EASE, delay: 0.6 }}>
        <g className="s-rock">
          <path d="M60 330 H112 L102 342 H70Z" {...fill('roof')} />
          <line x1="86" y1="330" x2="86" y2="300" style={{ stroke: 'var(--door)' }} strokeWidth="2" />
          <path d="M88 302 L108 326 H88Z" {...fill('wall')} />
          <path d="M84 306 L68 326 H84Z" {...fill('wall-b')} />
        </g>
      </motion.g>

      <Tag x={92} y={58} text="Intern · Dec 2025" delay={0.9} />
      <Tag x={118} y={89} text="Software Engineer · 2026" delay={1.5} accent />
    </Svg>
  );
}

/* =========================================================
   Chapter 4: the magic toolbox opens
   ========================================================= */
const TOOLS = [
  ['React', 88, 168], ['Spring Boot', 200, 160], ['MongoDB', 312, 168],
  ['Java', 106, 212], ['Kotlin', 304, 214],
  ['Node.js', 136, 122], ['MySQL', 266, 122], ['Git', 200, 84],
];

export function ToolsScene() {
  return (
    <Svg>
      <defs>
        <linearGradient id="tools-beam" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" style={{ stopColor: 'var(--sun)', stopOpacity: 0.55 }} />
          <stop offset="1" style={{ stopColor: 'var(--sun)', stopOpacity: 0 }} />
        </linearGradient>
      </defs>
      <Room id="tools" />
      <Sparkles points={[[46, 70], [356, 74, 0.8], [40, 262, 0.7], [362, 270, 0.9], [150, 52, 0.6], [252, 48, 0.75]]} />

      {/* table */}
      <rect y="326" width="400" height="12" {...fill('wood')} />
      <rect y="338" width="400" height="62" {...fill('wood-b')} />

      {/* light pouring out of the box */}
      <motion.path
        d="M140 262 L260 262 L340 70 L60 70Z"
        fill="url(#tools-beam)"
        initial={{ opacity: 0, scaleY: 0.2 }}
        animate={{ opacity: 1, scaleY: 1 }}
        transition={{ duration: 1, ease: EASE, delay: 0.75 }}
        style={{ originY: 1 }}
      />

      {/* the toolbox */}
      <motion.g initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.6, ease: EASE, delay: 0.1 }}>
        <rect x="130" y="262" width="140" height="64" rx="9" {...fill('roof')} />
        <rect x="130" y="284" width="140" height="6" {...fill('door')} opacity="0.35" />
        <rect x="191" y="278" width="18" height="16" rx="3" {...fill('metal')} />
        {[140, 260].map((cx) => <circle key={cx} cx={cx} cy="314" r="2.5" {...fill('metal')} />)}
        <motion.g initial={{ rotate: 0 }} animate={{ rotate: -24 }} transition={spring(0.6, 120, 11)} style={{ originX: 0, originY: 1 }}>
          <rect x="124" y="248" width="152" height="16" rx="6" {...fill('roof')} />
          <path d="M184 248 v-9 h32 v9" fill="none" style={{ stroke: 'var(--metal-b)' }} strokeWidth="5" strokeLinejoin="round" />
        </motion.g>
      </motion.g>

      {/* the tools float out */}
      {TOOLS.map(([name, x, y], i) => (
        <motion.g
          key={name}
          initial={{ x: 200 - x, y: 270 - y, scale: 0, opacity: 0 }}
          animate={{ x: 0, y: 0, scale: 1, opacity: 1 }}
          transition={spring(1 + i * 0.11, 150, 13)}
        >
          <g className="s-bob" style={{ animationDelay: `${i * 0.3}s` }}>
            <Tag x={x} y={y} text={name} accent={i % 3 === 1} />
          </g>
        </motion.g>
      ))}
    </Svg>
  );
}

/* =========================================================
   Chapter 5: a paper plane flies towards the next chapter
   ========================================================= */
export function NextScene() {
  const trail = useRef(null);
  return (
    <Svg>
      <Sky id="next" />
      <motion.g initial={{ y: 80 }} animate={{ y: 0 }} transition={{ duration: 2.2, ease: EASE, delay: 0.2 }}>
        <circle cx="200" cy="236" r="70" {...fill('sun')} opacity="0.1" />
        <circle cx="200" cy="236" r="54" {...fill('sun')} opacity="0.16" />
        <circle cx="200" cy="236" r="40" {...fill('sun')} />
      </motion.g>
      <Cloud x={34} y={70} s={0.8} />
      <Cloud x={292} y={104} s={0.6} slow />
      <path {...fill('hill-a')} d="M0 250 C70 232 130 240 200 252 S330 232 400 246 V400 H0Z" />
      <path {...fill('hill-b')} d="M0 268 C120 258 280 258 400 268 V400 H0Z" />
      <path {...fill('road')} d="M193 262 L207 262 L296 400 L104 400Z" />
      <line x1="200" y1="266" x2="200" y2="400" className="s-dash" style={{ stroke: 'var(--road-line)' }} strokeWidth="3" strokeDasharray="8 10" />
      <Tree x={62} y={334} s={1.2} delay={0.3} />
      <Tree x={112} y={290} s={0.7} delay={0.4} />
      <Tree x={300} y={296} s={0.8} delay={0.5} />
      <Tree x={360} y={346} s={1.3} delay={0.6} />

      {/* signpost */}
      <Pop delay={0.8} origin="bottom">
        <rect x="320" y="258" width="6" height="64" rx="2" {...fill('wood-b')} />
        <path d="M268 246 H346 L360 260 L346 274 H268Z" style={{ fill: 'var(--tag-bg)', stroke: 'var(--accent)' }} strokeWidth="2" strokeLinejoin="round" />
        <text x="312" y="264" textAnchor="middle" className="s-signpost">Next chapter</text>
      </Pop>

      {/* the letter, folded into a plane */}
      <Draw ref={trail} d="M24 344 C110 300 96 196 186 176 S318 168 372 84" style={{ stroke: 'var(--accent)' }} strokeWidth="2" opacity="0.5" delay={0.9} duration={2.4} />
      <Traveller pathRef={trail} delay={0.9} duration={2.4} turn>
        <path d="M-14 -9 L16 0 L-14 9 L-7 0Z" style={{ fill: 'var(--tag-bg)', stroke: 'var(--ink)' }} strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M-7 0 L16 0" style={{ stroke: 'var(--ink)' }} strokeWidth="1.2" />
      </Traveller>

      <g className="s-drift is-slow" style={{ stroke: 'var(--ink)' }} fill="none" strokeWidth="1.6" strokeLinecap="round" opacity="0.55">
        <path d="M118 112 q5 -5 10 0 q5 -5 10 0" />
        <path d="M146 92 q4 -4 8 0 q4 -4 8 0" />
      </g>
    </Svg>
  );
}
