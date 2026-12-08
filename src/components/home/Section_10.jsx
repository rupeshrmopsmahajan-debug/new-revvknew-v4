// 'use client';
// import { useEffect, useRef, useState } from 'react';
// import { animate, motion, useInView, useReducedMotion } from 'motion/react';
// import { IconChevronDown } from '@tabler/icons-react';
// import Link from 'next/link';

// const EASE = 'ease-[cubic-bezier(0.22,1,0.36,1)]';

// const TESTIMONIALS = [
//   {
//     name: 'Rohan Mehta',
//     role: 'VP Sales, B2B SaaS',
//     quote:
//       'We had qualified meetings on the calendar within the first month, and our reps stopped chasing cold leads.',
//   },
//   {
//     name: 'Sarah Mitchell',
//     role: 'Head of Growth, Fintech',
//     quote:
//       'The weekly report is the best part. Replies, meetings, what changed, what is next. No fluff.',
//   },
//   {
//     name: 'David Chen',
//     role: 'Founder, IT Services',
//     quote:
//       'They fixed our deliverability first. Our old campaigns were landing in spam and we never knew.',
//   },
//   {
//     name: 'Priya Sharma',
//     role: 'CMO, Cybersecurity',
//     quote:
//       'Two angles tested side by side, and the data picked the winner. That is how outbound should work.',
//   },
//   {
//     name: 'James Anderson',
//     role: 'Sales Director, Logistics',
//     quote:
//       'The list quality was far better than what we bought before. Fewer bounces, more real conversations.',
//   },
//   {
//     name: 'Maria Santos',
//     role: 'Demand Gen Lead, HR Tech',
//     quote:
//       'Positive replies reached our team within minutes, so we never lost a warm lead to slow follow-up.',
//   },
// ];

// const FAQ_ITEMS = [
//   {
//     id: 'item-1',
//     question: 'How long until we see our first meetings?',
//     answer:
//       'Most programs go live in about three weeks: one week for audience and inbox setup, one for messaging, and one to launch in small batches. First replies usually arrive in the first days after launch, and booked meetings follow shortly after.',
//   },
//   {
//     id: 'item-2',
//     question: 'How do you protect our email deliverability?',
//     answer:
//       'We send from separate sending domains, never your main one. Each inbox is warmed up and configured with SPF, DKIM and DMARC. We ramp volume slowly, verify every address before sending, and monitor bounces and spam placement daily.',
//   },
//   {
//     id: 'item-3',
//     question: 'How do you define a qualified lead?',
//     answer:
//       'We agree on your criteria before launch, usually budget, authority, need and timeline. Only replies that meet them are passed to your sales team as meetings, so you are not handed a list of unvetted names.',
//   },
//   {
//     id: 'item-4',
//     question: 'Will this connect to our CRM?',
//     answer:
//       'Yes. Positive replies and booked meetings are pushed to your CRM with the full conversation history, so your reps see the context before the first call.',
//   },
//   {
//     id: 'item-5',
//     question: 'Who owns the data and the campaigns?',
//     answer:
//       'You do. The prospect lists, sequences and landing pages we build for you are yours to keep, and we hand over everything if you decide to bring the work in-house.',
//   },
//   {
//     id: 'item-6',
//     question: 'What kind of reporting do we receive?',
//     answer:
//       'You get a clear weekly breakdown covering delivery health, reply rates, qualified meetings booked, winning messaging angles, and next week’s adjustments.',
//   },
// ];

// function initials(name) {
//   return name
//     .split(' ')
//     .map((part) => part[0])
//     .slice(0, 2)
//     .join('');
// }

