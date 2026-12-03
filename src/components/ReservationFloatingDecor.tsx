import { useEffect, useId, useRef, useState } from 'react';

type DecorKind =
  | 'velvet-petal'
  | 'curled-petal'
  | 'chandelier-crystal'
  | 'gold-olive-sprig'
  | 'champagne-orb'
  | 'floral-crest';

interface DecorItemConfig {
  id: string;
  kind: DecorKind;
  // Base anchor inside the section container (% of width & height)
  anchorX: number;
  anchorY: number;
  sizePx: number;
  mobileVisible: boolean;
  // Depth layer controls shadow, optional subtle depth blur, opacity & pointer parallax
  depth: 'far' | 'mid' | 'near';
  baseOpacity: number;
  // Motion mode:
  // 'float' = silky continuous 3D harmonic Lissajous float around anchor
  // 'driftUp' = enters smoothly from bottom edge and rises gracefully through the margin
  // 'driftAcross' = glides smoothly horizontally across upper/lower margin
  mode: 'float' | 'driftUp' | 'driftAcross';
  ampX: number;
  ampY: number;
  freqX: number;
  freqY: number;
  phase: number;
  spinSpeed: number; // deg/sec for continuous or oscillating 3D flutter
  tiltAmpX: number;
  tiltAmpY: number;
  driftSpeed?: number; // % of container per second for continuous enter/exit drift
}

