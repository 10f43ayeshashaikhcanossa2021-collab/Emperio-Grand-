import { useEffect, useRef, useState } from 'react';
import { Building2 } from 'lucide-react';

interface CinematicVideoProps {
  src: string;
  mobileSrc?: string;
  fallbackSrc?: string;
  poster: string;
  alt: string;
  className?: string;
  videoClassName?: string;
  objectFit?: 'cover' | 'contain';
  trimStartSeconds?: number;
  trimEndSeconds?: number;
  fadeLoop?: boolean;
  lazy?: boolean;
  decorative?: boolean;
  fallbackTitle?: string;
}

export function CinematicVideo({
  src,
  mobileSrc,
  fallbackSrc,
  poster,
  alt,
  className = '',
  videoClassName = '',
  objectFit = 'cover',
  trimStartSeconds = 0,
  trimEndSeconds,
  fadeLoop = false,
  lazy = true,
  decorative = false,
  fallbackTitle = 'Hotel Emperio Grand',
}: CinematicVideoProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const [shouldLoad, setShouldLoad] = useState(!lazy);
  const [isVisible, setIsVisible] = useState(!lazy);
  const [isReady, setIsReady] = useState(false);
  const [useFallbackSrc, setUseFallbackSrc] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const [posterError, setPosterError] = useState(false);
  const [isLoopFading, setIsLoopFading] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [isMobileViewport, setIsMobileViewport] = useState(false);

  // Detect mobile viewport cleanly to serve lightweight mobile MP4 versions
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(max-width: 767px)');
    setIsMobileViewport(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setIsMobileViewport(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Respect prefers-reduced-motion dynamically
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const handleChange = (event: MediaQueryListEvent) => {
      setPrefersReducedMotion(event.matches);
    };
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  // Lazy-load near viewport and pause offscreen for mobile performance
  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setShouldLoad(true);
      setIsVisible(true);
      return;
    }

    const loadObserver = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoad(true);
          loadObserver.disconnect();
        }
      },
      { rootMargin: '260px 0px' },
    );

    const visibilityObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setIsVisible(entry.isIntersecting);
        }
      },
      { threshold: 0.05 },
    );

    if (lazy) {
      loadObserver.observe(el);
    }
    visibilityObserver.observe(el);

    return () => {
      loadObserver.disconnect();
      visibilityObserver.disconnect();
    };
  }, [lazy]);

  const resolvedSrc = useFallbackSrc && fallbackSrc
    ? fallbackSrc
    : isMobileViewport && mobileSrc
      ? mobileSrc
      : src;

  // Play / pause video smoothly based on viewport visibility & reduced motion
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !shouldLoad || prefersReducedMotion || videoError) return;

    video.muted = true;
    video.defaultMuted = true;

    if (isVisible) {
      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          // Graceful static poster remains visible if browser blocks autoplay
        });
      }
    } else if (!video.paused) {
      video.pause();
    }
  }, [isVisible, shouldLoad, prefersReducedMotion, videoError, resolvedSrc]);

  // High-frequency guard when trimming end slate so black ending never flashes
  useEffect(() => {
    if (!trimEndSeconds || prefersReducedMotion || videoError || !isVisible) return;

    const interval = window.setInterval(() => {
      const video = videoRef.current;
      if (!video || video.paused) return;

      const t = video.currentTime;
      if (fadeLoop) {
        setIsLoopFading(t >= trimEndSeconds - 0.25);
      }

      if (t >= trimEndSeconds) {
        video.currentTime = trimStartSeconds;
        if (fadeLoop) {
          window.setTimeout(() => setIsLoopFading(false), 60);
        }
      }
    }, 60);

    return () => window.clearInterval(interval);
  }, [trimEndSeconds, trimStartSeconds, fadeLoop, prefersReducedMotion, videoError, isVisible]);

  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (!video || !trimEndSeconds) return;

    const t = video.currentTime;
    if (fadeLoop) {
      setIsLoopFading(t >= trimEndSeconds - 0.25);
    }
    if (t >= trimEndSeconds) {
      video.currentTime = trimStartSeconds;
      if (fadeLoop) {
        window.setTimeout(() => setIsLoopFading(false), 60);
      }
    }
  };

  const handleVideoError = () => {
    if (!useFallbackSrc && fallbackSrc) {
      setUseFallbackSrc(true);
      setIsReady(false);
    } else {
      setVideoError(true);
    }
  };

  const fitClass = objectFit === 'contain' ? 'object-contain' : 'object-cover';

  return (
    <div
      ref={containerRef}
      aria-hidden={decorative ? true : undefined}
      role={decorative ? undefined : 'region'}
      aria-label={decorative ? undefined : alt}
      className={`relative overflow-hidden bg-[#171714] ${className}`}
    >
      {/* Static real photograph poster layer — prevents CLS and serves as reduced-motion / loading / error fallback */}
      {!posterError ? (
        <img
          src={poster}
          alt={decorative ? '' : alt}
          aria-hidden={decorative ? true : undefined}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setPosterError(true)}
          className={`absolute inset-0 w-full h-full ${fitClass} transition-opacity duration-500 ${
            isReady && !prefersReducedMotion && !videoError ? 'opacity-0 pointer-events-none' : 'opacity-100'
          }`}
        />
      ) : (
        <div
          className={`absolute inset-0 flex flex-col items-center justify-center bg-[#21201C] text-[#E8E0D2] p-6 transition-opacity duration-500 ${
            isReady && !prefersReducedMotion && !videoError ? 'opacity-0 pointer-events-none' : 'opacity-100'
          }`}
        >
          <Building2 className="w-8 h-8 text-[#A58A61] mb-3 opacity-80" strokeWidth={1.25} />
          <p className="font-serif text-lg tracking-wide text-center text-[#E8E0D2]">
            {fallbackTitle}
          </p>
        </div>
      )}

      {/* HTML5 Cinematic Video (skipped under prefers-reduced-motion) */}
      {!prefersReducedMotion && !videoError && (
        <video
          ref={videoRef}
          src={shouldLoad ? resolvedSrc : undefined}
          poster={poster}
          autoPlay
          muted
          loop={!trimEndSeconds}
          playsInline
          preload={shouldLoad ? 'auto' : 'none'}
          controls={false}
          disablePictureInPicture
          controlsList="nodownload noplaybackrate"
          aria-hidden={decorative ? true : undefined}
          aria-label={decorative ? undefined : alt}
          onCanPlay={() => setIsReady(true)}
          onPlaying={() => setIsReady(true)}
          onTimeUpdate={trimEndSeconds ? handleTimeUpdate : undefined}
          onError={handleVideoError}
          className={`relative w-full h-full ${fitClass} transition-opacity duration-300 ${
            isReady && !isLoopFading ? 'opacity-100' : isReady && isLoopFading ? 'opacity-20' : 'opacity-0'
          } ${videoClassName}`}
        />
      )}
    </div>
  );
}