// function TestimonialCard({ item }) {
//   return (
//     <article className="flex w-72 shrink-0 items-start gap-3.5 rounded-xl border border-border bg-card p-5 shadow-xs transition-colors duration-300 ease-out hover:border-primary hover:bg-accent/40 motion-reduce:transition-none sm:w-96">
//       <span
//         aria-hidden="true"
//         className="grid size-10 shrink-0 place-items-center rounded-full border border-primary/20 bg-accent text-sm font-medium text-accent-foreground"
//       >
//         {initials(item.name)}
//       </span>
//       <div className="min-w-0 flex-1">
//         <div className="flex items-baseline justify-between gap-3">
//           <p className="truncate text-sm font-medium text-foreground">{item.name}</p>
//           <p className="shrink-0 truncate text-xs text-muted-foreground">{item.role}</p>
//         </div>
//         <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground sm:text-base">
//           {item.quote}
//         </p>
//       </div>
//     </article>
//   );
// }

// function MarqueeRow({ items, reverse = false, duration = 40 }) {
//   const reduce = useReducedMotion();
//   const rowRef = useRef(null);
//   const trackRef = useRef(null);
//   const controls = useRef(null);
//   const inView = useInView(rowRef, { margin: '200px' });

//   useEffect(() => {
//     if (reduce || !trackRef.current) return;
//     const c = animate(
//       trackRef.current,
//       { x: reverse ? ['-50%', '0%'] : ['0%', '-50%'] },
//       { duration, ease: 'linear', repeat: Infinity },
//     );
//     controls.current = c;
//     return () => c.stop();
//   }, [reduce, reverse, duration]);

//   useEffect(() => {
//     const c = controls.current;
//     if (!c) return;
//     if (inView) c.play();
//     else c.pause();
//   }, [inView]);

//   return (
//     <div
//       ref={rowRef}
//       onMouseEnter={() => controls.current?.pause()}
//       onMouseLeave={() => inView && controls.current?.play()}
//       className={`relative flex w-full mask-[linear-gradient(to_right,transparent,black_8%,black_92%,transparent)] py-2 ${
//         reduce ? 'overflow-x-auto' : 'overflow-hidden'
//       }`}
//     >
//       <div ref={trackRef} className="flex w-max will-change-transform">
//         {(reduce ? [0] : [0, 1]).map((copy) => (
//           <div key={copy} aria-hidden={copy === 1} className="flex shrink-0 gap-5 pr-5">
//             {items.map((item) => (
//               <TestimonialCard key={`${copy}-${item.name}`} item={item} />
//             ))}
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

// function ParallaxBanner({ src, eyebrow, text }) {
//   return (
//     <section
//       aria-label="Featured banner"
//       className="relative h-[45vh] w-full [clip-path:inset(0)] md:h-[65vh]"
//     >
//       <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0">
//         <img src={src} alt="" loading="lazy" decoding="async" className="size-full object-cover" />
//         <div className="absolute inset-0 bg-linear-to-t from-black/85 via-black/35 to-black/20" />
//       </div>

//       <div className="content-container relative flex h-full items-end pb-8 md:pb-14">
//         <div className="max-w-2xl text-white">
//           <p className="text-xs font-medium tracking-[0.14em] text-primary uppercase">{eyebrow}</p>
//           <p className="mt-3 text-[clamp(1.5rem,3.5vw,2.75rem)] leading-[1.08] font-medium tracking-tight text-balance">
//             {text}
//           </p>
//         </div>
//       </div>
//     </section>
//   );
// }

// function FaqItem({ item, isOpen, onToggle }) {
//   const buttonId = `faq-btn-${item.id}`;
//   const panelId = `faq-panel-${item.id}`;

//   return (
//     <div
//       className={`rounded-lg border border-transparent transition-colors duration-300 ease-out motion-reduce:transition-none ${
//         isOpen ? 'border-border bg-card shadow-xs' : 'border-b-border hover:bg-accent/40'
//       }`}
//     >
//       <h3>
//         <button
//           id={buttonId}
//           type="button"
//           onClick={onToggle}
//           aria-expanded={isOpen}
//           aria-controls={panelId}
//           className="flex w-full items-center justify-between gap-4 rounded-lg px-4 py-4 text-left text-base font-medium text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none sm:px-5"
//         >
//           <span>{item.question}</span>
//           <span
//             className={`grid size-7 shrink-0 place-items-center rounded-full border border-border transition-colors duration-300 ${
//               isOpen
//                 ? 'border-primary bg-primary text-primary-foreground'
//                 : 'bg-background text-muted-foreground'
//             }`}
//           >
//             <IconChevronDown
//               aria-hidden="true"
//               className={`size-4 transition-transform duration-300 ${EASE} motion-reduce:transition-none ${
//                 isOpen ? 'rotate-180' : 'rotate-0'
//               }`}
//             />
//           </span>
//         </button>
//       </h3>