const DECOR_ITEMS: DecorItemConfig[] = [
  // === HERO PERIMETER SCULPTED PETALS & CHANDELIER PRISMS (LEFT & TOP & BOTTOM MARGINS) ===
  {
    id: 'crystal-upper-center',
    kind: 'chandelier-crystal',
    anchorX: 43,
    anchorY: 7,
    sizePx: 62,
    mobileVisible: true,
    depth: 'near',
    baseOpacity: 0.88,
    mode: 'float',
    ampX: 18,
    ampY: 22,
    freqX: 0.34,
    freqY: 0.46,
    phase: 0.2,
    spinSpeed: 8,
    tiltAmpX: 10,
    tiltAmpY: 22,
  },
  {
    id: 'petal-upper-left',
    kind: 'velvet-petal',
    anchorX: 3.5,
    anchorY: 9,
    sizePx: 74,
    mobileVisible: true,
    depth: 'near',
    baseOpacity: 0.86,
    mode: 'float',
    ampX: 26,
    ampY: 24,
    freqX: 0.31,
    freqY: 0.43,
    phase: 1.4,
    spinSpeed: 12,
    tiltAmpX: 18,
    tiltAmpY: 24,
  },
  {
    id: 'sprig-upper-right',
    kind: 'gold-olive-sprig',
    anchorX: 93,
    anchorY: 8,
    sizePx: 88,
    mobileVisible: true,
    depth: 'mid',
    baseOpacity: 0.78,
    mode: 'float',
    ampX: 22,
    ampY: 18,
    freqX: 0.28,
    freqY: 0.38,
    phase: 2.3,
    spinSpeed: 6,
    tiltAmpX: 12,
    tiltAmpY: 16,
  },
  {
    id: 'petal-lower-left-gap',
    kind: 'curled-petal',
    anchorX: 34,
    anchorY: 93,
    sizePx: 74,
    mobileVisible: true,
    depth: 'near',
    baseOpacity: 0.88,
    mode: 'float',
    ampX: 30,
    ampY: 16,
    freqX: 0.36,
    freqY: 0.48,
    phase: 0.8,
    spinSpeed: -14,
    tiltAmpX: 20,
    tiltAmpY: 28,
  },
  {
    id: 'crystal-right-margin',
    kind: 'chandelier-crystal',
    anchorX: 96.5,
    anchorY: 52,
    sizePx: 68,
    mobileVisible: false,
    depth: 'near',
    baseOpacity: 0.85,
    mode: 'float',
    ampX: 14,
    ampY: 32,
    freqX: 0.29,
    freqY: 0.41,
    phase: 3.1,
    spinSpeed: -7,
    tiltAmpX: 12,
    tiltAmpY: 26,
  },
  {
    id: 'petal-bottom-right',
    kind: 'velvet-petal',
    anchorX: 94,
    anchorY: 90,
    sizePx: 68,
    mobileVisible: true,
    depth: 'near',
    baseOpacity: 0.84,
    mode: 'float',
    ampX: 24,
    ampY: 22,
    freqX: 0.33,
    freqY: 0.44,
    phase: 4.2,
    spinSpeed: 10,
    tiltAmpX: 16,
    tiltAmpY: 22,
  },
  {
    id: 'crest-bottom-left',
    kind: 'floral-crest',
    anchorX: 4,
    anchorY: 89,
    sizePx: 74,
    mobileVisible: false,
    depth: 'mid',
    baseOpacity: 0.72,
    mode: 'float',
    ampX: 18,
    ampY: 20,
    freqX: 0.26,
    freqY: 0.37,
    phase: 1.9,
    spinSpeed: 9,
    tiltAmpX: 10,
    tiltAmpY: 14,
  },
  {
    id: 'petal-center-lane',
    kind: 'curled-petal',
    anchorX: 42.5,
    anchorY: 58,
    sizePx: 54,
    mobileVisible: false,
    depth: 'mid',
    baseOpacity: 0.74,
    mode: 'float',
    ampX: 14,
    ampY: 34,
    freqX: 0.38,
    freqY: 0.49,
    phase: 5.1,
    spinSpeed: 16,
    tiltAmpX: 22,
    tiltAmpY: 28,
  },

  // === CONTINUOUS ENTER & EXIT DRIFTING PETALS AND CRYSTALS ALONG MARGINS ===
  {
    id: 'drift-petal-left-lane',
    kind: 'velvet-petal',
    anchorX: 2.2,
    anchorY: 50,
    sizePx: 48,
    mobileVisible: false,
    depth: 'mid',
    baseOpacity: 0.78,
    mode: 'driftUp',
    ampX: 20,
    ampY: 0,
    freqX: 0.52,
    freqY: 0.3,
    phase: 0.4,
    spinSpeed: 20,
    tiltAmpX: 24,
    tiltAmpY: 30,
    driftSpeed: 4.8,
  },
  {
    id: 'drift-crystal-left-inner',
    kind: 'chandelier-crystal',
    anchorX: 42.5,
    anchorY: 90,
    sizePx: 44,
    mobileVisible: false,
    depth: 'mid',
    baseOpacity: 0.68,
    mode: 'driftUp',
    ampX: 14,
    ampY: 0,
    freqX: 0.45,
    freqY: 0.25,
    phase: 3.7,
    spinSpeed: -10,
    tiltAmpX: 12,
    tiltAmpY: 24,
    driftSpeed: 4.1,
  },
  {
    id: 'drift-petal-right-lane',
    kind: 'curled-petal',
    anchorX: 97,
    anchorY: 30,
    sizePx: 52,
    mobileVisible: false,
    depth: 'mid',
    baseOpacity: 0.75,
    mode: 'driftUp',
    ampX: 22,
    ampY: 0,
    freqX: 0.48,
    freqY: 0.32,
    phase: 2.6,
    spinSpeed: -18,
    tiltAmpX: 22,
    tiltAmpY: 28,
    driftSpeed: 5.2,
  },
  {
    id: 'drift-petal-top-glide',
    kind: 'curled-petal',
    anchorX: 50,
    anchorY: 4.5,
    sizePx: 46,
    mobileVisible: false,
    depth: 'mid',
    baseOpacity: 0.72,
    mode: 'driftAcross',
    ampX: 0,
    ampY: 16,
    freqX: 0.3,
    freqY: 0.55,
    phase: 1.1,
    spinSpeed: 15,
    tiltAmpX: 18,
    tiltAmpY: 24,
    driftSpeed: 3.8,
  },
  {
    id: 'drift-sprig-bottom-glide',
    kind: 'gold-olive-sprig',
    anchorX: 55,
    anchorY: 93,
    sizePx: 58,
    mobileVisible: false,
    depth: 'far',
    baseOpacity: 0.56,
    mode: 'driftAcross',
    ampX: 0,
    ampY: 14,
    freqX: 0.25,
    freqY: 0.46,
    phase: 4.9,
    spinSpeed: -8,
    tiltAmpX: 10,
    tiltAmpY: 14,
    driftSpeed: -3.2,
  },

  // === SOFT DEPTH-OF-FIELD CHAMPAGNE BOKEH & GOLDEN PARTICLES ===
  {
    id: 'orb-top-left',
    kind: 'champagne-orb',
    anchorX: 22,
    anchorY: 6,
    sizePx: 28,
    mobileVisible: true,
    depth: 'far',
    baseOpacity: 0.52,
    mode: 'float',
    ampX: 24,
    ampY: 18,
    freqX: 0.41,
    freqY: 0.53,
    phase: 0.7,
    spinSpeed: 0,
    tiltAmpX: 0,
    tiltAmpY: 0,
  },
  {
    id: 'orb-top-right',
    kind: 'champagne-orb',
    anchorX: 74,
    anchorY: 5,
    sizePx: 34,
    mobileVisible: false,
    depth: 'far',
    baseOpacity: 0.48,
    mode: 'float',
    ampX: 28,
    ampY: 16,
    freqX: 0.37,
    freqY: 0.49,
    phase: 2.9,
    spinSpeed: 0,
    tiltAmpX: 0,
    tiltAmpY: 0,
  },
  {
    id: 'orb-bottom-center',
    kind: 'champagne-orb',
    anchorX: 62,
    anchorY: 93,
    sizePx: 32,
    mobileVisible: true,
    depth: 'far',
    baseOpacity: 0.5,
    mode: 'float',
    ampX: 26,
    ampY: 16,
    freqX: 0.35,
    freqY: 0.47,
    phase: 4.5,
    spinSpeed: 0,
    tiltAmpX: 0,
    tiltAmpY: 0,
  },
  {
    id: 'orb-center-glow',
    kind: 'champagne-orb',
    anchorX: 41,
    anchorY: 32,
    sizePx: 24,
    mobileVisible: false,
    depth: 'far',
    baseOpacity: 0.46,
    mode: 'float',
    ampX: 16,
    ampY: 28,
    freqX: 0.44,
    freqY: 0.58,
    phase: 5.8,
    spinSpeed: 0,
    tiltAmpX: 0,
    tiltAmpY: 0,
  },
];

