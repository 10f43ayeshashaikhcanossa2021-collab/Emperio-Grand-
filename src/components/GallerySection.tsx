import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Expand, Pause, Play, X } from 'lucide-react';
import { GALLERY_CATEGORIES, GALLERY_ITEMS, type GalleryItem } from '../data/hotelData';

const CATEGORIES = GALLERY_CATEGORIES;

interface GalleryCardSlot {
  slotKey: string;
  item: GalleryItem;
  originalIndex: number;
}

export function GallerySection() {
  const [filter, setFilter] = useState<'All' | GalleryItem['category']>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [hoveredSlotKey, setHoveredSlotKey] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const visibleItems = useMemo(
    () =>
      filter === 'All'
        ? GALLERY_ITEMS
        : GALLERY_ITEMS.filter((item) => item.category === filter),
    [filter],
  );

  // Fill the concave ring with enough plates (min 8) so ultra-wide screens show a continuous horizon
  const ringSlots: GalleryCardSlot[] = useMemo(() => {
    if (visibleItems.length === 0) return [];
    const targetMin = 8;
    const repeats = Math.max(1, Math.ceil(targetMin / visibleItems.length));
    const slots: GalleryCardSlot[] = [];
    for (let r = 0; r < repeats; r++) {
      visibleItems.forEach((item, originalIndex) => {
        slots.push({
          slotKey: `${filter}-${item.id}-r${r}`,
          item,
          originalIndex,
        });
      });
    }
    return slots;
  }, [filter, visibleItems]);

  const stageRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Array<HTMLDivElement | null>>([]);
  const phaseRef = useRef<number>(0);
  const speedMultiplierRef = useRef<number>(1);
  const isHoveredRef = useRef<boolean>(false);
  const isVisibleRef = useRef<boolean>(true);
  const dragStartRef = useRef<{ x: number; phase: number } | null>(null);
  const didDragRef = useRef<boolean>(false);
  const stepRafRef = useRef<number>(0);

  // Respect prefers-reduced-motion dynamically
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) setIsPlaying(false);
    const onChange = (e: MediaQueryListEvent) => {
      if (e.matches) setIsPlaying(false);
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Reset phase and prune stale detached node refs when switching filter tabs
  useEffect(() => {
    phaseRef.current = 0;
    cardRefs.current.length = ringSlots.length;
  }, [filter, ringSlots.length]);

  const layoutRing = useCallback(() => {
    const stage = stageRef.current;
    const count = ringSlots.length;
    if (!stage || count === 0) return;

    const width = stage.clientWidth;
    const isSmallMobile = width < 480;
    const isTablet = width >= 480 && width < 1024;

    const cardWidth = isSmallMobile ? 210 : isTablet ? 248 : 292;
    const gap = isSmallMobile ? 18 : isTablet ? 26 : 32;
    const spacing = cardWidth + gap;

    // Normalized curve strength & depth tuned to match the reference concave 3D museum ribbon
    const maxCurveAngleDeg = isSmallMobile ? 16 : isTablet ? 22 : 27;
    const maxDepthBoostPx = isSmallMobile ? 115 : isTablet ? 185 : 240;
    const baseRecessPx = isSmallMobile ? -110 : isTablet ? -160 : -205;
    const halfSpanPx = Math.max(width * 0.56, spacing * 2.5);

    for (let i = 0; i < count; i++) {
      const node = cardRefs.current[i];
      if (!node || !node.isConnected) continue;

      // Shortest signed wrapped offset around the ring in card-index units
      let diff = (i - phaseRef.current) % count;
      if (diff > count / 2) diff -= count;
      if (diff < -count / 2) diff += count;

      const xPx = diff * spacing;
      const u = Math.max(-1.25, Math.min(1.25, xPx / halfSpanPx));
      const absU = Math.abs(u);

      // Concave 3D cylindrical ribbon: center is recessed (-Z), outer wings sweep forward (+Z) & tilt inward
      const translateZ = baseRecessPx + Math.pow(absU, 1.85) * maxDepthBoostPx;
      const rotateY = -u * maxCurveAngleDeg;

      // Subtle opacity taper only once cards glide outside the viewport wings
      const opacity = absU > 1.1 ? Math.max(0, 1 - (absU - 1.1) * 4.2) : 1;

      node.style.transform = `translate3d(${xPx.toFixed(1)}px, 0px, ${translateZ.toFixed(1)}px) rotateY(${rotateY.toFixed(2)}deg)`;
      node.style.opacity = opacity.toFixed(3);
      node.style.zIndex = String(Math.round(50 + Math.pow(absU, 2) * 30));
      node.style.pointerEvents = opacity > 0.15 ? 'auto' : 'none';
    }
  }, [ringSlots.length]);

  // Continuous slow GPU animation loop (pauses cleanly when offscreen, reduced-motion, modal open, or hovered)
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    layoutRing();

    let rafId = 0;
    let lastTime = performance.now();

    // Calm gallery walk pace: ~0.18 cards/sec (~5.5 seconds per portrait plate)
    const BASE_CARDS_PER_SEC = 0.18;

    const observer = new IntersectionObserver(
      (entries) => {
        isVisibleRef.current = entries.some((entry) => entry.isIntersecting);
        if (isVisibleRef.current) {
          lastTime = performance.now();
        }
      },
      { rootMargin: '120px 0px', threshold: 0.01 },
    );
    observer.observe(stage);

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.08);
      lastTime = now;

      const shouldAdvance =
        isPlaying &&
        isVisibleRef.current &&
        lightboxIndex === null &&
        dragStartRef.current === null &&
        document.visibilityState === 'visible';

      const targetMult = shouldAdvance ? (isHoveredRef.current ? 0.12 : 1) : 0;
      speedMultiplierRef.current +=
        (targetMult - speedMultiplierRef.current) * Math.min(1, dt * 6);

      if (speedMultiplierRef.current > 0.002 && ringSlots.length > 0) {
        phaseRef.current =
          (phaseRef.current + BASE_CARDS_PER_SEC * speedMultiplierRef.current * dt) %
          ringSlots.length;
        layoutRing();
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    const onResize = () => layoutRing();
    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(rafId);
      cancelAnimationFrame(stepRafRef.current);
      observer.disconnect();
      window.removeEventListener('resize', onResize);
    };
  }, [isPlaying, layoutRing, lightboxIndex, ringSlots.length]);

  const stepCarousel = (delta: number) => {
    const count = ringSlots.length;
    if (count === 0) return;
    cancelAnimationFrame(stepRafRef.current);
    const startPhase = phaseRef.current;
    const targetPhase = startPhase + delta;
    const startTime = performance.now();
    const duration = 520;

    const animateStep = (now: number) => {
      if (!stageRef.current || !stageRef.current.isConnected) return;
      const t = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      phaseRef.current = (startPhase + (targetPhase - startPhase) * eased + count) % count;
      layoutRing();
      if (t < 1) {
        stepRafRef.current = requestAnimationFrame(animateStep);
      }
    };
    stepRafRef.current = requestAnimationFrame(animateStep);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragStartRef.current = { x: e.clientX, phase: phaseRef.current };
    didDragRef.current = false;
    setIsDragging(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStartRef.current || ringSlots.length === 0) return;
    const dx = e.clientX - dragStartRef.current.x;
    if (Math.abs(dx) > 6) {
      didDragRef.current = true;
    }
    const width = stageRef.current?.clientWidth || 1000;
    const pxPerCard = width < 480 ? 228 : width < 1024 ? 274 : 324;
    const count = ringSlots.length;
    phaseRef.current = (((dragStartRef.current.phase - dx / pxPerCard) % count) + count) % count;
    layoutRing();
  };

  const handlePointerUp = () => {
    dragStartRef.current = null;
    setIsDragging(false);
    window.setTimeout(() => {
      didDragRef.current = false;
    }, 50);
  };

  const openLightboxByIndex = (idx: number) => {
    if (didDragRef.current) return;
    if (idx >= 0 && idx < visibleItems.length) {
      setLightboxIndex(idx);
    }
  };

  // Lightbox keyboard & scroll lock handling
  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % visibleItems.length,
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + visibleItems.length) % visibleItems.length,
        );
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [lightboxIndex, visibleItems.length]);

  const activeLightboxItem =
    lightboxIndex !== null ? visibleItems[lightboxIndex] ?? null : null;

  return (
    <section
      id="visual-gallery"
      aria-label="Inside Hotel Emperio Grand Visual Gallery"
      className="relative bg-[#141310] text-[#E8E0D2] py-20 sm:py-28 lg:py-32 border-t border-white/10 overflow-hidden"
    >
      {/* Subtle Centered Museum Ambient Radial Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 68% 50% at 50% 60%, rgba(165, 138, 97, 0.08) 0%, rgba(20, 19, 16, 0) 72%)',
        }}
      />

      <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Centered Editorial Heading Matching the Curved Spatial Gallery */}
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-xs uppercase tracking-[0.24em] text-[#A58A61] mb-3.5">
            05 · Visual Gallery
          </p>
          <h2 className="font-serif text-[clamp(2.2rem,4vw,3.6rem)] leading-[1.06] text-[#FFFFFF] uppercase">
            Inside Hotel Emperio Grand
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#E8E0D2]/75 max-w-xl mx-auto leading-relaxed">
            Explore real rooms, banquet halls, and rooftop evenings moving gently across our curved
            visual gallery. Select any frame for full-screen detail.
          </p>
        </div>

        {/* Minimalist Category Tabs & Playback Bar */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 border-y border-white/10 py-4">
          <div
            role="tablist"
            aria-label="Gallery category filter"
            className="flex flex-wrap items-center justify-center sm:justify-start gap-2"
          >
            {CATEGORIES.map((category) => {
              const isSelected = filter === category;
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={isSelected}
                  type="button"
                  onClick={() => {
                    setFilter(category);
                    setLightboxIndex(null);
                  }}
                  className={`px-3.5 py-2 text-xs uppercase tracking-[0.12em] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-[#A58A61] text-[#171714] font-semibold'
                      : 'border border-white/15 text-[#E8E0D2]/75 hover:border-[#A58A61]/60 hover:text-[#FFFFFF]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setIsPlaying((p) => !p)}
              aria-pressed={isPlaying}
              className="inline-flex items-center gap-2 px-3.5 py-2 border border-white/15 text-xs uppercase tracking-[0.13em] text-[#E8E0D2] hover:border-[#A58A61] transition-colors whitespace-nowrap cursor-pointer"
            >
              {isPlaying ? (
                <>
                  <Pause className="w-3.5 h-3.5 text-[#A58A61]" />
                  <span>Pause</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 text-[#A58A61]" />
                  <span>Play</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => stepCarousel(-1)}
              aria-label="Previous gallery frames"
              className="w-9 h-9 border border-white/15 text-[#E8E0D2] hover:border-[#A58A61] hover:text-[#A58A61] transition-colors inline-flex items-center justify-center cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => stepCarousel(1)}
              aria-label="Next gallery frames"
              className="w-9 h-9 border border-white/15 text-[#E8E0D2] hover:border-[#A58A61] hover:text-[#A58A61] transition-colors inline-flex items-center justify-center cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Full-Width 3D Concave Panoramic Gallery Stage */}
      <div
        ref={stageRef}
        onMouseEnter={() => {
          isHoveredRef.current = true;
        }}
        onMouseLeave={() => {
          isHoveredRef.current = false;
          setHoveredSlotKey(null);
          handlePointerUp();
        }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        style={{
          perspective: '1150px',
          perspectiveOrigin: '50% 50%',
        }}
        className={`relative mt-10 sm:mt-14 w-full h-[360px] sm:h-[430px] lg:h-[480px] flex items-center justify-center overflow-hidden select-none touch-pan-y ${
          isDragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
      >
        {/* Subtle Left & Right Edge Vignettes */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-24 z-40 bg-gradient-to-r from-[#141310] via-[#141310]/65 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-24 z-40 bg-gradient-to-l from-[#141310] via-[#141310]/65 to-transparent"
        />

        <div
          style={{ transformStyle: 'preserve-3d' }}
          className="relative w-full h-full flex items-center justify-center"
        >
          {ringSlots.map((slot, idx) => {
            const isCardHovered = hoveredSlotKey === slot.slotKey;
            return (
              <div
                key={slot.slotKey}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                onMouseEnter={() => setHoveredSlotKey(slot.slotKey)}
                onMouseLeave={() => setHoveredSlotKey(null)}
                style={{
                  transformStyle: 'preserve-3d',
                  willChange: 'transform, opacity',
                }}
                className="absolute w-[210px] sm:w-[248px] lg:w-[292px] h-[270px] sm:h-[325px] lg:h-[375px]"
              >
                <button
                  type="button"
                  onClick={() => openLightboxByIndex(slot.originalIndex)}
                  aria-label={`View ${slot.item.title} full screen`}
                  className={`group relative block w-full h-full overflow-hidden border bg-[#171714] shadow-[0_24px_60px_rgba(0,0,0,0.7)] transition-colors duration-300 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#A58A61] ${
                    isCardHovered ? 'border-[#A58A61]/80' : 'border-white/15'
                  }`}
                >
                  <img
                    src={slot.item.src}
                    alt={slot.item.alt}
                    loading="eager"
                    decoding="async"
                    draggable={false}
                    referrerPolicy="no-referrer"
                    className={`w-full h-full object-cover transition-transform duration-700 ease-out ${
                      isCardHovered ? 'scale-[1.06]' : 'scale-100'
                    }`}
                  />

                  {/* Subtle Bottom Caption & Expand Cue */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 bg-gradient-to-t from-[#141310]/90 via-[#141310]/15 to-transparent transition-opacity duration-300 ${
                      isCardHovered ? 'opacity-100' : 'opacity-70'
                    }`}
                  />

                  <div className="pointer-events-none absolute inset-x-4 bottom-4 flex items-end justify-between gap-2">
                    <div className="min-w-0">
                      <span className="block text-[10px] uppercase tracking-[0.16em] text-[#A58A61] mb-0.5">
                        {slot.item.category}
                      </span>
                      <span className="block font-serif text-sm sm:text-base text-[#FFFFFF] leading-snug truncate">
                        {slot.item.title}
                      </span>
                    </div>

                    <span
                      className={`shrink-0 w-7 h-7 inline-flex items-center justify-center border border-[#A58A61]/60 bg-[#141310]/85 text-[#FFFFFF] transition-opacity duration-200 ${
                        isCardHovered ? 'opacity-100' : 'opacity-0'
                      }`}
                    >
                      <Expand className="w-3.5 h-3.5 text-[#A58A61]" />
                    </span>
                  </div>
                </button>
              </div>
            );
          })}
        </div>
      </div>

      <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 mt-6 flex flex-wrap items-center justify-between gap-3 text-[11px] uppercase tracking-[0.16em] text-[#786B5D]">
        <span>Drag horizontally, hover to slow, or click any frame to inspect</span>
        <span className="tabular-nums text-[#E8E0D2]/70">
          {visibleItems.length} authentic property {visibleItems.length === 1 ? 'frame' : 'frames'}
        </span>
      </div>

      {/* Full-Screen Editorial Lightbox */}
      <AnimatePresence>
        {activeLightboxItem && lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            role="dialog"
            aria-modal="true"
            aria-label={activeLightboxItem.title}
            className="fixed inset-0 z-50 bg-[#171714]/96 flex flex-col justify-between p-4 sm:p-8"
          >
            <div className="flex items-center justify-between text-[#E8E0D2] border-b border-white/10 pb-4">
              <div className="flex items-baseline gap-4">
                <span className="text-xs uppercase tracking-[0.18em] text-[#A58A61] tabular-nums">
                  {String(lightboxIndex + 1).padStart(2, '0')} / {String(visibleItems.length).padStart(2, '0')}
                </span>
                <span className="font-serif text-xl sm:text-2xl text-[#FFFFFF]">
                  {activeLightboxItem.title}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close full-screen viewer"
                className="w-11 h-11 flex items-center justify-center border border-white/15 text-[#E8E0D2] hover:border-[#A58A61] hover:text-[#FFFFFF] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative flex-1 flex items-center justify-center my-4 overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeLightboxItem.id}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="max-h-[75vh] max-w-5xl w-full h-full flex items-center justify-center"
                >
                  <img
                    src={activeLightboxItem.src}
                    alt={activeLightboxItem.alt}
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="max-h-[72vh] max-w-full object-contain shadow-2xl"
                  />
                </motion.div>
              </AnimatePresence>

              {visibleItems.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous gallery image"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + visibleItems.length) % visibleItems.length,
                      )
                    }
                    className="absolute left-0 sm:left-4 w-11 h-11 flex items-center justify-center bg-[#171714]/85 border border-white/20 text-[#FFFFFF] hover:border-[#A58A61] transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>

                  <button
                    type="button"
                    aria-label="Next gallery image"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex + 1) % visibleItems.length)
                    }
                    className="absolute right-0 sm:right-4 w-11 h-11 flex items-center justify-center bg-[#171714]/85 border border-white/20 text-[#FFFFFF] hover:border-[#A58A61] transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-4 text-xs text-[#786B5D]">
              <p className="text-[#E8E0D2]/85">{activeLightboxItem.caption}</p>
              <span>Use arrow keys to navigate · Esc to close</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
