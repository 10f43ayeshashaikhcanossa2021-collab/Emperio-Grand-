import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Film, Instagram, Pause, Play, X } from 'lucide-react';
import {
  HOTEL_CONTACT,
  SOCIAL_UPDATES,
  type EnquiryCategory,
  type SocialUpdateItem,
} from '../data/hotelData';
import { EditorialImage } from './EditorialImage';
import { TiltCard3D } from './TiltCard3D';

interface SocialMediaUpdatesSectionProps {
  onEnquireFromPost?: (category: EnquiryCategory, heading: string) => void;
}

type FilterOption = 'All' | 'Reels' | 'Weddings & Banquets' | 'Culinary & Stay';

const FILTER_OPTIONS: FilterOption[] = [
  'All',
  'Reels',
  'Weddings & Banquets',
  'Culinary & Stay',
];

export function SocialMediaUpdatesSection({ onEnquireFromPost }: SocialMediaUpdatesSectionProps) {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('All');
  const [selectedPost, setSelectedPost] = useState<SocialUpdateItem | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isHoverPaused, setIsHoverPaused] = useState(false);

  // Respect prefers-reduced-motion on mount
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) {
      setIsPlaying(false);
    }
    const handleChange = (e: MediaQueryListEvent) => {
      if (e.matches) setIsPlaying(false);
    };
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  useEffect(() => {
    if (!selectedPost) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedPost(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedPost]);

  const filteredPosts = SOCIAL_UPDATES.filter((item) => {
    if (activeFilter === 'All') return true;
    if (activeFilter === 'Reels') return item.format === 'Reel';
    return item.category === activeFilter;
  });

  // Ensure each half of the marquee track contains at least 6 wide cards for a seamless 50% loop on ultra-wide viewports
  const baseGroup =
    filteredPosts.length < 6 ? [...filteredPosts, ...filteredPosts] : filteredPosts;
  const marqueeTrackItems = [...baseGroup, ...baseGroup];

  const isMarqueePaused = !isPlaying || isHoverPaused || Boolean(selectedPost);

  const handleEnquirePost = (post: SocialUpdateItem) => {
    setSelectedPost(null);
    if (!onEnquireFromPost) return;
    const category: EnquiryCategory =
      post.category === 'Weddings & Banquets'
        ? 'Weddings & Banquet Hall'
        : 'Dining & Rooftop Lounge';
    onEnquireFromPost(category, post.title);
  };

  return (
    <section
      id="social-updates"
      className="bg-[#E8E0D2] text-[#171714] py-20 sm:py-28 lg:py-32 border-t border-[#171714]/10 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Editorial Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-10 lg:mb-14">
          <div className="lg:col-span-7">
            <p className="text-xs uppercase tracking-[0.22em] text-[#786B5D] mb-4">
              07 · Social Media Updates · {HOTEL_CONTACT.instagramHandle}
            </p>
            <h2 className="font-serif text-[clamp(2.2rem,4vw,3.65rem)] leading-[1.06] text-[#171714] uppercase text-balance">
              Moments Shared From Emperio Grand
            </h2>
          </div>

          <div className="lg:col-span-5 flex flex-col lg:items-end gap-5">
            <p className="text-[15px] leading-relaxed text-[#171714]/80 max-w-md lg:text-right">
              Recent wedding seasons, banquet evenings, and dining highlights shared directly from
              our Instagram journal in Alambagh, Lucknow.
            </p>
            <a
              href={HOTEL_CONTACT.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-6 py-3.5 bg-[#171714] text-[#E8E0D2] text-xs uppercase tracking-[0.15em] font-semibold hover:bg-[#A58A61] hover:text-[#171714] transition-colors whitespace-nowrap shrink-0"
            >
              <Instagram className="w-4 h-4" />
              <span>Follow {HOTEL_CONTACT.instagramHandle}</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Play/Pause Stories Control + Clean Filter Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-y border-[#171714]/15 py-4 mb-10">
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setIsPlaying((prev) => !prev)}
              aria-pressed={isPlaying}
              className="inline-flex items-center gap-2 px-4 py-2 bg-[#F5F1EA] border border-[#171714]/20 text-[#171714] text-xs uppercase tracking-[0.12em] font-semibold hover:border-[#A58A61] hover:bg-[#FFFFFF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {isPlaying ? (
                <>
                  <Pause className="w-3.5 h-3.5 text-[#A58A61]" />
                  <span>Pause Stories</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 text-[#A58A61]" />
                  <span>Play Stories</span>
                </>
              )}
            </button>

            <span className="hidden sm:inline-block w-[1px] h-5 bg-[#171714]/15" aria-hidden="true" />

            <div className="flex flex-wrap items-center gap-1">
              {FILTER_OPTIONS.map((option) => {
                const isSelected = activeFilter === option;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setActiveFilter(option)}
                    className={`px-3.5 py-2 text-xs uppercase tracking-[0.13em] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isSelected
                        ? 'bg-[#171714] text-[#E8E0D2] font-semibold'
                        : 'text-[#786B5D] hover:text-[#171714]'
                    }`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          </div>

          <p className="text-xs text-[#786B5D] tabular-nums">
            {filteredPosts.length} updates · Hover or click any card to read
          </p>
        </div>
      </div>

      {/* Full-Width Continuous Horizontal Story Marquee Stage */}
      <div
        className="relative w-full overflow-hidden py-3"
        onMouseEnter={() => setIsHoverPaused(true)}
        onMouseLeave={() => setIsHoverPaused(false)}
        onFocusCapture={() => setIsHoverPaused(true)}
        onBlurCapture={() => setIsHoverPaused(false)}
      >
        {/* Subtle Warm Ivory Edge Gradient Masks */}
        <div
          aria-hidden="true"
          className="pointer-events-none hidden sm:block absolute inset-y-0 left-0 w-16 lg:w-28 z-10 bg-gradient-to-r from-[#E8E0D2] to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none hidden sm:block absolute inset-y-0 right-0 w-16 lg:w-28 z-10 bg-gradient-to-l from-[#E8E0D2] to-transparent"
        />

        <div
          key={activeFilter}
          className={`flex w-max gap-6 pr-6 animate-emperio-marquee ${
            isMarqueePaused ? 'marquee-paused' : ''
          }`}
        >
          {marqueeTrackItems.map((item, idx) => {
            const isDuplicate = idx >= baseGroup.length;
            return (
              <article
                key={`${item.id}-${idx}`}
                aria-hidden={isDuplicate ? true : undefined}
                className="w-[285px] sm:w-[325px] lg:w-[360px] shrink-0"
              >
                <TiltCard3D intensity={3} className="h-full">
                  <button
                    type="button"
                    tabIndex={isDuplicate ? -1 : 0}
                    onClick={() => setSelectedPost(item)}
                    className="group w-full h-full text-left flex flex-col rounded-none overflow-hidden bg-[#F5F1EA] border border-[#171714]/15 shadow-lg hover:shadow-2xl transition-shadow duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#A58A61]"
                  >
                    {/* Upper Visual Portrait Stage */}
                    <div className="relative w-full aspect-[4/3] bg-[#171714] overflow-hidden">
                      <EditorialImage
                        src={item.image}
                        alt={isDuplicate ? '' : item.imageAlt}
                        className="w-full h-full"
                        imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                        fallbackTitle={item.title}
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-[#171714]/80 via-[#171714]/15 to-transparent"
                      />

                      {/* Clean Format Indicator Top Right */}
                      <div className="absolute top-3.5 right-3.5 text-[#E8E0D2]/90">
                        {item.format === 'Reel' ? (
                          <Film className="w-4 h-4 drop-shadow" aria-hidden="true" />
                        ) : (
                          <Instagram className="w-4 h-4 drop-shadow" aria-hidden="true" />
                        )}
                      </div>

                      {/* Clean Unboxed Metadata Over Scrim */}
                      <div className="absolute inset-x-5 bottom-4 flex items-center justify-between gap-2 text-[11px] uppercase tracking-[0.16em] text-[#E8E0D2]">
                        <span className="text-[#A58A61] font-medium">
                          {item.format} · {item.category}
                        </span>
                      </div>
                    </div>

                    {/* Lower Editorial Story Card */}
                    <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between gap-5">
                      <div>
                        <h3 className="font-serif text-2xl leading-snug text-[#171714] group-hover:text-[#786B5D] transition-colors">
                          {item.title}
                        </h3>
                        <p className="mt-3 text-sm text-[#171714]/75 leading-relaxed line-clamp-3">
                          “{item.caption}”
                        </p>
                      </div>

                      <div className="pt-4 border-t border-[#171714]/10 flex items-center justify-between gap-3 text-xs">
                        <span className="font-medium text-[#171714] tracking-wide">
                          {item.handle}
                        </span>
                        <span className="inline-flex items-center gap-1 uppercase tracking-[0.14em] text-[#786B5D] group-hover:text-[#171714] transition-colors whitespace-nowrap">
                          <span>View Story</span>
                          <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </span>
                      </div>
                    </div>
                  </button>
                </TiltCard3D>
              </article>
            );
          })}
        </div>
      </div>

      {/* Editorial Dispatch Modal */}
      <AnimatePresence>
        {selectedPost && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="social-post-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#141310]/85"
            onClick={() => setSelectedPost(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl bg-[#E8E0D2] text-[#171714] border border-[#171714]/15 grid grid-cols-1 md:grid-cols-12 overflow-hidden shadow-2xl"
            >
              <button
                type="button"
                aria-label="Close social media update"
                onClick={() => setSelectedPost(null)}
                className="absolute top-4 right-4 z-10 w-10 h-10 flex items-center justify-center bg-[#171714] text-[#E8E0D2] hover:bg-[#A58A61] hover:text-[#171714] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="md:col-span-6 aspect-[4/3] md:aspect-auto md:min-h-[420px] bg-[#171714]">
                <EditorialImage
                  src={selectedPost.image}
                  alt={selectedPost.imageAlt}
                  className="w-full h-full"
                  fallbackTitle={selectedPost.title}
                />
              </div>

              <div className="md:col-span-6 p-7 sm:p-10 flex flex-col justify-between gap-8">
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-[#786B5D] mb-3">
                    {selectedPost.handle} · {selectedPost.format} · {selectedPost.category}
                  </p>
                  <h3
                    id="social-post-modal-title"
                    className="font-serif text-2xl sm:text-3xl text-[#171714] leading-tight mb-5"
                  >
                    {selectedPost.title}
                  </h3>
                  <div className="w-12 h-[1px] bg-[#A58A61] mb-5" />
                  <p className="text-[15px] leading-[1.8] text-[#171714]/85">
                    {selectedPost.caption}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-6 border-t border-[#171714]/15">
                  <a
                    href={selectedPost.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#171714] text-[#E8E0D2] text-xs uppercase tracking-[0.14em] font-semibold hover:bg-[#A58A61] hover:text-[#171714] transition-colors whitespace-nowrap shrink-0"
                  >
                    <Instagram className="w-4 h-4" />
                    <span>View on Instagram</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>

                  {onEnquireFromPost && (
                    <button
                      type="button"
                      onClick={() => handleEnquirePost(selectedPost)}
                      className="inline-flex items-center gap-2 px-5 py-3.5 border border-[#171714]/30 text-[#171714] text-xs uppercase tracking-[0.14em] hover:border-[#171714] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>Enquire Now</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
