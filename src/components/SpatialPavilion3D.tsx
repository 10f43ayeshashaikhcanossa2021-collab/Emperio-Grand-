import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, ArrowRight, ArrowUpRight, MoveHorizontal } from 'lucide-react';
import { SPATIAL_STATIONS, type EnquiryCategory } from '../data/hotelData';
import {
  createConfiguredRenderer,
  detectSoftwareWebGL,
  disposeSceneResources,
} from '../three/threeUtils';

interface SpatialPavilion3DProps {
  onEnquireSpace?: (category: EnquiryCategory, title: string) => void;
}

const STATION_META: Record<
  string,
  { highlight: string; category: EnquiryCategory; ctaText: string }
> = {
  facade: {
    highlight: 'Plot No. 16, Kanpur Road · Bargawan, LDA Colony',
    category: 'General Enquiry',
    ctaText: 'Enquire & Directions',
  },
  lobby: {
    highlight: 'Front Desk Support · Sculpted Timber Reception Atrium',
    category: 'Room & Suite Stay',
    ctaText: 'Reserve Your Stay',
  },
  rooms: {
    highlight: 'Business Class Rooms & Suites · Check-In 12:00 PM',
    category: 'Room & Suite Stay',
    ctaText: 'Enquire About Rooms',
  },
  banquet: {
    highlight: 'Indoor Air-Conditioned Venue · Weddings & Events',
    category: 'Weddings & Banquet Hall',
    ctaText: 'Plan Your Event',
  },
  rooftop: {
    highlight: 'Humming Hour Rooftop Café · Open-Air Pergolas',
    category: 'Humming Hour Rooftop Café',
    ctaText: 'Enquire About Rooftop Café',
  },
};

// Reusable module-scope Three.js helpers (zero per-frame allocations)
const _motePos = new THREE.Vector3();
const _moteQuat = new THREE.Quaternion();
const _moteScale = new THREE.Vector3(1, 1, 1);
const _moteMat4 = new THREE.Matrix4();

