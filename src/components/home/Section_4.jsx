// 'use client';
// import { useEffect, useRef } from 'react';
// import { useTranslations } from 'next-intl';
// import { MotionConfig, motion, useInView, useReducedMotion } from 'motion/react';
// import {
//   IconBroadcast,
//   IconCalendarCheck,
//   IconTrendingUp,
//   IconUsers,
//   IconWorld,
// } from '@tabler/icons-react';
// import { cn } from '@/lib/cn';

// const METRIC_ITEMS = [
//   {
//     key: 'qualifiedLeads',
//     value: 148,
//     hasTag: true,
//     icon: IconUsers,
//   },
//   {
//     key: 'campaignsOnSchedule',
//     value: 99,
//     icon: IconCalendarCheck,
//   },
//   {
//     key: 'returnOnSpend',
//     value: 6,
//     icon: IconTrendingUp,
//   },
//   {
//     key: 'industriesServed',
//     value: 34,
//     icon: IconWorld,
//   },
//   {
//     key: 'mediaProperties',
//     value: 6,
//     icon: IconBroadcast,
//   },
// ];

// const EASE = [0.22, 1, 0.36, 1];

// const cardVariants = {
//   hidden: { opacity: 0, y: 28 },
//   visible: (i) => ({
//     opacity: 1,
//     y: 0,
//     transition: { duration: 0.65, delay: 0.08 * i, ease: EASE },
//   }),
// };

// const VARIANTS = {
//   featured: {
//     card: 'bg-primary text-primary-foreground min-h-80 p-8 shadow-md hover:-translate-y-0.5 hover:shadow-xl sm:p-10 lg:col-span-5 lg:min-h-full',
//     value: 'text-6xl sm:text-7xl',
//     label: 'max-w-xs text-lg text-primary-foreground/90 sm:text-xl',
//     icon: 'size-56 text-primary-foreground opacity-15 sm:size-64',
//   },
//   default: {
//     card: 'bg-card text-card-foreground border border-border min-h-56 p-7 shadow-sm hover:border-primary/40 hover:shadow-md sm:p-8',
//     value: 'text-4xl sm:text-5xl',
//     label: 'text-base text-muted-foreground sm:text-lg',
//     icon: 'size-44 text-primary opacity-10 sm:size-48',
//     bar: true,
//   },
//   dark: {
//     card: 'bg-foreground text-background min-h-56 p-7 shadow-md hover:-translate-y-0.5 hover:shadow-xl sm:p-8',
//     value: 'text-4xl sm:text-5xl',
//     label: 'text-base text-background/75 sm:text-lg',
//     icon: 'size-44 text-background opacity-15 sm:size-48',
//   },
// };

// function CountUp({ to, duration = 1.8, suffix = '', start = false, className }) {
//   const reduce = useReducedMotion();
//   const ref = useRef(null);

//   useEffect(() => {
//     const el = ref.current;
//     if (!start || !el) return;

//     const format = (n) => Math.round(n).toLocaleString() + suffix;

//     if (reduce) {
//       el.textContent = format(to);
//       return;
//     }

//     let frame;
//     let t0 = null;

//     const step = (t) => {
//       if (t0 === null) t0 = t;
//       const progress = Math.min((t - t0) / (duration * 1000), 1);
//       el.textContent = format(to * (1 - Math.pow(1 - progress, 4)));
//       if (progress < 1) frame = requestAnimationFrame(step);
//     };

//     frame = requestAnimationFrame(step);
//     return () => cancelAnimationFrame(frame);
//   }, [start, to, duration, suffix, reduce]);

//   return (
//     <span className={cn('block leading-none font-medium tracking-tight tabular-nums', className)}>
//       <span ref={ref} aria-hidden="true">
//         0{suffix}
//       </span>
//       <span className="sr-only">
//         {to.toLocaleString()}
//         {suffix}
//       </span>
//     </span>
//   );
// }

// function BackgroundIcon({ icon: Icon, className, active, index }) {
//   return (
//     <motion.div
//       aria-hidden="true"
//       className="pointer-events-none absolute -right-8 -bottom-8 will-change-transform"
//       animate={active ? { y: [0, -12, 0], rotate: [0, 6, 0] } : { y: 0, rotate: 0 }}
//       transition={
//         active ? { duration: 6 + index, repeat: Infinity, ease: 'easeInOut' } : { duration: 0.4 }
//       }
//     >
//       <Icon
//         stroke={1.25}
//         className={cn(
//           'transition-transform duration-500 ease-out group-hover:scale-110 motion-reduce:transition-none',
//           className,
//         )}
//       />
//     </motion.div>
//   );
// }

