'use client';
import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '../ui/Button';
import { IconArrowRight } from '@tabler/icons-react';

const VIDEO_SRC = '/home/hero.mp4';
const POSTER = '/home/hero-banner.webp';

const EYEBROW = 'Done-for-you outbound for B2B teams';
const HEADLINE = 'Stop chasing opens. Start filling calendars.';
const COPY =
  'We run the campaigns that fill your calendar with qualified conversations, from first list to booked meeting.';

// Replace with your real numbers
const STATS = [
  { value: '3.4x', label: 'More booked meetings' },
  { value: '42%', label: 'Average reply rate' },
  { value: '14 days', label: 'To first meeting' },
];

const headlineBase = 'max-w-[26ch] leading-[1.02] font-medium tracking-tight text-balance';

/* ---------- hooks ---------- */

function useMediaQuery(query) {
  const subscribe = useCallback(
    (onChange) => {
      const media = window.matchMedia(query);
      media.addEventListener('change', onChange);
      return () => media.removeEventListener('change', onChange);
    },
    [query],
  );
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false,
  );
}

// false on the server and during hydration, true afterwards
const noopSubscribe = () => () => {};
function useHydrated() {
  return useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );
}

function useVideoToggle(autoPlay) {
  const [el, setEl] = useState(null);
  const [playing, setPlaying] = useState(false);
  const [ready, setReady] = useState(false);
  const userPaused = useRef(!autoPlay);

  // not named `ref`, so the React Compiler doesn't treat the returned object as ref-like
  const attachVideo = useCallback((node) => {
    setEl(node);
    if (!node) {
      setPlaying(false);
      setReady(false);
    }
  }, []);

  const toggle = useCallback(() => {
    if (!el) return;
    if (el.paused) {
      userPaused.current = false;
      el.play().catch(() => {});
    } else {
      userPaused.current = true;
      el.pause();
    }
  }, [el]);

  useEffect(() => {
    if (!el) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (el.readyState >= 3 && !el.paused) setReady(true);

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        if (!userPaused.current) el.play().catch(() => {});
      } else {
        el.pause();
      }
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [el]);

  const events = useMemo(
    () => ({
      onPlay: () => setPlaying(true),
      onPause: () => setPlaying(false),
      onPlaying: () => setReady(true), // first real frame is on screen
    }),
    [],
  );

  return { attachVideo, playing, ready, toggle, events };
}