//       <div
//         id={panelId}
//         role="region"
//         aria-labelledby={buttonId}
//         className={`grid transition-[grid-template-rows,opacity] duration-300 ${EASE} motion-reduce:transition-none ${
//           isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
//         }`}
//       >
//         <div className="overflow-hidden">
//           <p className="px-4 pb-5 text-base leading-relaxed text-muted-foreground sm:px-5">
//             {item.answer}
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// }

// export function Section_10({
//   testimonials = TESTIMONIALS,
//   faqItems = FAQ_ITEMS,
//   bannerImage = '/trash/stripped-compressed-vibrant-pink-collaborative-tech-office.webp',
//   supportHref = '#contact',
// }) {
//   const [openItem, setOpenItem] = useState('item-1');

//   const midpoint = Math.ceil(testimonials.length / 2);
//   const rowOne = testimonials.slice(0, midpoint);
//   const rowTwo = testimonials.slice(midpoint);

//   return (
//     <div className="bg-background text-foreground">
//       {/* Testimonials */}
//       <section id="testimonials" className="section-padding relative w-full overflow-hidden">
//         <div className="flex w-full flex-col items-center">
//           <div className="content-container flex flex-col items-center gap-4 pb-8 text-center md:pb-12">
//             <p className="text-xs font-medium tracking-[0.14em] text-primary uppercase">
//               Client results
//             </p>
//             <h2 className="max-w-4xl text-[clamp(1.875rem,4vw,3rem)] leading-[1.08] font-medium tracking-tight text-balance text-foreground">
//               Sales teams that now have a predictable pipeline
//             </h2>
//             <p className="max-w-2xl text-base leading-relaxed text-pretty text-muted-foreground sm:text-lg">
//               Here is what B2B sales and marketing leaders say after their first quarter of outbound
//               with us.
//             </p>
//           </div>

//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true, amount: 0.2 }}
//             transition={{ duration: 0.5, delay: 0.1 }}
//             className="flex w-full flex-col gap-3"
//           >
//             <MarqueeRow items={rowOne} duration={42} />
//             {rowTwo.length > 0 && <MarqueeRow items={rowTwo} reverse duration={46} />}
//           </motion.div>
//         </div>
//       </section>

//       <ParallaxBanner
//         src={bannerImage}
//         eyebrow="Our approach"
//         text="Better data, cleaner sending and honest reporting. That is what turns outbound into pipeline."
//       />

//       {/* FAQ */}
//       <section id="faq" className="section-padding">
//         <div className="content-container">
//           <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
//             <div className="max-w-2xl lg:sticky lg:top-24 lg:col-span-5 lg:max-w-md">
//               <p className="mb-4 text-xs font-medium tracking-[0.14em] text-primary uppercase">
//                 FAQ
//               </p>
//               <h2 className="text-[clamp(1.75rem,3.5vw,2.75rem)] leading-[1.08] font-medium tracking-tight text-balance text-foreground">
//                 Questions we hear before every kickoff
//               </h2>
//               <p className="mt-4 text-base leading-relaxed text-pretty text-muted-foreground sm:text-lg">
//                 Straight answers on timelines, deliverability, lead quality and who owns what.
//               </p>
//               <p className="mt-6 text-base leading-relaxed text-muted-foreground">
//                 Still have a question? Talk to{' '}
//                 <Link
//                   href={supportHref}
//                   className="rounded-sm font-medium text-primary underline-offset-4 hover:underline focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
//                 >
//                   our team
//                 </Link>
//                 .
//               </p>
//             </div>