// function StatCard({ metric, index, variant = 'default', inView, iconActive }) {
//   const v = VARIANTS[variant];

//   return (
//     <motion.article
//       custom={index}
//       variants={cardVariants}
//       initial="hidden"
//       animate={inView ? 'visible' : 'hidden'}
//       className={cn(
//         'group relative flex flex-col justify-between overflow-hidden rounded-xl transition-[transform,box-shadow,border-color] duration-300 ease-out motion-reduce:transform-none motion-reduce:transition-none',
//         v.card,
//       )}
//     >
//       {metric.icon && (
//         <BackgroundIcon icon={metric.icon} className={v.icon} active={iconActive} index={index} />
//       )}

//       <div className="relative z-10">
//         {metric.tag && variant === 'featured' && (
//           <span className="mb-10 inline-block rounded-md bg-primary-foreground/15 px-3.5 py-1 text-xs font-medium tracking-wide uppercase">
//             {metric.tag}
//           </span>
//         )}
//         <CountUp to={metric.value} suffix={metric.suffix} start={inView} className={v.value} />
//         {v.bar && <div className="mt-5 h-1.5 w-12 rounded-full bg-primary" />}
//       </div>

//       <p className={cn('relative z-10 mt-6 leading-snug font-medium', v.label)}>{metric.label}</p>
//     </motion.article>
//   );
// }

// export function Section_4({ data }) {
//   const t = useTranslations('Section_4');
//   const sectionRef = useRef(null);
//   // once: triggers the entrance and count-up a single time
//   const inView = useInView(sectionRef, { once: true, amount: 'some' });
//   // live: pauses the floating icons while the section is off-screen
//   const onScreen = useInView(sectionRef, { amount: 'some' });

//   const resolvedData = data ?? {
//     title: t('title'),
//     titleAccent: t('titleAccent'),
//     description: t('description'),
//     metrics: METRIC_ITEMS.map((item) => ({
//       value: item.value,
//       suffix: t(`metrics.${item.key}.suffix`),
//       label: t(`metrics.${item.key}.label`),
//       ...(item.hasTag ? { tag: t(`metrics.${item.key}.tag`) } : {}),
//       icon: item.icon,
//     })),
//   };

//   const [featured, ...rest] = resolvedData.metrics;

//   return (
//     <MotionConfig reducedMotion="user">
//       <section
//         id="impact"
//         ref={sectionRef}
//         className="content-container section-padding overflow-hidden"
//       >
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           animate={inView ? { opacity: 1, y: 0 } : undefined}
//           transition={{ duration: 0.6, ease: EASE }}
//           className="section-head flex flex-col justify-between gap-6 lg:flex-row lg:items-end lg:gap-12"
//         >
//           <h2 className="section-title lg:w-7/12">
//             {resolvedData.title} <span className="text-primary">{resolvedData.titleAccent}</span>
//           </h2>
//           <p className="section-lead text-pretty lg:mt-0 lg:w-5/12 lg:border-l lg:border-border lg:pl-8">
//             {resolvedData.description}
//           </p>
//         </motion.div>

//         <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
//           {featured && (
//             <StatCard
//               metric={featured}
//               index={0}
//               variant="featured"
//               inView={inView}
//               iconActive={onScreen}
//             />
//           )}

//           <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
//             {rest.slice(0, 4).map((metric, i, list) => (
//               <StatCard
//                 key={metric.label}
//                 metric={metric}
//                 index={i + 1}
//                 variant={i === list.length - 1 ? 'dark' : 'default'}
//                 inView={inView}
//                 iconActive={onScreen}
//               />
//             ))}
//           </div>
//         </div>
//       </section>
//     </MotionConfig>
//   );
// }
'use client';

import { useEffect, useId, useRef } from 'react';
import { MotionConfig, motion, useInView, useReducedMotion } from 'motion/react';
import { cn } from '@/lib/cn';

