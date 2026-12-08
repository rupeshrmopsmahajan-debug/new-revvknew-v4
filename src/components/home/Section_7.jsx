// import { useRef } from 'react'
// import { motion, MotionConfig, useInView, useReducedMotion } from 'motion/react'
// import DottedMap from 'dotted-map'

// const EASE = [0.22, 1, 0.36, 1]

// // Built once. `currentColor` lets CSS (`text-foreground`) control dot color per theme.
// const MAP_SVG = new DottedMap({ height: 100, grid: 'diagonal' })
//   .getSVG({
//     radius: 0.22,
//     color: 'currentColor',
//     shape: 'circle',
//     backgroundColor: 'transparent',
//   })
//   .replace('<svg', '<svg preserveAspectRatio="none"')

// const HUB = { country: 'India', city: 'Pune', lat: 18.5204, lng: 73.8567 }

// const MARKETS = [
//   { country: 'United States', city: 'New York', lat: 40.7128, lng: -74.006 },
//   { country: 'United Kingdom', city: 'London', lat: 51.5074, lng: -0.1278 },
//   { country: 'UAE', city: 'Dubai', lat: 25.2048, lng: 55.2708 },
//   { country: 'Philippines', city: 'Manila', lat: 14.6042, lng: 120.9822 },
// ]

// const W = 800
// const H = 400

// const project = ({ lat, lng }) => ({
//   x: (lng + 180) * (W / 360),
//   y: (90 - lat) * (H / 180),
// })

// function arcControl(a, b) {
//   const mx = (a.x + b.x) / 2
//   const my = (a.y + b.y) / 2
//   const lift = Math.min(Math.hypot(b.x - a.x, b.y - a.y) * 0.3, 90)
//   return { cx: mx, cy: my - lift }
// }

// function forwardArc(a, b) {
//   const { cx, cy } = arcControl(a, b)
//   return `M ${a.x} ${a.y} Q ${cx} ${cy} ${b.x} ${b.y}`
// }

// function reverseArc(a, b) {
//   const { cx, cy } = arcControl(a, b)
//   return `M ${b.x} ${b.y} Q ${cx} ${cy} ${a.x} ${a.y}`
// }

// function Route({ from, to, index, seen, live, reduce }) {
//   const outboundD = forwardArc(from, to)
//   const inboundD = reverseArc(from, to)
//   const drawDelay = 0.35 + index * 0.3
//   const pulseDuration = 2.0
//   const cycleGap = 2.2
//   const cycleDelay = 1.6 + index * 0.45

//   return (
//     <g>
//       {/* Base arc */}
//       <motion.path
//         d={outboundD}
//         fill="none"
//         strokeWidth="1.25"
//         strokeLinecap="round"
//         className="stroke-primary/45"
//         initial={{ pathLength: 0 }}
//         animate={seen ? { pathLength: 1 } : undefined}
//         transition={{ duration: 1.5, ease: EASE, delay: drawDelay }}
//       />

//       {/* Outbound pulse: India -> Market */}
//       {live && !reduce && (
//         <motion.path
//           d={outboundD}
//           fill="none"
//           strokeWidth="2.25"
//           strokeLinecap="round"
//           className="stroke-primary"
//           initial={{ pathLength: 0.14, pathOffset: 0, opacity: 0 }}
//           animate={{ pathOffset: [0, 0.86], opacity: [0, 1, 1, 0] }}
//           transition={{
//             duration: pulseDuration,
//             ease: 'easeInOut',
//             times: [0, 0.12, 0.82, 1],
//             repeat: Infinity,
//             repeatDelay: cycleGap + pulseDuration,
//             delay: cycleDelay,
//           }}
//         />
//       )}

//       {/* Return pulse: Market -> India */}
//       {live && !reduce && (
//         <motion.path
//           d={inboundD}
//           fill="none"
//           strokeWidth="2.25"
//           strokeLinecap="round"
//           className="stroke-primary"
//           initial={{ pathLength: 0.14, pathOffset: 0, opacity: 0 }}
//           animate={{ pathOffset: [0, 0.86], opacity: [0, 1, 1, 0] }}
//           transition={{
//             duration: pulseDuration,
//             ease: 'easeInOut',
//             times: [0, 0.12, 0.82, 1],
//             repeat: Infinity,
//             repeatDelay: cycleGap + pulseDuration,
//             delay: cycleDelay + pulseDuration + 0.15,
//           }}
//         />
//       )}
//     </g>
//   )
// }