export function SpatialPavilion3D({ onEnquireSpace }: SpatialPavilion3DProps) {
  const [activeIndex, setActiveIndex] = useState<number>(1);
  const [cardTilt, setCardTilt] = useState<{ rx: number; ry: number; gx: number; gy: number }>({
    rx: 0,
    ry: 0,
    gx: 50,
    gy: 45,
  });
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [prefersReduced, setPrefersReduced] = useState<boolean>(false);

  const webglBgRef = useRef<HTMLDivElement>(null);
  const pointerParallaxRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const dragStartXRef = useRef<number | null>(null);
  const dragDeltaXRef = useRef<number>(0);

  const total = SPATIAL_STATIONS.length;
  const activeStation = SPATIAL_STATIONS[activeIndex];
  const activeMeta = STATION_META[activeStation.id] ?? {
    highlight: 'Hotel Emperio Grand · Alambagh, Lucknow',
    category: 'General Enquiry' as EnquiryCategory,
    ctaText: 'Make an Enquiry',
  };

  const stepBy = (delta: number) => {
    setActiveIndex((prev) => (prev + delta + total) % total);
  };

  // Respect prefers-reduced-motion dynamically
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReduced(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setPrefersReduced(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Automatically swipe to the next architectural space every 10 seconds
  useEffect(() => {
    if (prefersReduced || isDragging) return;

    const timer = window.setInterval(() => {
      if (document.visibilityState === 'visible') {
        setActiveIndex((prev) => (prev + 1) % total);
      }
    }, 10000);

    return () => window.clearInterval(timer);
  }, [activeIndex, prefersReduced, isDragging, total]);

  // Subtle WebGL ambient depth backdrop: drifting golden embers + slim halo arcs
  useEffect(() => {
    const container = webglBgRef.current;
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
      42,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      40,
    );
    camera.position.set(0, 0, 9);

    // Two delicate champagne-gold architectural halo rings floating deep behind the 3D cards
    const haloMat = new THREE.MeshBasicMaterial({
      color: 0xa58a61,
      transparent: true,
      opacity: 0.22,
    });
    const outerHalo = new THREE.Mesh(
      new THREE.TorusGeometry(4.4, 0.012, 8, isSoftwareGl ? 64 : 120),
      haloMat,
    );
    outerHalo.position.set(0, 0.1, -3.8);
    outerHalo.rotation.x = Math.PI * 0.42;
    scene.add(outerHalo);

    const innerHalo = new THREE.Mesh(
      new THREE.TorusGeometry(3.25, 0.009, 8, isSoftwareGl ? 56 : 100),
      haloMat,
    );
    innerHalo.position.set(0, 0.1, -3.2);
    innerHalo.rotation.x = -Math.PI * 0.36;
    scene.add(innerHalo);

    // 96 instanced golden atmosphere motes drifting smoothly in depth
    const moteCount = isSoftwareGl ? 48 : 96;
    const moteGeo = new THREE.OctahedronGeometry(0.022, 0);
    const moteMat = new THREE.MeshBasicMaterial({
      color: 0xe8d0a4,
      transparent: true,
      opacity: 0.55,
    });
    const motes = new THREE.InstancedMesh(moteGeo, moteMat, moteCount);
    const seeds = Array.from({ length: moteCount }, (_, i) => ({
      x: ((Math.sin(i * 19.7) * 0.5 + Math.cos(i * 7.3) * 0.5) * 9.5),
      y: ((i * 0.67) % 6.5) - 3.25,
      z: -5.5 + ((i * 1.13) % 7.5),
      speed: 0.12 + (i % 5) * 0.04,
      scale: 0.5 + (i % 4) * 0.25,
    }));
    seeds.forEach((s, i) => {
      _motePos.set(s.x, s.y, s.z);
      _moteScale.setScalar(s.scale);
      _moteMat4.compose(_motePos, _moteQuat, _moteScale);
      motes.setMatrixAt(i, _moteMat4);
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

    const isVisibleRef = { current: false };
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
          frameId = window.setTimeout(cb, 85);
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
        outerHalo.rotation.z = elapsed * 0.08;
        innerHalo.rotation.z = -elapsed * 0.11;

        for (let i = 0; i < moteCount; i++) {
          const s = seeds[i];
          const yWrapped = (((s.y + elapsed * s.speed + 3.5) % 7) - 3.5);
          _motePos.set(s.x + Math.sin(elapsed * 0.45 + i) * 0.16, yWrapped, s.z);
          _moteScale.setScalar(s.scale);
          _moteMat4.compose(_motePos, _moteQuat, _moteScale);
          motes.setMatrixAt(i, _moteMat4);
        }
        motes.instanceMatrix.needsUpdate = true;
      }

      camera.position.x = THREE.MathUtils.damp(
        camera.position.x,
        pointerParallaxRef.current.x * 0.45,
        3.5,
        delta,
      );
      camera.position.y = THREE.MathUtils.damp(
        camera.position.y,
        pointerParallaxRef.current.y * 0.25,
        3.5,
        delta,
      );
      camera.lookAt(0, 0, -1.5);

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
      { rootMargin: '120px 0px', threshold: 0.01 },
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

  const handleStagePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;

    pointerParallaxRef.current.x = (nx - 0.5) * 2;
    pointerParallaxRef.current.y = -(ny - 0.5) * 2;

    if (dragStartXRef.current !== null) {
      dragDeltaXRef.current = e.clientX - dragStartXRef.current;
    }

    setCardTilt({
      rx: (0.5 - ny) * 8,
      ry: (nx - 0.5) * 10,
      gx: nx * 100,
      gy: ny * 100,
    });
  };

  const handleStagePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragStartXRef.current = e.clientX;
    dragDeltaXRef.current = 0;
    setIsDragging(true);
  };

  const handleStagePointerUp = () => {
    if (dragStartXRef.current !== null) {
      if (dragDeltaXRef.current > 48) {
        stepBy(-1);
      } else if (dragDeltaXRef.current < -48) {
        stepBy(1);
      }
    }
    dragStartXRef.current = null;
    dragDeltaXRef.current = 0;
    setIsDragging(false);
  };

  const handleStagePointerLeave = () => {
    handleStagePointerUp();
    setCardTilt({ rx: 0, ry: 0, gx: 50, gy: 45 });
  };

  // Compute signed shortest circular offset (-2, -1, 0, +1, +2)
  const getRelativeOffset = (index: number) => {
    let diff = index - activeIndex;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  return (
    <section
      id="spatial-tour"
      aria-label="Architectural 3D Space Panorama"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          stepBy(1);
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          stepBy(-1);
        }
      }}
      className="relative w-full bg-[#141310] text-[#FFFFFF] py-16 sm:py-20 lg:py-24 overflow-hidden border-y border-white/10 focus:outline-none"
    >
      {/* Crossfading Atmospheric Backdrop from Active Real Emperio Photograph */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.img
            key={activeStation.id}
            src={activeStation.image}
            alt=""
            decoding="async"
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 0.2, scale: 1.03 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="w-full h-full object-cover grayscale-[35%]"
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-b from-[#141310] via-[#141310]/70 to-[#141310]" />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 68% 54% at 50% 52%, rgba(165, 138, 97, 0.14) 0%, rgba(20, 19, 16, 0.92) 76%)',
          }}
        />
      </div>

      {/* Subtle WebGL Ambient Champagne Dust & Thin Orbital Halo Layer */}
      <div
        ref={webglBgRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] w-full h-full opacity-80"
      />

      <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Clean Editorial Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-white/12">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-[#A58A61] mb-3">
              Architectural Panorama · Drag or Click Frames
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.8vw,3.35rem)] leading-[1.06] uppercase text-[#FFFFFF]">
              Step Inside Every Grand Space
            </h2>
          </div>

          <div className="flex items-center gap-4 self-start md:self-end shrink-0">
            <span className="font-serif text-xl text-[#E8E0D2] tabular-nums">
              {activeStation.index} <span className="text-[#786B5D]">/ 0{total}</span>
            </span>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => stepBy(-1)}
                aria-label="Previous architectural space"
                className="w-11 h-11 border border-white/20 text-[#E8E0D2] hover:border-[#A58A61] hover:text-[#A58A61] transition-colors inline-flex items-center justify-center cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => stepBy(1)}
                aria-label="Next architectural space"
                className="w-11 h-11 border border-white/20 text-[#E8E0D2] hover:border-[#A58A61] hover:text-[#A58A61] transition-colors inline-flex items-center justify-center cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Interactive 3D Curved Gallery Stage */}
        <div
          onPointerMove={handleStagePointerMove}
          onPointerDown={handleStagePointerDown}
          onPointerUp={handleStagePointerUp}
          onPointerLeave={handleStagePointerLeave}
          style={{
            perspective: '1850px',
            perspectiveOrigin: '50% 48%',
          }}
          className={`relative mt-10 sm:mt-12 h-[300px] sm:h-[440px] lg:h-[510px] w-full flex items-center justify-center select-none ${
            isDragging ? 'cursor-grabbing' : 'cursor-grab'
          }`}
        >
          <div
            style={{ transformStyle: 'preserve-3d' }}
            className="relative w-full h-full flex items-center justify-center"
          >
            {SPATIAL_STATIONS.map((station, idx) => {
              const offset = getRelativeOffset(idx);
              const absOffset = Math.abs(offset);
              const isCenter = offset === 0;

              // Curved semicircular 3D transforms
              const translateXPercent =
                offset === 0
                  ? 0
                  : offset === 1
                    ? 56
                    : offset === -1
                      ? -56
                      : offset > 0
                        ? 96
                        : -96;
              const translateZPx = isCenter ? 70 : absOffset === 1 ? -190 : -380;
              const rotateYDeg = offset * -24;
              const scaleVal = isCenter ? 1 : absOffset === 1 ? 0.84 : 0.66;
              const zIndex = 30 - absOffset * 10;
              const opacityVal = isCenter ? 1 : absOffset === 1 ? 0.82 : 0.42;

              return (
                <motion.div
                  key={station.id}
                  onClick={() => {
                    if (!isCenter && Math.abs(dragDeltaXRef.current) < 8) {
                      setActiveIndex(idx);
                    }
                  }}
                  animate={{
                    x: `${translateXPercent}%`,
                    z: translateZPx,
                    rotateY: isCenter ? rotateYDeg + cardTilt.ry : rotateYDeg,
                    rotateX: isCenter ? cardTilt.rx : 0,
                    scale: scaleVal,
                    opacity: opacityVal,
                  }}
                  transition={{
                    type: 'spring',
                    stiffness: 190,
                    damping: 26,
                    mass: 0.9,
                  }}
                  style={{
                    zIndex,
                    transformStyle: 'preserve-3d',
                  }}
                  className={`absolute w-[84%] sm:w-[68%] md:w-[58%] lg:w-[52%] aspect-[16/10] ${
                    isCenter ? '' : 'cursor-pointer group'
                  }`}
                >
                  <div
                    className={`relative w-full h-full overflow-hidden border transition-colors duration-500 shadow-[0_32px_70px_rgba(0,0,0,0.75)] ${
                      isCenter
                        ? 'border-[#A58A61]/70 bg-[#171714]'
                        : 'border-white/15 hover:border-[#A58A61]/55 bg-[#171714]'
                    }`}
                  >
                    <img
                      src={station.image}
                      alt={station.title}
                      loading="lazy"
                      decoding="async"
                      draggable={false}
                      referrerPolicy="no-referrer"
                      className={`w-full h-full object-cover transition-all duration-700 ${
                        isCenter
                          ? 'grayscale-0 brightness-100 scale-[1.01]'
                          : 'grayscale-[82%] brightness-[0.55] group-hover:grayscale-[30%] group-hover:brightness-75'
                      }`}
                    />

                    {/* Subtle Interactive Specular Light Sweep on Active 3D Frame */}
                    {isCenter && (
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0"
                        style={{
                          background: `radial-gradient(circle at ${cardTilt.gx}% ${cardTilt.gy}%, rgba(232,224,210,0.16), transparent 52%)`,
                        }}
                      />
                    )}

                    {/* Lower Measured Scrim & In-Frame Numbering */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#141310]/85 via-[#141310]/30 to-transparent"
                    />
                    <div className="pointer-events-none absolute bottom-4 left-5 right-5 flex items-baseline justify-between gap-3">
                      <span className="text-[11px] uppercase tracking-[0.2em] text-[#E8E0D2]/90">
                        <span className="text-[#A58A61] tabular-nums mr-2">{station.index}</span>
                        {station.label}
                      </span>
                      {!isCenter && (
                        <span className="text-[10px] uppercase tracking-[0.16em] text-[#A58A61] opacity-0 group-hover:opacity-100 transition-opacity">
                          Focus Space
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Architectural Floor Reflection Beneath Active Plate */}
                  {isCenter && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none hidden sm:block absolute -bottom-10 inset-x-6 h-10 opacity-25 overflow-hidden"
                      style={{
                        transform: 'scaleY(-1)',
                        maskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.6), transparent)',
                        WebkitMaskImage:
                          'linear-gradient(to bottom, rgba(0,0,0,0.6), transparent)',
                      }}
                    >
                      <img
                        src={station.image}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        draggable={false}
                        className="w-full h-36 object-cover object-bottom blur-[2px]"
                      />
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Active Space Editorial Details & Direct Navigation Bar */}
        <div className="mt-10 sm:mt-14 pt-8 border-t border-white/12 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStation.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              >
                <p className="text-xs uppercase tracking-[0.18em] text-[#A58A61] mb-2">
                  {activeMeta.highlight}
                </p>
                <h3 className="font-serif text-3xl sm:text-4xl text-[#FFFFFF] leading-tight">
                  {activeStation.index}. {activeStation.title}
                </h3>
                <p className="mt-2.5 text-sm sm:text-base text-[#E8E0D2]/80 leading-relaxed">
                  {activeStation.description}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Interactive Chapter Selector Tabs + Space Action CTA */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 lg:gap-6">
            <div className="flex flex-wrap items-center gap-1.5">
              {SPATIAL_STATIONS.map((station, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={station.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`px-3.5 py-2 text-xs uppercase tracking-[0.12em] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-[#A58A61] text-[#171714] font-semibold'
                        : 'text-[#E8E0D2]/75 hover:text-[#FFFFFF] border border-white/12 hover:border-white/30'
                    }`}
                  >
                    <span className="tabular-nums mr-1.5 opacity-75">{station.index}</span>
                    {station.label}
                  </button>
                );
              })}
            </div>

            {onEnquireSpace && (
              <button
                type="button"
                onClick={() => onEnquireSpace(activeMeta.category, activeStation.title)}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 border border-[#A58A61]/70 text-[#E8E0D2] text-xs uppercase tracking-[0.14em] hover:bg-[#A58A61] hover:text-[#171714] hover:border-[#A58A61] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>{activeMeta.ctaText}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Subtle Drag Affordance Note on Touch/Desktop */}
        <div className="mt-5 flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-[#786B5D]">
          <MoveHorizontal className="w-3.5 h-3.5 text-[#A58A61]" />
          <span>Drag stage or use arrow keys to rotate architectural perspective</span>
        </div>
      </div>
    </section>
  );
}