/* ------------------------------------------------------------------ */
/* Content (pass a `data` prop to override, or move this to your JSON) */
/* ------------------------------------------------------------------ */
const DEFAULT_CONTENT = {
  title: 'Numbers that prove',
  titleAccent: 'the real impact',
  description:
    'Every campaign is planned, measured and optimised against real business outcomes. Here is what that looks like across our clients.',
  footnote: 'Based on campaigns delivered over the last 12 months. Updated quarterly.',
  metrics: [
    {
      value: 148,
      suffix: '%',
      tag: 'Avg. lift',
      label: 'Growth in qualified leads',
      note: 'Measured across B2B campaigns within the first 90 days.',
    },
    {
      value: 99,
      suffix: '%',
      label: 'Campaigns launched on schedule',
      note: 'Clear timelines and weekly check-ins, with no surprises.',
    },
    {
      value: 6,
      suffix: 'x',
      label: 'Average return on ad spend',
      note: 'Tracked from first click to closed revenue.',
    },
    {
      value: 34,
      suffix: '+',
      label: 'Industries served',
      note: 'From SaaS and healthcare to real estate and retail.',
    },
    {
      value: 6,
      suffix: '',
      label: 'Owned media properties',
      note: 'Direct reach to engaged, high-intent audiences.',
    },
  ],
};

const EASE = [0.22, 1, 0.36, 1];
const PALETTE = ['var(--primary)', '#fca5a5', '#5993f4', '#4ade80'];

const cardVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, delay: 0.08 * i, ease: EASE },
  }),
};

const VARIANTS = {
  featured: {
    card: 'bg-primary text-primary-foreground min-h-80 p-8 shadow-md hover:-translate-y-0.5 hover:shadow-xl sm:p-10 lg:col-span-5 lg:min-h-full',
    value: 'text-6xl sm:text-7xl',
    label: 'max-w-xs text-lg text-primary-foreground sm:text-xl',
    note: 'mt-2 max-w-xs text-sm text-primary-foreground/70',
  },
  default: {
    card: 'bg-card text-card-foreground border border-border min-h-60 p-7 shadow-sm hover:border-primary/40 hover:shadow-md sm:p-8',
    value: 'text-4xl sm:text-5xl',
    label: 'text-base text-foreground sm:text-lg',
    note: 'mt-1.5 text-sm text-muted-foreground',
    glow: 'bg-primary/10 group-hover:bg-primary/20',
    bar: true,
  },
  dark: {
    card: 'bg-foreground text-background min-h-60 p-7 shadow-md hover:-translate-y-0.5 hover:shadow-xl sm:p-8',
    value: 'text-4xl sm:text-5xl',
    label: 'text-base text-background sm:text-lg',
    note: 'mt-1.5 text-sm text-background/60',
    glow: 'bg-primary/30 group-hover:bg-primary/45',
  },
};

/* ------------------------------------------------------------------ */
/* Animated SVG visuals                                                */
/* ------------------------------------------------------------------ */
const useUid = () => useId().replace(/[^a-zA-Z0-9_-]/g, '');

const VISUAL_BOX =
  'pointer-events-none absolute top-5 right-5 size-24 sm:top-6 sm:right-6 sm:size-28';

/** 1. Featured: growth curve */
function LeadsChart({ play, loop }) {
  const id = useUid();
  const line = 'M0 128 C 40 124, 70 104, 110 102 S 170 84, 210 70 S 280 60, 310 40 S 370 12, 400 8';
  const points = [
    [110, 102],
    [210, 70],
    [310, 40],
  ];

  return (
    <svg
      viewBox="0 0 400 150"
      className="h-auto w-full overflow-visible"
      aria-hidden="true"
      fill="none"
    >
      <defs>
        <linearGradient id={`${id}-area`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.38" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${id}-line`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fca5a5" />
          <stop offset="1" stopColor="#ffffff" />
        </linearGradient>
      </defs>

      {[30, 70, 110].map((y) => (
        <line key={y} x1="0" x2="400" y1={y} y2={y} stroke="#fff" strokeOpacity="0.14" />
      ))}

      {/* benchmark */}
      <motion.path
        d="M0 136 C 100 130, 200 124, 400 112"
        stroke="#fff"
        strokeOpacity="0.45"
        strokeWidth="2"
        strokeDasharray="4 6"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: play ? 1 : 0 }}
        transition={{ duration: 1.4, ease: EASE }}
      />

      <motion.path
        d={`${line} L400 150 L0 150 Z`}
        fill={`url(#${id}-area)`}
        initial={{ opacity: 0 }}
        animate={{ opacity: play ? 1 : 0 }}
        transition={{ duration: 1, delay: 0.9 }}
      />

      <motion.path
        d={line}
        stroke={`url(#${id}-line)`}
        strokeWidth="3.5"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: play ? 1 : 0 }}
        transition={{ duration: 1.8, ease: EASE, delay: 0.2 }}
      />

      {points.map(([x, y], i) => (
        <motion.circle
          key={x}
          cx={x}
          cy={y}
          r="4"
          fill="#fff"
          initial={{ scale: 0 }}
          animate={{ scale: play ? 1 : 0 }}
          transition={{ duration: 0.4, delay: 0.7 + i * 0.4 }}
          style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
        />
      ))}

      <circle cx="400" cy="8" r="5" fill="#fff" />
      {loop && (
        <motion.circle
          cx="400"
          cy="8"
          fill="#fff"
          initial={{ r: 5, opacity: 0.6 }}
          animate={{ r: 18, opacity: 0 }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeOut' }}
        />
      )}
    </svg>
  );
}