//             <div className="lg:col-span-7">
//               <div className="w-full divide-y divide-border rounded-xl bg-background p-2">
//                 {faqItems.map((item) => (
//                   <FaqItem
//                     key={item.id}
//                     item={item}
//                     isOpen={openItem === item.id}
//                     onToggle={() => setOpenItem((p) => (p === item.id ? null : item.id))}
//                   />
//                 ))}
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>
//     </div>
//   );
// }
'use client';
import { useEffect, useRef, useState } from 'react';
import { animate, useInView, useReducedMotion } from 'motion/react';
import { IconChevronDown } from '@tabler/icons-react';
import Link from 'next/link';

import { Reveal } from '../ui/Reveal'; // adjust path to where your Reveal lives

const EASE = 'ease-[cubic-bezier(0.22,1,0.36,1)]';

/* ---------- Content ---------- */
const TESTIMONIALS = [
  {
    name: 'Rohan Mehta',
    role: 'VP Sales, B2B SaaS',
    quote:
      'We had qualified meetings on the calendar within the first month, and our reps stopped chasing cold leads.',
  },
  {
    name: 'Sarah Mitchell',
    role: 'Head of Growth, Fintech',
    quote:
      'The weekly report is the best part. Replies, meetings, what changed, what is next. No fluff.',
  },
  {
    name: 'David Chen',
    role: 'Founder, IT Services',
    quote:
      'They fixed our deliverability first. Our old campaigns were landing in spam and we never knew.',
  },
  {
    name: 'Priya Sharma',
    role: 'CMO, Cybersecurity',
    quote:
      'Two angles tested side by side, and the data picked the winner. That is how outbound should work.',
  },
  {
    name: 'James Anderson',
    role: 'Sales Director, Logistics',
    quote:
      'The list quality was far better than what we bought before. Fewer bounces, more real conversations.',
  },
  {
    name: 'Maria Santos',
    role: 'Demand Gen Lead, HR Tech',
    quote:
      'Positive replies reached our team within minutes, so we never lost a warm lead to slow follow-up.',
  },
];

const FAQ_ITEMS = [
  {
    id: 'item-1',
    question: 'How long until we see our first meetings?',
    answer:
      'Most programs go live in about three weeks: one week for audience and inbox setup, one for messaging, and one to launch in small batches. First replies usually arrive in the first days after launch, and booked meetings follow shortly after.',
  },
  {
    id: 'item-2',
    question: 'How do you protect our email deliverability?',
    answer:
      'We send from separate sending domains, never your main one. Each inbox is warmed up and configured with SPF, DKIM and DMARC. We ramp volume slowly, verify every address before sending, and monitor bounces and spam placement daily.',
  },
  {
    id: 'item-3',
    question: 'How do you define a qualified lead?',
    answer:
      'We agree on your criteria before launch, usually budget, authority, need and timeline. Only replies that meet them are passed to your sales team as meetings, so you are not handed a list of unvetted names.',
  },
  {
    id: 'item-4',
    question: 'Will this connect to our CRM?',
    answer:
      'Yes. Positive replies and booked meetings are pushed to your CRM with the full conversation history, so your reps see the context before the first call.',
  },
  {
    id: 'item-5',
    question: 'Who owns the data and the campaigns?',
    answer:
      'You do. The prospect lists, sequences and landing pages we build for you are yours to keep, and we hand over everything if you decide to bring the work in-house.',
  },
  {
    id: 'item-6',
    question: 'What kind of reporting do we receive?',
    answer:
      'You get a clear weekly breakdown covering delivery health, reply rates, qualified meetings booked, winning messaging angles, and next week’s adjustments.',
  },
];

/* ---------- Helpers ---------- */
function initials(name) {
  return name
    .split(' ')
    .map((part) => part[0])
    .slice(0, 2)
    .join('');
}

// Each column shows every testimonial, starting at a different one,
// so the loop is always taller than the viewport and columns never line up.
function rotate(list, offset) {
  if (!list.length) return list;
  const n = offset % list.length;
  return [...list.slice(n), ...list.slice(0, n)];
}

