// // // 'use client';

// // // import { useState, useEffect } from 'react';
// // // import { motion, AnimatePresence } from 'framer-motion';
// // // import Image from 'next/image';
// // // import { cn } from '../../lib/cn';

// // // function FeatureSteps({
// // //   features,
// // //   className,
// // //   title = 'How to get Started',
// // //   autoPlayInterval = 3000,
// // //   imageHeight = 'h-[400px]',
// // // }) {
// // //   const [currentFeature, setCurrentFeature] = useState(0);
// // //   const [progress, setProgress] = useState(0);

// // //   useEffect(() => {
// // //     const timer = setInterval(() => {
// // //       if (progress < 100) {
// // //         setProgress((prev) => prev + 100 / (autoPlayInterval / 100));
// // //       } else {
// // //         setCurrentFeature((prev) => (prev + 1) % features.length);
// // //         setProgress(0);
// // //       }
// // //     }, 100);

// // //     return () => clearInterval(timer);
// // //   }, [progress, features.length, autoPlayInterval]);

// // //   return (
// // //     <div className={cn('p-8 md:p-12', className)}>
// // //       <div className="mx-auto w-full max-w-7xl">
// // //         <h2 className="mb-10 text-center text-3xl font-bold md:text-4xl lg:text-5xl">{title}</h2>

// // //         <div className="flex flex-col gap-6 md:grid md:grid-cols-2 md:gap-10">
// // //           <div className="order-2 space-y-8 md:order-1">
// // //             {features.map((feature, index) => (
// // //               <motion.div
// // //                 key={index}
// // //                 className="flex items-center gap-6 md:gap-8"
// // //                 initial={{ opacity: 0.3 }}
// // //                 animate={{ opacity: index === currentFeature ? 1 : 0.3 }}
// // //                 transition={{ duration: 0.5 }}
// // //               >
// // //                 <motion.div
// // //                   className={cn(
// // //                     'flex h-8 w-8 items-center justify-center rounded-full border-2 md:h-10 md:w-10',
// // //                     index === currentFeature
// // //                       ? 'scale-110 border-primary bg-primary text-primary-foreground'
// // //                       : 'border-muted-foreground bg-muted',
// // //                   )}
// // //                 >
// // //                   {index <= currentFeature ? (
// // //                     <span className="text-lg font-bold">✓</span>
// // //                   ) : (
// // //                     <span className="text-lg font-semibold">{index + 1}</span>
// // //                   )}
// // //                 </motion.div>

// // //                 <div className="flex-1">
// // //                   <h3 className="text-xl font-semibold md:text-2xl">
// // //                     {feature.title || feature.step}
// // //                   </h3>
// // //                   <p className="text-sm text-muted-foreground md:text-lg">{feature.content}</p>
// // //                 </div>
// // //               </motion.div>
// // //             ))}
// // //           </div>

// // //           <div
// // //             className={cn(
// // //               'relative order-1 h-50 overflow-hidden rounded-lg md:order-2 md:h-75 lg:h-100',
// // //             )}
// // //           >
// // //             <AnimatePresence mode="wait">
// // //               {features.map(
// // //                 (feature, index) =>
// // //                   index === currentFeature && (
// // //                     <motion.div
// // //                       key={index}
// // //                       className="absolute inset-0 overflow-hidden rounded-lg"
// // //                       initial={{ y: 100, opacity: 0, rotateX: -20 }}
// // //                       animate={{ y: 0, opacity: 1, rotateX: 0 }}
// // //                       exit={{ y: -100, opacity: 0, rotateX: 20 }}
// // //                       transition={{ duration: 0.5, ease: 'easeInOut' }}
// // //                     >
// // //                       <Image
// // //                         src={feature.image}
// // //                         alt={feature.step}
// // //                         className="h-full w-full transform object-cover transition-transform"
// // //                         width={1000}
// // //                         height={500}
// // //                       />
// // //                       <div className="absolute right-0 bottom-0 left-0 h-2/3 bg-linear-to-t from-background via-background/50 to-transparent" />
// // //                     </motion.div>
// // //                   ),
// // //               )}
// // //             </AnimatePresence>
// // //           </div>
// // //         </div>
// // //       </div>
// // //     </div>
// // //   );
// // // }

// // // const features = [
// // //   {
// // //     step: 'Step 1',
// // //     title: 'Learn the Basics',
// // //     content: 'Start your Web3 journey by learning the basics of blockchain.',
// // //     image:
// // //       'https://cdn.21st.dev/assets/mirror/ba/ba157d049e59513a30a7d4ec04fc9ea8af159f81cc9e54700ed127889b91d967.jpg',
// // //   },
// // //   {
// // //     step: 'Step 2',
// // //     title: 'Deep Dive',
// // //     content: 'Dive deep into blockchain fundamentals and smart contract development.',
// // //     image:
// // //       'https://cdn.21st.dev/assets/mirror/85/85e84077a6db13908b5d28903e8107f131e685fee136869651ae5eccda88a020.jpg',
// // //   },
// // //   {
// // //     step: 'Step 3',
// // //     title: 'Build Projects',
// // //     content: 'Graduate with hands-on Web3 experience through building decentralized applications.',
// // //     image:
// // //       'https://cdn.21st.dev/assets/mirror/f6/f6d1e174377ea631cd11224860ab67347e8cc4844ad94d6d2dee6521b8b5dd55.jpg',
// // //   },
// // // ];