/** 2. Progress ring */
function RingVisual({ play, loop }) {
  const id = useUid();

  return (
    <svg viewBox="0 0 120 120" className={VISUAL_BOX} aria-hidden="true" fill="none">
      <defs>
        <linearGradient id={`${id}-g`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" style={{ stopColor: '#fca5a5' }} />
          <stop offset="1" style={{ stopColor: 'var(--primary)' }} />
        </linearGradient>
      </defs>

      <motion.g
        animate={{ rotate: loop ? 360 : 0 }}
        transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
        style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
      >
        <circle
          cx="60"
          cy="60"
          r="57"
          stroke="currentColor"
          strokeOpacity="0.2"
          strokeWidth="1"
          strokeDasharray="2 6"
          className="text-foreground"
        />
      </motion.g>

      <circle
        cx="60"
        cy="60"
        r="46"
        stroke="currentColor"
        strokeOpacity="0.1"
        strokeWidth="8"
        className="text-foreground"
      />
      <g transform="rotate(-90 60 60)">
        <motion.circle
          cx="60"
          cy="60"
          r="46"
          stroke={`url(#${id}-g)`}
          strokeWidth="8"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: play ? 0.99 : 0 }}
          transition={{ duration: 1.8, ease: EASE, delay: 0.3 }}
        />
      </g>

      <motion.path
        d="M44 61 L55 72 L77 48"
        stroke="var(--primary)"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: play ? 1 : 0 }}
        transition={{ duration: 0.6, ease: EASE, delay: 1.7 }}
      />
    </svg>
  );
}

/** 3. Growing bars */
function BarsVisual({ play, loop }) {
  const id = useUid();
  const heights = [24, 36, 48, 62, 80];

  return (
    <svg viewBox="0 0 120 104" className={VISUAL_BOX} aria-hidden="true" fill="none">
      <defs>
        <linearGradient id={`${id}-g`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" style={{ stopColor: '#fca5a5' }} />
          <stop offset="1" style={{ stopColor: 'var(--primary)' }} />
        </linearGradient>
      </defs>

      {heights.map((h, i) => {
        const last = i === heights.length - 1;
        return (
          <motion.rect
            key={i}
            x={6 + i * 23}
            y={100 - h}
            width="15"
            height={h}
            rx="4.5"
            fill={last ? `url(#${id}-g)` : 'var(--primary)'}
            fillOpacity={last ? 1 : 0.2 + i * 0.14}
            initial={{ scaleY: 0 }}
            animate={{ scaleY: play ? 1 : 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.25 + i * 0.12 }}
            style={{ transformBox: 'fill-box', transformOrigin: '50% 100%' }}
          />
        );
      })}

      <motion.circle
        cx="105.5"
        cy="11"
        r="4"
        fill="#4ade80"
        initial={{ scale: 0 }}
        animate={{ scale: play ? 1 : 0 }}
        transition={{ duration: 0.4, delay: 1.2 }}
        style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
      />
      {loop && (
        <motion.circle
          cx="105.5"
          cy="11"
          fill="#4ade80"
          initial={{ r: 4, opacity: 0.6 }}
          animate={{ r: 11, opacity: 0 }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeOut' }}
        />
      )}
    </svg>
  );
}

/** 4. Dot grid (34 of 36 lit) with a colour wave */
function DotsVisual({ play, loop }) {
  const dots = Array.from({ length: 36 }, (_, i) => ({
    r: Math.floor(i / 6),
    c: i % 6,
    lit: i < 34,
  }));

  return (
    <svg viewBox="0 0 96 96" className={VISUAL_BOX} aria-hidden="true" fill="none">
      {dots.map(({ r, c, lit }) => {
        const d = r + c;
        const color = PALETTE[d % PALETTE.length];

        return (
          <motion.g
            key={`${r}-${c}`}
            animate={
              loop && lit
                ? { scale: [1, 1.5, 1], opacity: [0.75, 1, 0.75] }
                : { scale: 1, opacity: 1 }
            }
            transition={
              loop && lit
                ? { duration: 2.4, repeat: Infinity, delay: d * 0.12, repeatDelay: 0.8 }
                : { duration: 0.3 }
            }
            style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
          >
            <motion.circle
              cx={8 + c * 16}
              cy={8 + r * 16}
              r="4.5"
              fill={lit ? color : 'currentColor'}
              fillOpacity={lit ? 1 : 0.15}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: play ? 1 : 0, opacity: play ? 1 : 0 }}
              transition={{ duration: 0.45, ease: EASE, delay: 0.2 + d * 0.06 }}
              style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
            />
          </motion.g>
        );
      })}
    </svg>
  );
}

