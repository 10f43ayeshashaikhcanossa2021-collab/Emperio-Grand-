import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { HOTEL_IMAGES } from '../data/hotelData';
import {
  createConfiguredRenderer,
  detectSoftwareWebGL,
  disposeSceneResources,
} from '../three/threeUtils';

interface HeroSectionProps {
  onExplore: () => void;
  onBookStay: () => void;
}

interface HeroSceneSlide {
  id: string;
  index: string;
  label: string;
  eyebrow: string;
  image: string;
  alt: string;
}

const HERO_SLIDES: HeroSceneSlide[] = [
  {
    id: 'banquet',
    index: '01',
    label: 'The Banquet Hall',
    eyebrow: 'Hotel Emperio Grand & Banquet Hall · Lucknow',
    image: HOTEL_IMAGES.banquetCelebration,
    alt: 'Hotel Emperio Grand indoor air-conditioned banquet hall prepared for weddings and celebrations',
  },
  {
    id: 'lobby',
    index: '02',
    label: 'Grand Reception',
    eyebrow: 'Sculpted Timber Atrium · Kanpur Road, LDA Colony',
    image: HOTEL_IMAGES.grandLobby,
    alt: 'Hotel Emperio Grand reception lobby featuring curved stone desk and concentric chandeliers',
  },
  {
    id: 'rooftop',
    index: '03',
    label: 'Humming Hour Rooftop Café',
    eyebrow: 'Open-Air Rooftop Café · Lucknow',
    image: HOTEL_IMAGES.rooftopHummingHour,
    alt: 'Humming Hour Rooftop Café with glass canopies and outdoor seating at Hotel Emperio Grand',
  },
  {
    id: 'lounge',
    index: '04',
    label: 'The Garnet Buffet',
    eyebrow: 'Indoor AC & Courtyard Dining · Lucknow',
    image: HOTEL_IMAGES.garnetBuffetIndoor,
    alt: 'Guests dining indoors at The Garnet Buffet restaurant inside Hotel Emperio Grand',
  },
];

// Zero-allocation WebGL dust math helpers
const _pPos = new THREE.Vector3();
const _pQuat = new THREE.Quaternion();
const _pScale = new THREE.Vector3(1, 1, 1);
const _pMat4 = new THREE.Matrix4();