// // // export function Section_3() {
// // //   return (
// // //     <FeatureSteps
// // //       features={features}
// // //       title="Your Journey Starts Here"
// // //       autoPlayInterval={4000}
// // //       imageHeight="h-[500px]"
// // //     />
// // //   );
// // // }
// // 'use client';

// // import { useState } from 'react';
// // import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
// // import Image from 'next/image';
// // import { cn } from '../../lib/cn';

// // // One image per step, same order as data.steps. Replace with real photos.
// // const STEP_IMAGES = [
// //   '/images/about/process-1.jpg',
// //   '/images/about/process-2.jpg',
// //   '/images/about/process-3.jpg',
// //   '/images/about/process-4.jpg',
// // ];

// // const AUTOPLAY_MS = 5000;

// // export function Section_3({ data = {} }) {
// //   const steps = data.steps ?? [];
// //   const [current, setCurrent] = useState(0);
// //   const [paused, setPaused] = useState(false);
// //   const reduceMotion = useReducedMotion();
// //   const autoPlay = !reduceMotion && !paused && steps.length > 1;

// //   if (steps.length === 0) return null;

// //   const next = () => setCurrent((prev) => (prev + 1) % steps.length);

// //   return (
// //     <section className="section-padding bg-background">
// //       <div className="content-container">
// //         <div className="section-head mx-auto text-center">
// //           {data.badge && <span className="tag">{data.badge}</span>}
// //           <h2 className="section-title">{data.title}</h2>
// //           {data.description && <p className="section-lead">{data.description}</p>}
// //         </div>

// //         <div
// //           className="grid items-center gap-8 md:grid-cols-2 md:gap-12"
// //           onMouseEnter={() => setPaused(true)}
// //           onMouseLeave={() => setPaused(false)}
// //           onFocus={() => setPaused(true)}
// //           onBlur={() => setPaused(false)}
// //         >
// //           {/* Steps: a real sequence, so numbering is meaningful */}
// //           <ol className="order-2 md:order-1">
// //             {steps.map((step, index) => {
// //               const isActive = index === current;
// //               const isDone = index < current;
// //               return (
// //                 <li key={step.title}>
// //                   <button
// //                     type="button"
// //                     onClick={() => setCurrent(index)}
// //                     aria-current={isActive ? 'step' : undefined}
// //                     className={cn(
// //                       'group relative flex w-full gap-5 rounded-2xl p-4 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring md:p-5',
// //                       isActive ? 'bg-muted' : 'hover:bg-muted/50',
// //                     )}
// //                   >
// //                     <span
// //                       className={cn(
// //                         'flex h-9 w-9 shrink-0 items-center justify-center rounded-full border text-sm font-semibold transition-colors md:h-10 md:w-10',
// //                         isActive && 'border-primary bg-primary text-primary-foreground',
// //                         isDone && 'border-primary text-primary',
// //                         !isActive && !isDone && 'border-border text-muted-foreground',
// //                       )}
// //                     >
// //                       {isDone ? '✓' : index + 1}
// //                     </span>

// //                     <span className="flex-1">
// //                       <span
// //                         className={cn(
// //                           'block text-lg font-medium tracking-tight transition-colors md:text-xl',
// //                           isActive ? 'text-foreground' : 'text-muted-foreground',
// //                         )}
// //                       >
// //                         {step.title}
// //                       </span>
// //                       <AnimatePresence initial={false}>
// //                         {isActive && (
// //                           <motion.span
// //                             key="content"
// //                             className="block overflow-hidden"
// //                             initial={{ height: 0, opacity: 0 }}
// //                             animate={{ height: 'auto', opacity: 1 }}
// //                             exit={{ height: 0, opacity: 0 }}
// //                             transition={{ duration: 0.3, ease: 'easeInOut' }}
// //                           >
// //                             <span className="card-text block pt-2">{step.content}</span>
// //                           </motion.span>
// //                         )}
// //                       </AnimatePresence>
// //                     </span>

// //                     {/* Progress bar for the active step */}
// //                     {isActive && (
// //                       <span className="absolute right-5 bottom-0 left-5 h-0.5 overflow-hidden rounded-full bg-border">
// //                         <motion.span
// //                           key={`${current}-${autoPlay}`}
// //                           className="block h-full origin-left bg-primary"
// //                           initial={{ scaleX: autoPlay ? 0 : 1 }}
// //                           animate={{ scaleX: 1 }}
// //                           transition={{ duration: autoPlay ? AUTOPLAY_MS / 1000 : 0, ease: 'linear' }}
// //                           onAnimationComplete={() => autoPlay && next()}
// //                         />
// //                       </span>
// //                     )}
// //                   </button>
// //                 </li>
// //               );
// //             })}
// //           </ol>