/** 5. Orbits (sits on the dark card) */
function OrbitVisual({ play, loop }) {
  return (
    <motion.svg
      viewBox="0 0 120 120"
      className={cn(VISUAL_BOX, 'text-background')}
      aria-hidden="true"
      fill="none"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: play ? 1 : 0, scale: play ? 1 : 0.8 }}
      transition={{ duration: 0.8, ease: EASE, delay: 0.3 }}
    >
      {/* outer ring: 4 satellites */}
      <motion.g
        animate={{ rotate: loop ? -360 : 0 }}
        transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
        style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
      >
        <circle cx="60" cy="60" r="44" stroke="currentColor" strokeOpacity="0.25" />
        <circle cx="60" cy="16" r="4" fill="#fca5a5" />
        <circle cx="104" cy="60" r="4" fill="#5993f4" />
        <circle cx="60" cy="104" r="4" fill="#4ade80" />
        <circle cx="16" cy="60" r="4" fill="#fca5a5" />
      </motion.g>

      {/* inner ring: 2 satellites */}
      <motion.g
        animate={{ rotate: loop ? 360 : 0 }}
        transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
        style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
      >
        <circle cx="60" cy="60" r="24" stroke="currentColor" strokeOpacity="0.25" />
        <circle cx="60" cy="36" r="3.5" fill="#5993f4" />
        <circle cx="60" cy="84" r="3.5" fill="#4ade80" />
      </motion.g>

      {/* core */}
      <circle cx="60" cy="60" r="8" fill="var(--primary)" />
      {loop && (
        <motion.circle
          cx="60"
          cy="60"
          fill="var(--primary)"
          initial={{ r: 8, opacity: 0.5 }}
          animate={{ r: 20, opacity: 0 }}
          transition={{ duration: 2.4, repeat: Infinity, ease: 'easeOut' }}
        />
      )}
    </motion.svg>
  );
}

// Order matches the card order: featured, then the 4 smaller cards
const VISUALS = [LeadsChart, RingVisual, BarsVisual, DotsVisual, OrbitVisual];

