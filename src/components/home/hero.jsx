'use client';
import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { Button } from '../ui/Button';
import { IconArrowRight, IconCirclePlay, IconCircleStop } from '@tabler/icons-react';

const VIDEO_SRC = '/home/hero.mp4';
const POSTER = '/home/hero-banner.webp';

const STAT_KEYS = ['bookedMeetings', 'replyRate', 'firstMeeting'];

const headlineBase = 'max-w-[26ch] leading-[1.02] font-medium tracking-tight text-balance';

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
      onPlaying: () => setReady(true),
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

function PlayToggle({ playing, onToggle, className = '' }) {
  const t = useTranslations('Hero');

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={playing ? t('pauseVideoLabel') : t('playVideoLabel')}
      className={`absolute z-30 inline-flex size-14 cursor-pointer items-center justify-center rounded-full text-white/40 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white motion-reduce:transition-none ${className}`}
    >
      {playing ? (
        <>
          <IconCircleStop stroke={1} size={10} className="size-10" />
        </>
      ) : (
        <IconCirclePlay stroke={1} className="size-10" />
      )}
    </button>
  );
}

function Stats({ className = '' }) {
  const t = useTranslations('Hero');

  return (
    <dl className={`flex items-start gap-8 ${className}`}>
      {STAT_KEYS.map((key) => {
        const label = t(`stats.${key}.label`);
        const value = t(`stats.${key}.value`);
        return (
          <div key={key} className="grid gap-1">
            <dt className="order-2 text-xs text-muted-foreground">{label}</dt>
            <dd className="text-2xl leading-none font-medium tracking-tight text-foreground">
              {value}
            </dd>
          </div>
        );
      })}
    </dl>
  );
}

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
  const t = useTranslations('Hero');

  return (
    <div className="grid max-w-[50ch] gap-5">
      <p
        className={`text-base leading-relaxed md:text-lg ${
          onVideo ? 'text-white/85' : 'text-muted-foreground'
        }`}
      >
        {t('copy')}
      </p>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
        <Link href="">
          <Button size="xl" pill rightIcon={<IconArrowRight stroke={2} />} iconMotion="arrow">
            {t('primaryCta')}
          </Button>
        </Link>
        <Link href="">
          <Button
            variant="link"
            className={
              onVideo
                ? 'text-white decoration-white/50 hover:decoration-white'
                : 'text-foreground decoration-foreground/30 hover:decoration-primary'
            }
          >
            {t('secondaryCta')}
          </Button>
        </Link>
      </div>
    </div>
  );
}

function StaticHero({ reduced, enabled }) {
  const t = useTranslations('Hero');
  const { attachVideo, playing, ready, toggle, events } = useVideoToggle(!reduced);

  return (
    <section
      id="hero-section"
      className="content-container section-padding motion-reduce:block sm:hidden"
    >
      <h1 className={`${headlineBase} text-[clamp(30px,9vw,56px)]`}>{t('headline')}</h1>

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

function PinnedHero({ enabled }) {
  const t = useTranslations('Hero');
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
                <h1 className={`${headlineBase} text-[min(4vw,7svh,3.75rem)]`}>{t('headline')}</h1>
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
              {t('headline')}
            </p>
            <HeroCopy onVideo />
          </div>
        </div>

        {enabled && <PlayToggle playing={playing} onToggle={toggle} className="hero-play" />}
      </div>
    </section>
  );
}

export function Hero() {
  const reduced = useMediaQuery('(prefers-reduced-motion: reduce)');
  const isWide = useMediaQuery('(min-width: 640px)');
  const hydrated = useHydrated();

  const pinnedOn = hydrated && isWide && !reduced;
  const staticOn = hydrated && (!isWide || reduced);

  return (
    <>
      <StaticHero reduced={reduced} enabled={staticOn} />
      <PinnedHero enabled={pinnedOn} />
    </>
  );
}