// function Pin({ point, seen, delay, hub, live, reduce }) {
//   const pulse = {
//     transformBox: 'fill-box',
//     transformOrigin: 'center',
//   }

//   return (
//     <g>
//       {live && !reduce && (
//         <motion.circle
//           cx={point.x}
//           cy={point.y}
//           r={hub ? '3.5' : '2.75'}
//           className="fill-primary"
//           style={pulse}
//           animate={{ scale: [1, hub ? 4 : 3.2], opacity: [0.45, 0] }}
//           transition={{
//             duration: 2.2,
//             ease: 'easeOut',
//             repeat: Infinity,
//             delay: hub ? 0 : delay,
//           }}
//         />
//       )}
//       <motion.circle
//         cx={point.x}
//         cy={point.y}
//         r={hub ? 4.25 : 3.25}
//         className="fill-primary"
//         style={pulse}
//         initial={{ scale: 0, opacity: 0 }}
//         animate={seen ? { scale: 1, opacity: 1 } : undefined}
//         transition={{ type: 'spring', stiffness: 260, damping: 18, delay }}
//       />
//     </g>
//   )
// }

// function Label({ point, text, seen, delay, hub }) {
//   return (
//     <motion.span
//       className={`pointer-events-none absolute -translate-x-1/2 rounded-md border px-2 py-0.5 text-[10px] font-medium whitespace-nowrap shadow-sm sm:text-xs ${
//         hub
//           ? 'translate-y-3 border-primary bg-primary text-primary-foreground'
//           : 'translate-y-[-165%] border-border bg-card text-foreground'
//       }`}
//       style={{ left: `${(point.x / W) * 100}%`, top: `${(point.y / H) * 100}%` }}
//       initial={{ opacity: 0 }}
//       animate={seen ? { opacity: 1 } : undefined}
//       transition={{ duration: 0.5, delay }}
//     >
//       {text}
//     </motion.span>
//   )
// }

// export function WorldMap({ hub = HUB, markets = MARKETS }) {
//   const ref = useRef(null)
//   const reduce = useReducedMotion()
//   const seen = useInView(ref, { once: true, amount: 0.3 })
//   const live = useInView(ref, { margin: '100px' })

//   const hubPoint = project(hub)
//   const targets = markets.map((m) => ({ ...m, point: project(m) }))

//   return (
//     <div
//       ref={ref}
//       role="img"
//       aria-label={`Bidirectional routes between ${hub.country} and ${markets
//         .map((m) => m.country)
//         .join(', ')}`}
//       className="relative mx-auto aspect-2/1 w-full max-w-6xl"
//     >
//       <div
//         aria-hidden="true"
//         className="pointer-events-none absolute inset-0 mask-[linear-gradient(to_bottom,transparent,black_12%,black_88%,transparent)] text-foreground/25 [&>svg]:size-full"
//         dangerouslySetInnerHTML={{ __html: MAP_SVG }}
//       />

//       <svg
//         aria-hidden="true"
//         viewBox={`0 0 ${W} ${H}`}
//         className="absolute inset-0 size-full"
//       >
//         {targets.map((t, i) => (
//           <Route
//             key={t.country}
//             from={hubPoint}
//             to={t.point}
//             index={i}
//             seen={seen}
//             live={live}
//             reduce={reduce}
//           />
//         ))}
//         <Pin point={hubPoint} seen={seen} delay={0.2} hub live={live} reduce={reduce} />
//         {targets.map((t, i) => (
//           <Pin
//             key={t.country}
//             point={t.point}
//             seen={seen}
//             delay={0.85 + i * 0.3}
//             live={live}
//             reduce={reduce}
//           />
//         ))}
//       </svg>

//       <Label point={hubPoint} text={hub.country} seen={seen} delay={0.3} hub />
//       {targets.map((t, i) => (
//         <Label
//           key={t.country}
//           point={t.point}
//           text={t.country}
//           seen={seen}
//           delay={0.95 + i * 0.3}
//         />
//       ))}
//     </div>
//   )
// }

// export function Section_7() {
//   // const locations = [HUB, ...MARKETS]