/* ------------------------------------------------------------------ */
/* Count up                                                            */
/* ------------------------------------------------------------------ */
function CountUp({ to, duration = 1.8, suffix = '', start = false, className }) {
  const reduce = useReducedMotion();
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!start || !el) return;

    const format = (n) => Math.round(n).toLocaleString() + suffix;

    if (reduce) {
      el.textContent = format(to);
      return;
    }

    let frame;
    let t0 = null;

    const step = (t) => {
      if (t0 === null) t0 = t;
      const progress = Math.min((t - t0) / (duration * 1000), 1);
      el.textContent = format(to * (1 - Math.pow(1 - progress, 4)));
      if (progress < 1) frame = requestAnimationFrame(step);
    };

    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [start, to, duration, suffix, reduce]);

  return (
    <span className={cn('block leading-none font-medium tracking-tight tabular-nums', className)}>
      <span ref={ref} aria-hidden="true">
        0{suffix}
      </span>
      <span className="sr-only">
        {to.toLocaleString()}
        {suffix}
      </span>
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Card                                                                */
/* ------------------------------------------------------------------ */
function StatCard({ metric, index, variant = 'default', inView, loop }) {
  const v = VARIANTS[variant];
  const Visual = VISUALS[index];
  const isFeatured = variant === 'featured';

  return (
    <motion.article
      custom={index}
      variants={cardVariants}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      className={cn(
        'group relative flex flex-col overflow-hidden rounded-xl transition-[transform,box-shadow,border-color] duration-300 ease-out motion-reduce:transform-none motion-reduce:transition-none',
        !isFeatured && 'justify-between',
        v.card,
      )}
    >
      {/* soft light, replaces the old background icons */}
      {isFeatured ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(60% 50% at 100% 0%, rgb(255 255 255 / 0.22), transparent 70%), radial-gradient(50% 40% at 0% 100%, rgb(0 0 0 / 0.18), transparent 70%)',
          }}
        />
      ) : (
        <div
          aria-hidden="true"
          className={cn(
            'pointer-events-none absolute -top-16 -right-16 size-48 rounded-full blur-3xl transition-colors duration-500',
            v.glow,
          )}
        />
      )}

      {/* small cards: graphic in the top-right corner */}
      {!isFeatured && Visual && <Visual play={inView} loop={loop} />}

      <div className="relative z-10">
        {metric.tag && isFeatured && (
          <span className="mb-10 inline-block rounded-md bg-primary-foreground/15 px-3.5 py-1 text-xs font-medium tracking-wide uppercase">
            {metric.tag}
          </span>
        )}
        <CountUp to={metric.value} suffix={metric.suffix} start={inView} className={v.value} />
        {v.bar && <div className="mt-5 h-1.5 w-12 rounded-full bg-primary" />}
      </div>

      <div className="relative z-10 mt-6">
        <p className={cn('leading-snug font-medium', v.label)}>{metric.label}</p>
        {metric.note && <p className={v.note}>{metric.note}</p>}
      </div>

      {/* featured card: chart fills the bottom */}
      {isFeatured && Visual && (
        <div className="relative z-10 mt-auto pt-10">
          <Visual play={inView} loop={loop} />
        </div>
      )}
    </motion.article>
  );
}

/* ------------------------------------------------------------------ */
/* Section                                                             */
/* ------------------------------------------------------------------ */
export function Section_4({ data }) {
  const sectionRef = useRef(null);
  const reduce = useReducedMotion();
  // once: triggers the entrance and count-up a single time
  const inView = useInView(sectionRef, { once: true, amount: 'some' });
  // live: pauses the looping animations while the section is off-screen
  const onScreen = useInView(sectionRef, { amount: 'some' });
  const loop = onScreen && !reduce;

  const content = data ?? DEFAULT_CONTENT;
  const [featured, ...rest] = content.metrics;

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="impact"
        ref={sectionRef}
        className="content-container section-padding overflow-hidden"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.6, ease: EASE }}
          className="section-head flex flex-col justify-between gap-6 lg:flex-row lg:items-end lg:gap-12"
        >
          <h2 className="section-title lg:w-7/12">
            {content.title} <span className="text-primary">{content.titleAccent}</span>
          </h2>
          <p className="section-lead text-pretty lg:mt-0 lg:w-5/12 lg:border-l lg:border-border lg:pl-8">
            {content.description}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {featured && (
            <StatCard metric={featured} index={0} variant="featured" inView={inView} loop={loop} />
          )}

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
            {rest.slice(0, 4).map((metric, i, list) => (
              <StatCard
                key={metric.label}
                metric={metric}
                index={i + 1}
                variant={i === list.length - 1 ? 'dark' : 'default'}
                inView={inView}
                loop={loop}
              />
            ))}
          </div>
        </div>

        {/* {content.footnote && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : undefined}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="mt-8 flex items-center gap-2 text-sm text-muted-foreground"
          >
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#4ade80] opacity-60 motion-reduce:animate-none" />
              <span className="relative inline-flex size-2 rounded-full bg-[#4ade80]" />
            </span>
            {content.footnote}
          </motion.p>
        )} */}
      </section>
    </MotionConfig>
  );
}