function useScrollProgressFallback(sectionRef, enabled) {
  useEffect(() => {
    if (!enabled) return;
    if (typeof CSS !== 'undefined' && CSS.supports('animation-timeline: view()')) return;
    const el = sectionRef.current;
    if (!el) return;

    let raf = 0;
    const update = () => {
      raf = 0;
      const range = el.offsetHeight - window.innerHeight;
      const p = range > 0 ? Math.min(1, Math.max(0, -el.getBoundingClientRect().top / range)) : 0;
      el.style.setProperty('--p', p.toFixed(4));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [sectionRef, enabled]);
}

/* ---------- small pieces ---------- */

function PlayToggle({ playing, onToggle, className = '' }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={playing ? 'Pause video' : 'Play video'}
      className={`absolute z-30 inline-flex size-11 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-sm transition-colors duration-200 hover:bg-black/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white motion-reduce:transition-none ${className}`}
    >
      <svg width="14" height="16" viewBox="0 0 14 16" fill="currentColor" aria-hidden="true">
        {playing ? (
          <>
            <rect x="1" y="0" width="4" height="16" rx="1" />
            <rect x="9" y="0" width="4" height="16" rx="1" />
          </>
        ) : (
          <path d="M2 1.2v13.6a.6.6 0 0 0 .92.5l10.2-6.8a.6.6 0 0 0 0-1L2.92.7A.6.6 0 0 0 2 1.2Z" />
        )}
      </svg>
    </button>
  );
}

function Eyebrow() {
  return (
    <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-3 py-1.5 text-xs font-medium text-foreground backdrop-blur-sm">
      <span className="relative flex size-2">
        <span className="absolute inline-flex h-full w-full rounded-full bg-primary opacity-60 motion-safe:animate-ping" />
        <span className="relative inline-flex size-2 rounded-full bg-primary" />
      </span>
      {EYEBROW}
    </span>
  );
}

function Stats({ className = '' }) {
  return (
    <dl className={`flex items-start gap-8 ${className}`}>
      {STATS.map((s) => (
        <div key={s.label} className="grid gap-1">
          <dt className="order-2 text-xs text-muted-foreground">{s.label}</dt>
          <dd className="text-2xl leading-none font-medium tracking-tight text-foreground">
            {s.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}

/**
 * Poster (real <Image>) sits underneath, the video mounts on top with
 * opacity-0 and fades in once it is actually playing.
 */
function HeroMedia({
  enabled,
  autoPlay,
  attachVideo,
  events,
  ready,
  wrapperClass = '',
  videoClass = '',
}) {
  return (
    <div className={`absolute inset-0 ${wrapperClass}`}>
      <Image
        src={POSTER}
        alt=""
        fill
        priority
        sizes="(max-width: 1280px) 100vw, 1280px"
        className="object-cover"
        aria-hidden="true"
      />
      {enabled && (
        <video
          ref={attachVideo}
          onPlay={events.onPlay}
          onPause={events.onPause}
          onPlaying={events.onPlaying}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 motion-reduce:transition-none ${
            ready ? 'opacity-100' : 'opacity-0'
          } ${videoClass}`}
          src={VIDEO_SRC}
          autoPlay={autoPlay}
          loop
          muted
          playsInline
          preload={autoPlay ? 'auto' : 'metadata'}
        />
      )}
    </div>
  );
}

function HeroCopy({ onVideo = false }) {
  return (
    <div className="grid max-w-[50ch] gap-5">
      <p
        className={`text-base leading-relaxed md:text-lg ${
          onVideo ? 'text-white/85' : 'text-muted-foreground'
        }`}
      >
        {COPY}
      </p>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
        <Link href="#contact" className="btn btn-primary">
          <Button size="xl" pill rightIcon={<IconArrowRight stroke="1.75" />} iconMotion="arrow">
            Book a call
          </Button>
        </Link>
        <Link href="#work">
          <Button
            variant="link"
            className={
              onVideo
                ? 'text-white decoration-white/50 hover:decoration-white'
                : 'text-foreground decoration-foreground/30 hover:decoration-primary'
            }
          >
            See our work
          </Button>
        </Link>
      </div>
    </div>
  );
}

/* ---------- layouts ---------- */

// Mobile + reduced motion
function StaticHero({ reduced, enabled }) {
  const { attachVideo, playing, ready, toggle, events } = useVideoToggle(!reduced);

  return (
    <section
      id="hero-section"
      className="content-container section-padding motion-reduce:block sm:hidden"
    >
      <Eyebrow />
      <h1 className={`${headlineBase} text-[clamp(30px,9vw,56px)]`}>{HEADLINE}</h1>

      <div className="relative mt-8 aspect-video overflow-hidden rounded-xl">
        <HeroMedia
          enabled={enabled}
          autoPlay={!reduced}
          attachVideo={attachVideo}
          events={events}
          ready={ready}
        />
        {enabled && (
          <PlayToggle
            playing={playing}
            onToggle={toggle}
            className="right-3 bottom-3 sm:right-5 sm:bottom-5"
          />
        )}
      </div>

      <div className="mt-6">
        <HeroCopy />
      </div>

      <Stats className="mt-10 justify-between border-t border-border pt-6" />
    </section>
  );
}

// Desktop scroll-pinned
function PinnedHero({ enabled }) {
  const sectionRef = useRef(null);
  const { attachVideo, playing, ready, toggle, events } = useVideoToggle(true);

  useScrollProgressFallback(sectionRef, enabled);

  return (
    <section
      id="hero-pinned"
      ref={sectionRef}
      className="hero-pinned relative hidden h-[160svh] motion-reduce:hidden sm:block"
    >
      <div className="sticky top-0 h-svh overflow-hidden">
        <div className="content-container h-full">
          <div className="relative h-full">
            <div className="hero-head absolute inset-x-0 top-[max(2rem,6svh)] z-20 flex items-end justify-between gap-10 will-change-[transform,opacity]">
              <div>
                <Eyebrow />
                <h1 className={`${headlineBase} text-[min(4vw,7svh,3.75rem)]`}>{HEADLINE}</h1>
              </div>
              <Stats className="hidden pb-2 lg:flex" />
            </div>
          </div>
        </div>

        <div className="hero-frame absolute inset-0 z-10 overflow-hidden will-change-[clip-path]">
          <HeroMedia
            enabled={enabled}
            autoPlay
            attachVideo={attachVideo}
            events={events}
            ready={ready}
            wrapperClass="hero-video pointer-events-none transform-gpu will-change-transform"
          />

          <div className="absolute inset-0 bg-black/15" />
          <div className="hero-shade absolute inset-0 bg-linear-to-t from-black/85 via-black/35 to-black/10" />

          <div className="hero-content content-container absolute inset-x-0 bottom-0 grid gap-4 pb-[calc(var(--gap)+var(--pad)+0.75rem)] text-white will-change-[transform,opacity]">
            <p aria-hidden="true" className={`${headlineBase} text-[clamp(28px,4vw,60px)]`}>
              {HEADLINE}
            </p>
            <HeroCopy onVideo />
          </div>
        </div>

        {enabled && <PlayToggle playing={playing} onToggle={toggle} className="hero-play" />}
      </div>
    </section>
  );
}

/* ---------- export ---------- */

export function Hero() {
  const reduced = useMediaQuery('(prefers-reduced-motion: reduce)');
  const isWide = useMediaQuery('(min-width: 640px)');
  const hydrated = useHydrated();

  // Both layouts are always in the HTML (CSS picks one), so there's no
  // layout swap after hydration. Only the active layout mounts its <video>.
  const pinnedOn = hydrated && isWide && !reduced;
  const staticOn = hydrated && (!isWide || reduced);

  return (
    <>
      <StaticHero reduced={reduced} enabled={staticOn} />
      <PinnedHero enabled={pinnedOn} />
    </>
  );
}