//   return (
//     <MotionConfig reducedMotion="user">
//       <section id="markets" className="section-padding overflow-hidden">
//         <div className="content-container grid gap-12 lg:gap-16">
//           <motion.div
//             className="mx-auto grid max-w-2xl gap-4 text-center"
//             initial={{ opacity: 0, y: 20 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true, amount: 0.4 }}
//             transition={{ duration: 0.6, ease: EASE }}
//           >
//             <p className="text-xs font-medium tracking-[0.14em] text-primary uppercase">
//               Global Footprint
//             </p>
//             <h2 className="text-[clamp(1.875rem,4vw,3rem)] leading-[1.08] font-medium tracking-tight text-balance text-foreground">
//               Connected teams across 5 markets
//             </h2>
//             <p className="text-base leading-relaxed text-pretty text-muted-foreground sm:text-lg">
//               Two-way collaboration across India, North America, Europe, the Middle East,
//               and Asia-Pacific with local-hours alignment and regional hubs.
//             </p>
//           </motion.div>

//           <WorldMap />

//           {/* <ul className="mx-auto flex flex-wrap justify-center gap-2.5">
//             {locations.map((m, i) => (
//               <li
//                 key={m.country}
//                 className={`rounded-md border px-3.5 py-1.5 text-sm font-medium transition-colors ${
//                   i === 0
//                     ? 'border-primary bg-accent text-accent-foreground'
//                     : 'border-border bg-card text-foreground'
//                 }`}
//               >
//                 {m.country}
//               </li>
//             ))}
//           </ul> */}
//         </div>
//       </section>
//     </MotionConfig>
//   )
// }
'use client';
import { useEffect, useRef, useState } from 'react';
import { motion, MotionConfig, useInView, useReducedMotion } from 'motion/react';
import DottedMap from 'dotted-map';

const EASE = [0.22, 1, 0.36, 1];

// Built once. `currentColor` lets CSS (`text-foreground`) control dot color per theme.
const MAP_SVG = new DottedMap({ height: 100, grid: 'diagonal' })
  .getSVG({
    radius: 0.22,
    color: 'currentColor',
    shape: 'circle',
    backgroundColor: 'transparent',
  })
  .replace('<svg', '<svg preserveAspectRatio="none"');

// All locations are equal. `label` sets where the name sits so Pune and Dubai don't overlap.
const LOCATIONS = [
  { country: 'India', city: 'Pune', lat: 18.5204, lng: 73.8567, label: 'below' },
  {
    country: 'United States',
    city: 'New York',
    lat: 40.7128,
    lng: -74.006,
    label: 'above',
  },
  {
    country: 'United Kingdom',
    city: 'London',
    lat: 51.5074,
    lng: -0.1278,
    label: 'above',
  },
  { country: 'UAE', city: 'Dubai', lat: 25.2048, lng: 55.2708, label: 'above' },
  { country: 'Philippines', city: 'Manila', lat: 14.6042, lng: 120.9822, label: 'above' },
];

const W = 800;
const H = 400;

// Timing (seconds)
const DRAW_DURATION = 1.5;
const DRAW_STAGGER = 0.3;
const DRAW_START = 0.2;
const HOLD = 1.2;
const FADE = 0.6;

const project = ({ lat, lng }) => ({
  x: (lng + 180) * (W / 360),
  y: (90 - lat) * (H / 180),
});

function arcPath(a, b) {
  const mx = (a.x + b.x) / 2;
  const my = (a.y + b.y) / 2;
  const lift = Math.min(Math.hypot(b.x - a.x, b.y - a.y) * 0.3, 90);
  return `M ${a.x} ${a.y} Q ${mx} ${my - lift} ${b.x} ${b.y}`;
}

function Route({ from, to, index, seen }) {
  return (
    <motion.path
      d={arcPath(from, to)}
      fill="none"
      strokeWidth="1.5"
      strokeLinecap="round"
      className="stroke-primary"
      initial={{ pathLength: 0 }}
      animate={seen ? { pathLength: 1 } : undefined}
      transition={{
        duration: DRAW_DURATION,
        ease: EASE,
        delay: DRAW_START + index * DRAW_STAGGER,
      }}
    />
  );
}

function Pin({ point, seen, delay, active }) {
  const box = { transformBox: 'fill-box', transformOrigin: 'center' };

  return (
    <g>
      {/* Static ring that fades in on the current center (no looping animation) */}
      <motion.circle
        cx={point.x}
        cy={point.y}
        r="8"
        fill="none"
        strokeWidth="1.25"
        className="stroke-primary"
        style={box}
        initial={{ opacity: 0 }}
        animate={{ opacity: active ? 0.6 : 0 }}
        transition={{ duration: 0.5 }}
      />
      <motion.circle
        cx={point.x}
        cy={point.y}
        r="3.5"
        className="fill-primary"
        style={box}
        initial={{ scale: 0, opacity: 0 }}
        animate={seen ? { scale: active ? 1.3 : 1, opacity: 1 } : undefined}
        transition={{ type: 'spring', stiffness: 260, damping: 18, delay }}
      />
    </g>
  );
}