// //           {/* Image */}
// //           <div className="relative order-1 aspect-[4/3] overflow-hidden rounded-[2rem] bg-muted md:order-2">
// //             <AnimatePresence mode="wait">
// //               <motion.div
// //                 key={current}
// //                 className="absolute inset-0"
// //                 initial={reduceMotion ? false : { opacity: 0, scale: 1.04 }}
// //                 animate={{ opacity: 1, scale: 1 }}
// //                 exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
// //                 transition={{ duration: 0.45, ease: 'easeInOut' }}
// //               >
// //                 <Image
// //                   src={STEP_IMAGES[current % STEP_IMAGES.length]}
// //                   alt={steps[current].title}
// //                   fill
// //                   sizes="(min-width: 768px) 50vw, 100vw"
// //                   className="object-cover"
// //                 />
// //               </motion.div>
// //             </AnimatePresence>
// //           </div>
// //         </div>
// //       </div>
// //     </section>
// //   );
// // }
// // --- Component ---
// import { MoveRight, PhoneCall } from "lucide-react";
// import { Badge } from "@/components/ui/badge";
// import { Button } from "@/components/ui/button";

// export function Section_2() {
//   return (
//     <div className="w-full py-20 lg:py-40">
//       <div className="container mx-auto">
//         <div className="flex flex-col text-center bg-muted rounded-md p-4 lg:p-14 gap-8 items-center">
//           <div>
//             <Badge>Get started</Badge>
//           </div>
//           <div className="flex flex-col gap-2">
//             <h3 className="text-3xl md:text-5xl tracking-tighter max-w-xl font-regular">
//               Try our platform today!
//             </h3>
//             <p className="text-lg leading-relaxed tracking-tight text-muted-foreground max-w-xl">
//               Managing a small business today is already tough. Avoid further
//               complications by ditching outdated, tedious trade methods. Our goal
//               is to streamline SMB trade, making it easier and faster than ever.
//             </p>
//           </div>
//           <div className="flex flex-row gap-4">
//             <Button className="gap-4" variant="outline">
//               Jump on a call <PhoneCall className="w-4 h-4" />
//             </Button>
//             <Button className="gap-4">
//               Sign up here <MoveRight className="w-4 h-4" />
//             </Button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

 'use client';

import Link from 'next/link';
import { IconArrowRight, IconMail, IconPhoneCall } from '@tabler/icons-react';
import { Button } from '../ui/Button';

const stroke = 1.75;

export function Section_3({ data = {} }) {
  return (
    <section className="section-padding bg-background">
      <div className="content-container">
        <div className="grid items-center gap-10 rounded-[2rem] bg-muted p-6 sm:p-10 lg:grid-cols-12 lg:gap-12 lg:p-14">
          {/* Copy */}
          <div className="space-y-5 lg:col-span-7">
            {data.badge && <span className="tag bg-background">{data.badge}</span>}
            <h2 className="section-title max-w-xl">{data.title}</h2>
            <p className="section-lead max-w-xl">{data.description}</p>
          </div>

          {/* Actions + contact details */}
          <div className="space-y-6 lg:col-span-5">
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              <Button
                as={Link}
                href={data.primary_href ?? '/contact'}
                size="lg"
                pill
                rightIcon={<IconArrowRight stroke={stroke} />}
                iconMotion="arrow"
              >
                {data.primary_label}
              </Button>
              <Button
                as="a"
                href={data.secondary_href ?? '#'}
                variant="outline"
                size="lg"
                pill
                leftIcon={<IconPhoneCall stroke={stroke} />}
              >
                {data.secondary_label}
              </Button>
            </div>

            <ul className="space-y-2 border-t border-border pt-5 text-sm">
              {data.email && (
                <li className="flex items-center gap-2 text-muted-foreground">
                  <IconMail size={18} stroke={stroke} className="text-primary" aria-hidden="true" />
                  <a
                    href={`mailto:${data.email}`}
                    className="font-medium text-foreground underline-offset-4 hover:underline"
                  >
                    {data.email}
                  </a>
                </li>
              )}
              {data.phone && (
                <li className="flex items-center gap-2 text-muted-foreground">
                  <IconPhoneCall
                    size={18}
                    stroke={stroke}
                    className="text-primary"
                    aria-hidden="true"
                  />
                  <a
                    href={`tel:${data.phone.replace(/\s/g, '')}`}
                    className="font-medium text-foreground underline-offset-4 hover:underline"
                  >
                    {data.phone}
                  </a>
                </li>
              )}
              {data.hours && <li className="pl-[26px] text-muted-foreground">{data.hours}</li>}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}