function DecorArtwork({ kind, gid }: { kind: DecorKind; gid: string }) {
  switch (kind) {
    case 'velvet-petal':
      return (
        <svg viewBox="0 0 80 80" fill="none" className="w-full h-full overflow-visible">
          <defs>
            <radialGradient id={`${gid}-vp`} cx="32%" cy="28%" r="76%">
              <stop offset="0%" stopColor="#FFF5DF" />
              <stop offset="32%" stopColor="#E1C699" />
              <stop offset="72%" stopColor="#B4935E" />
              <stop offset="100%" stopColor="#7C5E37" />
            </radialGradient>
            <linearGradient id={`${gid}-vr`} x1="12" y1="8" x2="68" y2="72" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#A58A61" stopOpacity="0.1" />
            </linearGradient>
          </defs>
          {/* Sculpted rounded wedding rose petal */}
          <path
            d="M42 7C58 10 70 25 69 43C68 58 56 71 39 73C24 74 11 61 11 43C11 25 25 9 42 7Z"
            fill={`url(#${gid}-vp)`}
          />
          {/* Silk rim sheen */}
          <path
            d="M42 8.5C56 11.5 66 24 66.5 40C60 22 45 14 26 20C30 13 36 9.5 42 8.5Z"
            fill={`url(#${gid}-vr)`}
          />
          {/* Subtle botanical curl fold */}
          <path
            d="M41 13C43 32 41 51 37 68"
            stroke="#FFF7E6"
            strokeOpacity="0.48"
            strokeWidth="1.1"
            strokeLinecap="round"
          />
          <path
            d="M41 33C49 28 57 27 63 29M39 47C30 43 22 43 16 46"
            stroke="#FFF7E6"
            strokeOpacity="0.28"
            strokeWidth="0.9"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'curled-petal':
      return (
        <svg viewBox="0 0 80 80" fill="none" className="w-full h-full overflow-visible">
          <defs>
            <linearGradient id={`${gid}-cp`} x1="14" y1="10" x2="64" y2="70" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#F9EBD0" />
              <stop offset="45%" stopColor="#CEB07E" />
              <stop offset="100%" stopColor="#85683E" />
            </linearGradient>
          </defs>
          <path
            d="M61 10C41 12 22 25 16 46C12 58 18 69 30 71C46 73 63 58 68 37C71 25 68 15 61 10Z"
            fill={`url(#${gid}-cp)`}
          />
          <path
            d="M57 14C45 29 36 47 30 66"
            stroke="#FFFDF7"
            strokeOpacity="0.52"
            strokeWidth="1.05"
            strokeLinecap="round"
          />
          <path
            d="M60 12C51 15 43 22 39 31C48 25 57 22 65 24C65 18 63 14 60 12Z"
            fill="#FFFFFF"
            fillOpacity="0.35"
          />
        </svg>
      );

    case 'chandelier-crystal':
      return (
        <svg viewBox="0 0 60 96" fill="none" className="w-full h-full overflow-visible">
          <defs>
            <linearGradient id={`${gid}-cc`} x1="12" y1="22" x2="48" y2="86" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.96" />
              <stop offset="35%" stopColor="#F4E6CC" stopOpacity="0.82" />
              <stop offset="70%" stopColor="#C8A979" stopOpacity="0.72" />
              <stop offset="100%" stopColor="#8B6E43" stopOpacity="0.88" />
            </linearGradient>
            <linearGradient id={`${gid}-cf`} x1="30" y1="22" x2="46" y2="66" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.7" />
              <stop offset="100%" stopColor="#A58A61" stopOpacity="0.15" />
            </linearGradient>
          </defs>
          {/* Brass suspension ring & top octagon crystal */}
          <circle cx="30" cy="8" r="4.5" stroke="#A58A61" strokeWidth="1.5" />
          <polygon
            points="30,13 36,18 30,23 24,18"
            fill={`url(#${gid}-cc)`}
            stroke="#9C7F54"
            strokeWidth="0.9"
          />
          <line x1="30" y1="23" x2="30" y2="27" stroke="#A58A61" strokeWidth="1.2" />
          {/* Main faceted almond chandelier prism */}
          <polygon
            points="30,27 47,49 39,77 30,89 21,77 13,49"
            fill={`url(#${gid}-cc)`}
            stroke="#9A7D52"
            strokeWidth="1"
          />
          {/* Specular left light facet */}
          <polygon points="30,27 30,89 21,77 13,49" fill={`url(#${gid}-cf)`} />
          {/* Sharp jewel facets */}
          <polyline
            points="13,49 47,49 M21,77 30,49 39,77 M30,27 30,89"
            stroke="#FFFFFF"
            strokeOpacity="0.75"
            strokeWidth="0.85"
          />
          {/* Specular glint star */}
          <path d="M23 41L24.5 46L29.5 47.5L24.5 49L23 54L21.5 49L16.5 47.5L21.5 46L23 41Z" fill="#FFFFFF" fillOpacity="0.92" />
        </svg>
      );

    case 'gold-olive-sprig':
      return (
        <svg viewBox="0 0 96 96" fill="none" className="w-full h-full overflow-visible">
          <defs>
            <linearGradient id={`${gid}-gs`} x1="14" y1="14" x2="82" y2="82" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#F5E5C5" />
              <stop offset="50%" stopColor="#BA9B69" />
              <stop offset="100%" stopColor="#7C613B" />
            </linearGradient>
          </defs>
          <path
            d="M20 78C36 60 56 38 76 16"
            stroke="#9E8055"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path d="M36 60C24 56 18 46 21 36C31 39 38 49 36 60Z" fill={`url(#${gid}-gs)`} />
          <path d="M40 56C52 58 61 52 63 42C53 40 44 46 40 56Z" fill={`url(#${gid}-gs)`} />
          <path d="M53 41C43 36 39 27 42 18C52 21 57 31 53 41Z" fill={`url(#${gid}-gs)`} />
          <path d="M58 36C69 37 77 31 79 22C69 21 61 27 58 36Z" fill={`url(#${gid}-gs)`} />
          <path d="M74 18C69 12 72 6 80 7C82 14 79 18 74 18Z" fill={`url(#${gid}-gs)`} />
        </svg>
      );

    case 'floral-crest':
      return (
        <svg viewBox="0 0 80 80" fill="none" className="w-full h-full overflow-visible">
          <defs>
            <radialGradient id={`${gid}-fc`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFF7E6" />
              <stop offset="65%" stopColor="#C8AB7B" />
              <stop offset="100%" stopColor="#8E7147" />
            </radialGradient>
          </defs>
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <path
              key={deg}
              d="M40 12C45 20 46 29 40 36C34 29 35 20 40 12Z"
              transform={`rotate(${deg} 40 40)`}
              fill={`url(#${gid}-fc)`}
              fillOpacity={deg % 90 === 0 ? '0.88' : '0.58'}
              stroke="#8B6F46"
              strokeWidth="0.65"
            />
          ))}
          <circle cx="40" cy="40" r="6" fill="#A58A61" stroke="#FFF4DC" strokeWidth="1.2" />
          <circle cx="40" cy="40" r="2.2" fill="#FFFDF8" />
        </svg>
      );

    case 'champagne-orb':
      return (
        <svg viewBox="0 0 40 40" fill="none" className="w-full h-full">
          <defs>
            <radialGradient id={`${gid}-co`} cx="40%" cy="35%" r="60%">
              <stop offset="0%" stopColor="#FFFDF7" stopOpacity="0.98" />
              <stop offset="40%" stopColor="#E4CBA0" stopOpacity="0.75" />
              <stop offset="80%" stopColor="#B59564" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#A58A61" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="20" cy="20" r="19" fill={`url(#${gid}-co)`} />
        </svg>
      );
  }
}