function Label({ point, text, seen, delay, active, position }) {
  return (
    <motion.span
      className={`pointer-events-none absolute -translate-x-1/2 rounded-md border px-2 py-0.5 text-[10px] font-medium whitespace-nowrap shadow-sm transition-colors duration-500 motion-reduce:transition-none sm:text-xs ${
        position === 'below' ? 'translate-y-3' : 'translate-y-[-165%]'
      } ${
        active
          ? 'border-primary bg-primary text-primary-foreground'
          : 'border-border bg-card text-foreground'
      }`}
      style={{ left: `${(point.x / W) * 100}%`, top: `${(point.y / H) * 100}%` }}
      initial={{ opacity: 0 }}
      animate={seen ? { opacity: 1 } : undefined}
      transition={{ duration: 0.5, delay }}
    >
      {text}
    </motion.span>
  );
}

export function WorldMap({ locations = LOCATIONS }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const seen = useInView(ref, { once: true, amount: 0.3 });
  const live = useInView(ref, { margin: '100px' });

  const [hubIndex, setHubIndex] = useState(0);
  const [fading, setFading] = useState(false);

  const points = locations.map((l) => ({ ...l, point: project(l) }));
  const hub = points[hubIndex];
  const others = points.filter((_, i) => i !== hubIndex);

  // Time for every line from the current center to finish drawing
  const drawTotal = DRAW_START + (others.length - 1) * DRAW_STAGGER + DRAW_DURATION;

  // Cycle: draw all lines -> hold -> fade out -> next country becomes the center
  useEffect(() => {
    if (!seen || !live || reduce) return;

    const timer = fading
      ? setTimeout(() => {
          setHubIndex((i) => (i + 1) % locations.length);
          setFading(false);
        }, FADE * 1000)
      : setTimeout(() => setFading(true), (drawTotal + HOLD) * 1000);

    return () => clearTimeout(timer);
  }, [seen, live, reduce, fading, hubIndex, drawTotal, locations.length]);

  return (
    <div
      ref={ref}
      role="img"
      aria-label={`Connections between ${locations.map((l) => l.country).join(', ')}`}
      className="relative mx-auto aspect-2/1 w-full max-w-6xl"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 mask-[linear-gradient(to_bottom,transparent,black_12%,black_88%,transparent)] text-foreground/25 [&>svg]:size-full"
        dangerouslySetInnerHTML={{ __html: MAP_SVG }}
      />

      <svg aria-hidden="true" viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 size-full">
        {/* key remounts the lines so they redraw from each new center */}
        <motion.g
          key={hub.country}
          initial={{ opacity: 1 }}
          animate={{ opacity: fading ? 0 : 1 }}
          transition={{ duration: FADE, ease: 'easeInOut' }}
        >
          {others.map((t, i) => (
            <Route key={t.country} from={hub.point} to={t.point} index={i} seen={seen} />
          ))}
        </motion.g>

        {points.map((p, i) => (
          <Pin
            key={p.country}
            point={p.point}
            seen={seen}
            delay={0.2 + i * 0.15}
            active={i === hubIndex}
          />
        ))}
      </svg>

      {points.map((p, i) => (
        <Label
          key={p.country}
          point={p.point}
          text={p.country}
          seen={seen}
          delay={0.3 + i * 0.15}
          active={i === hubIndex}
          position={p.label}
        />
      ))}
    </div>
  );
}

export function Section_7() {
  return (
    <MotionConfig reducedMotion="user">
      <section id="markets" className="section-padding overflow-hidden">
        <div className="content-container grid gap-12 lg:gap-16">
          <motion.div
            className="mx-auto grid max-w-2xl justify-items-center text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, ease: EASE }}
          >
            <p className="section-eyebrow">Global Footprint</p>
            <h2 className="section-title text-[clamp(1.875rem,4vw,3rem)]">
              Connected teams across 5 markets
            </h2>
            <p className="section-lead text-pretty">
              Two-way collaboration across India, North America, Europe, the Middle East, and
              Asia-Pacific with local-hours alignment and regional hubs.
            </p>
          </motion.div>

          <WorldMap />
        </div>
      </section>
    </MotionConfig>
  );
}