/* ---------- Testimonial card ---------- */
function TestimonialCard({ item }) {
  return (
    <figure className="w-full rounded-xl border border-border bg-card p-6 shadow-xs transition-colors duration-300 ease-out hover:border-primary hover:bg-accent/40 motion-reduce:transition-none">
      <blockquote className="card-text text-sm sm:text-base">“{item.quote}”</blockquote>
      <figcaption className="mt-5 flex items-center gap-3">
        <span
          aria-hidden="true"
          className="grid size-10 shrink-0 place-items-center rounded-full border border-primary/20 bg-accent text-sm font-medium text-accent-foreground"
        >
          {initials(item.name)}
        </span>
        <div className="min-w-0">
          <cite className="block truncate text-sm font-medium text-foreground not-italic">
            {item.name}
          </cite>
          <span className="block truncate text-xs text-muted-foreground">{item.role}</span>
        </div>
      </figcaption>
    </figure>
  );
}

/* ---------- Vertical marquee column ---------- */
function MarqueeColumn({ items, reverse = false, duration = 40, className = '' }) {
  const reduce = useReducedMotion();
  const colRef = useRef(null);
  const trackRef = useRef(null);
  const controls = useRef(null);
  const inView = useInView(colRef, { margin: '200px' });

  useEffect(() => {
    if (reduce || !trackRef.current) return;
    const c = animate(
      trackRef.current,
      { y: reverse ? ['-50%', '0%'] : ['0%', '-50%'] },
      { duration, ease: 'linear', repeat: Infinity },
    );
    controls.current = c;
    return () => c.stop();
  }, [reduce, reverse, duration]);

  useEffect(() => {
    const c = controls.current;
    if (!c) return;
    if (inView) c.play();
    else c.pause();
  }, [inView]);

  return (
    <div
      ref={colRef}
      onMouseEnter={() => controls.current?.pause()}
      onMouseLeave={() => inView && controls.current?.play()}
      className={`relative h-full ${reduce ? 'overflow-y-auto' : 'overflow-hidden'} ${className}`}
    >
      <div ref={trackRef} className="flex flex-col will-change-transform">
        {(reduce ? [0] : [0, 1]).map((copy) => (
          <div key={copy} aria-hidden={copy === 1} className="flex flex-col gap-5 pb-5">
            {items.map((item) => (
              <TestimonialCard key={`${copy}-${item.name}`} item={item} />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------- Parallax banner ---------- */
function ParallaxBanner({ src, eyebrow, text }) {
  return (
    <section
      aria-label="Featured banner"
      className="relative h-[45vh] w-full [clip-path:inset(0)] md:h-[65vh]"
    >
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0">
        <img src={src} alt="" loading="lazy" decoding="async" className="size-full object-cover" />
        <div className="absolute inset-0 bg-linear-to-t from-black/85 via-black/35 to-black/20" />
      </div>

      <div className="content-container relative flex h-full items-end pb-8 md:pb-14">
        <Reveal className="max-w-2xl text-white">
          <p className="section-eyebrow mb-3">{eyebrow}</p>
          <p className="text-[clamp(1.5rem,3.5vw,2.75rem)] leading-[1.08] font-medium tracking-tight text-balance">
            {text}
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- FAQ item ---------- */
function FaqItem({ item, isOpen, onToggle }) {
  const buttonId = `faq-btn-${item.id}`;
  const panelId = `faq-panel-${item.id}`;

  return (
    <div
      className={`rounded-lg border border-transparent transition-colors duration-300 ease-out motion-reduce:transition-none ${
        isOpen ? 'border-border bg-card shadow-xs' : 'border-b-border hover:bg-accent/40'
      }`}
    >
      <h3>
        <button
          id={buttonId}
          type="button"
          onClick={onToggle}
          aria-expanded={isOpen}
          aria-controls={panelId}
          className="flex w-full items-center justify-between gap-4 rounded-lg px-4 py-4 text-left text-base font-medium text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none sm:px-5"
        >
          <span>{item.question}</span>
          <span
            className={`grid size-7 shrink-0 place-items-center rounded-full border transition-colors duration-300 ${
              isOpen
                ? 'border-primary bg-primary text-primary-foreground'
                : 'border-border bg-background text-muted-foreground'
            }`}
          >
            <IconChevronDown
              aria-hidden="true"
              className={`size-4 transition-transform duration-300 ${EASE} motion-reduce:transition-none ${
                isOpen ? 'rotate-180' : 'rotate-0'
              }`}
            />
          </span>
        </button>
      </h3>

      <div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        className={`grid transition-[grid-template-rows,opacity] duration-300 ${EASE} motion-reduce:transition-none ${
          isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="overflow-hidden">
          <p className="card-text px-4 pb-5 text-base sm:px-5">{item.answer}</p>
        </div>
      </div>
    </div>
  );
}

/* ---------- Section ---------- */
export function Section_10({
  testimonials = TESTIMONIALS,
  faqItems = FAQ_ITEMS,
  bannerImage = '/trash/stripped-compressed-vibrant-pink-collaborative-tech-office.webp',
  supportHref = '#contact',
}) {
  const [openItem, setOpenItem] = useState('item-1');

  const third = Math.max(1, Math.ceil(testimonials.length / 3));
  const columnOne = rotate(testimonials, 0);
  const columnTwo = rotate(testimonials, third);
  const columnThree = rotate(testimonials, third * 2);

  return (
    <div className="bg-background text-foreground">
      {/* Testimonials */}
      <section id="testimonials" className="section-padding relative w-full overflow-hidden">
        <div className="content-container">
          <div className="section-head flex flex-col items-center text-center">
            <Reveal>
              <p className="section-eyebrow">Client results</p>
            </Reveal>
            <Reveal as="h2" className="section-title mx-auto delay-100">
              Sales teams that now have a predictable pipeline
            </Reveal>
            <Reveal as="p" className="section-lead mx-auto delay-200">
              Here is what B2B sales and marketing leaders say after their first quarter of outbound
              with us.
            </Reveal>
          </div>

          <Reveal className="delay-300">
            <div className="grid h-[600px] grid-cols-1 gap-5 mask-[linear-gradient(to_bottom,transparent,black_15%,black_85%,transparent)] md:grid-cols-2 lg:h-[680px] lg:grid-cols-3">
              <MarqueeColumn items={columnOne} duration={38} />
              <MarqueeColumn items={columnTwo} reverse duration={46} className="hidden md:block" />
              <MarqueeColumn items={columnThree} duration={42} className="hidden lg:block" />
            </div>
          </Reveal>
        </div>
      </section>

      <ParallaxBanner
        src={bannerImage}
        eyebrow="Our approach"
        text="Better data, cleaner sending and honest reporting. That is what turns outbound into pipeline."
      />

      {/* FAQ */}
      <section id="faq" className="section-padding">
        <div className="content-container">
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="max-w-2xl lg:sticky lg:top-24 lg:col-span-5 lg:max-w-md">
              <Reveal>
                <p className="section-eyebrow">FAQ</p>
              </Reveal>
              <Reveal as="h2" className="section-title delay-100">
                Questions we hear before every kickoff
              </Reveal>
              <Reveal as="p" className="section-lead delay-200">
                Straight answers on timelines, deliverability, lead quality and who owns what.
              </Reveal>
              <Reveal as="p" className="card-text mt-6 delay-300">
                Still have a question? Talk to{' '}
                <Link
                  href={supportHref}
                  className="rounded-sm font-medium text-primary underline-offset-4 hover:underline focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                >
                  our team
                </Link>
                .
              </Reveal>
            </div>

            <Reveal className="delay-150 lg:col-span-7">
              <div className="w-full divide-y divide-border rounded-xl bg-background p-2">
                {faqItems.map((item) => (
                  <FaqItem
                    key={item.id}
                    item={item}
                    isOpen={openItem === item.id}
                    onToggle={() => setOpenItem((p) => (p === item.id ? null : item.id))}
                  />
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}