export function ReservationFloatingDecor() {
  const containerRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Array<HTMLDivElement | null>>([]);
  const pointerRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const smoothPointerRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const uid = useId().replace(/:/g, '');
  const [reducedMotion, setReducedMotion] = useState(false);

  // Listen cleanly to reduced-motion preference
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Subtle tactile mouse parallax inside the parent section (non-blocking)
  useEffect(() => {
    const container = containerRef.current;
    const parentSection = container?.parentElement;
    if (!parentSection || reducedMotion) return;
    if (window.matchMedia && !window.matchMedia('(hover: hover)').matches) return;

    const onPointerMove = (e: PointerEvent) => {
      const rect = parentSection.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      pointerRef.current.x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      pointerRef.current.y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };

    const onPointerLeave = () => {
      pointerRef.current.x = 0;
      pointerRef.current.y = 0;
    };

    parentSection.addEventListener('pointermove', onPointerMove, { passive: true });
    parentSection.addEventListener('pointerleave', onPointerLeave, { passive: true });
    return () => {
      parentSection.removeEventListener('pointermove', onPointerMove);
      parentSection.removeEventListener('pointerleave', onPointerLeave);
    };
  }, [reducedMotion]);

  // Continuous 60fps requestAnimationFrame harmonic float + seamless enter/exit drift
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const applyStaticPositions = () => {
      DECOR_ITEMS.forEach((item, idx) => {
        const el = itemRefs.current[idx];
        if (!el) return;
        el.style.transform = `translate3d(0px, 0px, 0px) rotate(${(item.phase * 18).toFixed(1)}deg)`;
        el.style.opacity = String(item.baseOpacity * 0.8);
      });
    };

    if (reducedMotion) {
      applyStaticPositions();
      return;
    }

    let rafId = 0;
    let isVisible = true;
    let elapsedSec = 0;
    let lastNow = performance.now();

    const observer = new IntersectionObserver(
      (entries) => {
        const nowVisible = entries.some((entry) => entry.isIntersecting);
        if (nowVisible && !isVisible) {
          lastNow = performance.now();
        }
        isVisible = nowVisible;
      },
      { rootMargin: '140px 0px', threshold: 0.01 },
    );
    observer.observe(container);

    const tick = (now: number) => {
      const dt = Math.min((now - lastNow) / 1000, 0.06);
      lastNow = now;

      if (isVisible && document.visibilityState === 'visible') {
        elapsedSec += dt;

        // Smooth pointer parallax easing
        const sp = smoothPointerRef.current;
        sp.x += (pointerRef.current.x - sp.x) * Math.min(1, dt * 3.5);
        sp.y += (pointerRef.current.y - sp.y) * Math.min(1, dt * 3.5);

        const rect = container.getBoundingClientRect();
        const stageW = Math.max(rect.width, 320);
        const stageH = Math.max(rect.height, 420);

        for (let i = 0; i < DECOR_ITEMS.length; i++) {
          const item = DECOR_ITEMS[i];
          const el = itemRefs.current[i];
          if (!el) continue;

          const t = elapsedSec + item.phase * 3.1;
          const parallaxFactor = item.depth === 'near' ? 22 : item.depth === 'mid' ? 12 : 5;
          const pxOffset = -sp.x * parallaxFactor;
          const pyOffset = -sp.y * parallaxFactor * 0.7;

          let tx = pxOffset;
          let ty = pyOffset;
          let opacity = item.baseOpacity;

          if (item.mode === 'float') {
            // Smooth multi-harmonic figure-8 buoyancy (never pauses at waypoints!)
            tx +=
              Math.sin(t * item.freqX + item.phase) * item.ampX +
              Math.cos(t * item.freqX * 0.47 + item.phase * 1.7) * (item.ampX * 0.35);
            ty +=
              Math.cos(t * item.freqY + item.phase * 0.8) * item.ampY +
              Math.sin(t * item.freqY * 0.53 + item.phase) * (item.ampY * 0.3);
          } else if (item.mode === 'driftUp') {
            // Continuous seamless enter from bottom margin -> rise gently out top edge
            const travelSpan = stageH + item.sizePx * 2.4;
            const speedPx = ((item.driftSpeed ?? 4.5) / 100) * stageH;
            const progress = ((elapsedSec * speedPx + item.phase * 140) % travelSpan) / travelSpan;
            const anchorOffsetPx = (item.anchorY / 100) * stageH;
            const currentY = stageH + item.sizePx * 1.2 - progress * travelSpan;
            ty += currentY - anchorOffsetPx;
            tx +=
              Math.sin(t * item.freqX + item.phase) * item.ampX +
              Math.sin(progress * Math.PI * 2) * (item.ampX * 0.4);
            // Smooth fade-in upon entering & fade-out before leaving
            const edgeFade = Math.sin(Math.min(1, Math.max(0, progress)) * Math.PI);
            opacity = item.baseOpacity * Math.pow(edgeFade, 0.55);
          } else {
            // Continuous seamless enter & exit horizontally along top/bottom margins
            const travelSpan = stageW + item.sizePx * 2.6;
            const rawSpeed = item.driftSpeed ?? 3.5;
            const speedPx = (Math.abs(rawSpeed) / 100) * stageW;
            const progress = ((elapsedSec * speedPx + item.phase * 190) % travelSpan) / travelSpan;
            const dirProgress = rawSpeed >= 0 ? progress : 1 - progress;
            const anchorOffsetPx = (item.anchorX / 100) * stageW;
            const currentX = -item.sizePx * 1.3 + dirProgress * travelSpan;
            tx += currentX - anchorOffsetPx;
            ty += Math.sin(t * item.freqY + item.phase) * item.ampY;
            const edgeFade = Math.sin(Math.min(1, Math.max(0, progress)) * Math.PI);
            opacity = item.baseOpacity * Math.pow(edgeFade, 0.55);
          }

          const rz =
            item.spinSpeed === 0
              ? 0
              : Math.sin(t * 0.28 + item.phase) * 28 + elapsedSec * item.spinSpeed;
          const rx = item.tiltAmpX === 0 ? 0 : Math.sin(t * 0.42 + item.phase) * item.tiltAmpX;
          const ry = item.tiltAmpY === 0 ? 0 : Math.cos(t * 0.36 + item.phase) * item.tiltAmpY;

          el.style.transform = `perspective(700px) translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) rotateZ(${rz.toFixed(2)}deg)`;
          el.style.opacity = opacity.toFixed(3);
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, [reducedMotion]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none select-none absolute inset-0 z-0 overflow-hidden"
    >
      {DECOR_ITEMS.map((item, idx) => {
        const shadowFilter =
          item.depth === 'near'
            ? 'drop-shadow(0 18px 22px rgba(96, 74, 42, 0.19))'
            : item.depth === 'mid'
              ? 'drop-shadow(0 10px 14px rgba(96, 74, 42, 0.13))'
              : 'blur(1.2px)';

        return (
          <div
            key={item.id}
            ref={(el) => {
              itemRefs.current[idx] = el;
            }}
            className={`absolute ${item.mobileVisible ? 'block' : 'hidden md:block'}`}
            style={{
              left: `${item.anchorX}%`,
              top: `${item.anchorY}%`,
              width: `${item.sizePx}px`,
              height: item.kind === 'chandelier-crystal' ? `${Math.round(item.sizePx * 1.5)}px` : `${item.sizePx}px`,
              marginLeft: `-${Math.round(item.sizePx / 2)}px`,
              marginTop: `-${Math.round(item.sizePx / 2)}px`,
              opacity: item.baseOpacity,
              filter: shadowFilter,
              willChange: reducedMotion ? 'auto' : 'transform, opacity',
            }}
          >
            <DecorArtwork kind={item.kind} gid={`${uid}-${item.id}`} />
          </div>
        );
      })}
    </div>
  );
}