export function HeroSection({ onExplore, onBookStay }: HeroSectionProps) {
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [pointerOffset, setPointerOffset] = useState({ x: 0, y: 0 });

  const sectionRef = useRef<HTMLElement>(null);
  const dustMountRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef({ x: 0, y: 0 });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const bgScrollY = useTransform(scrollYProgress, [0, 1], ['0%', '16%']);

  // Gentle auto-advance across clean interior photography chapters
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;
    const timer = window.setInterval(() => {
      setActiveSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, []);

  // Subtle WebGL 3D floating golden dust overlay (clean transparent layer)
  useEffect(() => {
    const container = dustMountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareWebGL();
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = createConfiguredRenderer(container, isSoftwareGl, true);
      renderer.setClearColor(0x000000, 0);
    } catch {
      return;
    }

    const canvas = renderer.domElement;
    const onLost = (e: Event) => e.preventDefault();
    canvas.addEventListener('webglcontextlost', onLost);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      45,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      35,
    );
    camera.position.set(0, 0, 8);

    const moteCount = isSoftwareGl ? 36 : 75;
    const moteGeo = new THREE.OctahedronGeometry(0.02, 0);
    const moteMat = new THREE.MeshBasicMaterial({
      color: 0xe8d0a2,
      transparent: true,
      opacity: 0.42,
    });
    const motes = new THREE.InstancedMesh(moteGeo, moteMat, moteCount);

    const seeds = Array.from({ length: moteCount }, (_, i) => ({
      x: (Math.sin(i * 15.7) + Math.cos(i * 6.3)) * 5.2,
      y: ((i * 0.71) % 6.4) - 3.2,
      z: -4.5 + ((i * 1.17) % 6.5),
      speed: 0.09 + (i % 5) * 0.03,
      scale: 0.45 + (i % 4) * 0.2,
    }));

    seeds.forEach((s, i) => {
      _pPos.set(s.x, s.y, s.z);
      _pScale.setScalar(s.scale);
      _pMat4.compose(_pPos, _pQuat, _pScale);
      motes.setMatrixAt(i, _pMat4);
    });
    motes.instanceMatrix.needsUpdate = true;
    motes.computeBoundingSphere();
    motes.frustumCulled = false;
    scene.add(motes);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    const isVisibleRef = { current: true };
    const timer = new THREE.Timer();
    timer.connect(document);
    let frameId = 0;
    let disposed = false;

    function scheduleNext() {
      if (disposed || !isVisibleRef.current || document.visibilityState === 'hidden') return;
      if (isSoftwareGl) {
        afterDraw(() => tick());
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed || !isVisibleRef.current) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 6);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 90);
        }
      };
      frameId = window.setTimeout(poll, 6);
    }

    function tick(timestamp?: number) {
      if (disposed || !isVisibleRef.current || document.visibilityState === 'hidden') return;
      timer.update(timestamp);
      const delta = Math.min(timer.getDelta(), 0.08);
      const elapsed = timer.getElapsed();

      if (!prefersReduced) {
        for (let i = 0; i < moteCount; i++) {
          const s = seeds[i];
          const yWrap = ((s.y + elapsed * s.speed + 3.4) % 6.8) - 3.4;
          _pPos.set(s.x + Math.sin(elapsed * 0.4 + i) * 0.14, yWrap, s.z);
          _pScale.setScalar(s.scale);
          _pMat4.compose(_pPos, _pQuat, _pScale);
          motes.setMatrixAt(i, _pMat4);
        }
        motes.instanceMatrix.needsUpdate = true;
      }

      camera.position.x = THREE.MathUtils.damp(camera.position.x, pointerRef.current.x * 0.3, 3, delta);
      camera.position.y = THREE.MathUtils.damp(camera.position.y, pointerRef.current.y * 0.2, 3, delta);
      camera.lookAt(0, 0, -1);

      renderer.render(scene, camera);
      scheduleNext();
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.some((entry) => entry.isIntersecting);
        if (visible && !isVisibleRef.current) {
          isVisibleRef.current = true;
          timer.reset();
          scheduleNext();
        } else if (!visible) {
          isVisibleRef.current = false;
          cancelAnimationFrame(frameId);
          clearTimeout(frameId);
        }
      },
      { threshold: 0.05 },
    );
    observer.observe(container);

    const onVisibility = () => {
      if (document.visibilityState === 'visible' && isVisibleRef.current) {
        timer.reset();
        scheduleNext();
      } else {
        cancelAnimationFrame(frameId);
        clearTimeout(frameId);
      }
    };
    document.addEventListener('visibilitychange', onVisibility);

    tick();

    return () => {
      disposed = true;
      observer.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      timer.dispose();
      canvas.removeEventListener('webglcontextlost', onLost);
      window.removeEventListener('resize', onResize);
      disposeSceneResources(scene);
      renderer.dispose();
      if (canvas.parentElement === container) {
        container.removeChild(canvas);
      }
    };
  }, []);

  const currentSlide = HERO_SLIDES[activeSlideIndex];

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (window.matchMedia && !window.matchMedia('(hover: hover)').matches) return;
    const nx = (e.clientX / window.innerWidth - 0.5) * 2;
    const ny = -(e.clientY / window.innerHeight - 0.5) * 2;
    pointerRef.current = { x: nx, y: ny };
    setPointerOffset({ x: nx, y: ny });
  };

  return (
    <section
      ref={sectionRef}
      aria-label="Welcome to Hotel Emperio Grand"
      onMouseMove={handleMouseMove}
      className="relative min-h-[100svh] w-full flex flex-col justify-between pt-24 pb-8 sm:pt-32 sm:pb-12 bg-[#141310] text-[#FFFFFF] overflow-hidden"
    >
      {/* Full-Bleed Authentic Emperio Photography with Ken Burns + 3D Depth Parallax */}
      <motion.div
        style={{ y: bgScrollY }}
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <AnimatePresence mode="sync">
          <motion.div
            key={currentSlide.id}
            initial={{ opacity: 0, scale: 1.09 }}
            animate={{
              opacity: 1,
              scale: 1.02,
              x: pointerOffset.x * -12,
              y: pointerOffset.y * 9,
            }}
            exit={{ opacity: 0 }}
            transition={{
              opacity: { duration: 1.1, ease: [0.16, 1, 0.3, 1] },
              scale: { duration: 7.5, ease: 'easeOut' },
              x: { type: 'spring', stiffness: 60, damping: 20 },
              y: { type: 'spring', stiffness: 60, damping: 20 },
            }}
            className="absolute inset-0 w-full h-full"
          >
            <img
              src={currentSlide.image}
              alt={currentSlide.alt}
              decoding="async"
              fetchPriority={activeSlideIndex === 0 ? 'high' : 'auto'}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </motion.div>
        </AnimatePresence>
      </motion.div>

      {/* Dramatic Centered Theatrical Spotlight Scrim ensuring effortless headline contrast */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{
          background:
            'radial-gradient(ellipse 75% 65% at 50% 48%, rgba(20, 19, 16, 0.56) 0%, rgba(20, 19, 16, 0.89) 100%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-b from-[#141310]/72 via-transparent to-[#141310]/96"
      />

      {/* Subtle WebGL 3D Ambient Golden Motes Overlay */}
      <div
        ref={dustMountRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[3] w-full h-full"
      />

      {/* Centered Vertical Editorial Focal Composition */}
      <div className="relative z-20 flex-1 flex items-center justify-center px-5 sm:px-8 lg:px-12 py-8">
        <div className="max-w-4xl mx-auto text-center">
          <AnimatePresence mode="wait">
            <motion.p
              key={currentSlide.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="text-[11px] sm:text-[13px] uppercase tracking-[0.22em] sm:tracking-[0.26em] text-[#A58A61] mb-4 sm:mb-5"
            >
              {currentSlide.eyebrow}
            </motion.p>
          </AnimatePresence>

          <div aria-hidden="true" className="w-12 h-[1px] bg-[#A58A61]/70 mx-auto mb-5 sm:mb-6" />

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif font-normal tracking-[0.03em] leading-[1.03] text-[#FFFFFF] text-[clamp(2.35rem,5.6vw,5.1rem)] uppercase"
            style={{ textWrap: 'balance' }}
          >
            Where Every Moment Becomes Grand
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="mt-5 sm:mt-6 text-[15px] sm:text-lg text-[#E8E0D2]/90 max-w-2xl mx-auto leading-relaxed font-normal"
          >
            Discover a destination for exceptional stays, extraordinary celebrations and
            memorable experiences.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.44, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 sm:mt-10 flex flex-wrap items-center justify-center gap-3.5 sm:gap-5"
          >
            <button
              type="button"
              onClick={onBookStay}
              className="inline-flex items-center gap-3 px-7 sm:px-8 py-3.5 sm:py-4 bg-[#A58A61] text-[#171714] text-xs uppercase tracking-[0.15em] font-semibold hover:bg-[#E8E0D2] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Book Your Stay</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={onExplore}
              className="inline-flex items-center gap-3 px-7 sm:px-8 py-3.5 sm:py-4 border border-[#E8E0D2]/45 bg-[#171714]/55 text-[#FFFFFF] text-xs uppercase tracking-[0.15em] font-medium hover:border-[#FFFFFF] hover:bg-[#171714] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Explore Emperio</span>
              <ArrowDown className="w-4 h-4" />
            </button>
          </motion.div>
        </div>
      </div>

      {/* Minimalist Architectural Footer Strip (Zero Clutter, Zero Thumbnail Boxes) */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.65 }}
        className="relative z-20 w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-4 sm:pt-5 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 text-xs text-[#E8E0D2]/75"
      >
        <span>Kanpur Road · Alambagh, Lucknow</span>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 sm:gap-7">
          {HERO_SLIDES.map((slide, idx) => {
            const isActive = idx === activeSlideIndex;
            return (
              <button
                key={slide.id}
                type="button"
                onClick={() => setActiveSlideIndex(idx)}
                className={`relative pb-1 text-[11px] uppercase tracking-[0.14em] sm:tracking-[0.16em] transition-colors whitespace-nowrap cursor-pointer ${
                  isActive ? 'text-[#FFFFFF]' : 'text-[#E8E0D2]/55 hover:text-[#E8E0D2]'
                }`}
              >
                <span className="tabular-nums text-[#A58A61] mr-1.5">{slide.index}</span>
                <span>{slide.label}</span>
                {isActive && (
                  <motion.span
                    layoutId="hero-slide-bar"
                    className="absolute left-0 right-0 bottom-0 h-[1px] bg-[#A58A61]"
                  />
                )}
              </button>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
