// // // --- Component ---
// // import { Card } from "@/components/ui/integrations-three-utils/card";
// // import * as React from "react";
// // import { Gemini } from "@/components/ui/integrations-three-utils/gemini";
// // import { Replit } from "@/components/ui/integrations-three-utils/replit";
// // import { MagicUI } from "@/components/ui/integrations-three-utils/magic-ui";
// // import { VSCodium } from "@/components/ui/integrations-three-utils/vs-codium";
// // import { MediaWiki } from "@/components/ui/integrations-three-utils/media-wiki";
// // import { GooglePaLM } from "@/components/ui/integrations-three-utils/google-palm";

// // export default function Integrations() {
// //   return (
// //     <section>
// //       <div className="py-32">
// //         <div className="mx-auto max-w-5xl px-6">
// //           <div>
// //             <h2 className="text-balance text-3xl font-semibold md:text-4xl">
// //               Integrate with your favorite tools
// //             </h2>
// //             <p className="text-muted-foreground mt-3 text-lg">
// //               Connect seamlessly with popular platforms and services to enhance
// //               your workflow.
// //             </p>
// //           </div>

// //           <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
// //             <IntegrationCard
// //               title="Google Gemini"
// //               description="Amet praesentium deserunt ex commodi tempore fuga voluptatem. Sit, sapiente."
// //             >
// //               <Gemini />
// //             </IntegrationCard>

// //             <IntegrationCard
// //               title="Replit"
// //               description="Amet praesentium deserunt ex commodi tempore fuga voluptatem. Sit, sapiente."
// //             >
// //               <Replit />
// //             </IntegrationCard>

// //             <IntegrationCard
// //               title="Magic UI"
// //               description="Amet praesentium deserunt ex commodi tempore fuga voluptatem. Sit, sapiente."
// //             >
// //               <MagicUI />
// //             </IntegrationCard>

// //             <IntegrationCard
// //               title="VSCodium"
// //               description="Amet praesentium deserunt ex commodi tempore fuga voluptatem. Sit, sapiente."
// //             >
// //               <VSCodium />
// //             </IntegrationCard>

// //             <IntegrationCard
// //               title="MediaWiki"
// //               description="Amet praesentium deserunt ex commodi tempore fuga voluptatem. Sit, sapiente."
// //             >
// //               <MediaWiki />
// //             </IntegrationCard>

// //             <IntegrationCard
// //               title="Google PaLM"
// //               description="Amet praesentium deserunt ex commodi tempore fuga voluptatem. Sit, sapiente."
// //             >
// //               <GooglePaLM />
// //             </IntegrationCard>
// //           </div>
// //         </div>
// //       </div>
// //     </section>
// //   );
// // }

// // const IntegrationCard = ({
// //   title,
// //   description,
// //   children,
// //   link = "https://github.com/meschacirung/cnblocks",
// // }: {
// //   title: string;
// //   description: string;
// //   children: React.ReactNode;
// //   link?: string;
// // }) => {
// //   return (
// //     <Card variant="soft" className="p-6">
// //       <div className="relative">
// //         <div className="*:size-10">{children}</div>

// //         <div className="mt-6 space-y-1.5">
// //           <h3 className="text-lg font-semibold">{title}</h3>
// //           <p className="text-muted-foreground line-clamp-2">{description}</p>
// //         </div>
// //       </div>
// //     </Card>
// //   );
// // };


// // // --- Demo ---
// // import Integrations from "@/components/ui/integrations-three";

// // export default function IntegrationsDemo() {
// //   return (
// //     <div className="bg-background text-foreground">
// //       <Integrations />
// //     </div>
// //   );
// // }
// // // --- Component ---
// // "use client";

// // import * as React from "react";
// // import {
// //   motion,
// //   useMotionTemplate,
// //   useMotionValue,
// //   useReducedMotion,
// // } from "framer-motion";
// // import { clsx, type ClassValue } from "clsx";
// // import { twMerge } from "tailwind-merge";

// // function cn(...inputs: ClassValue[]) {
// //   return twMerge(clsx(inputs));
// // }

// // export interface ValueItem {
// //   name: string;
// //   description: React.ReactNode;
// // }

// // export interface CareersValuesProps
// //   extends React.HTMLAttributes<HTMLElement> {
// //   heading?: string;
// //   subheading?: string;
// //   items?: ValueItem[];
// //   dayCloudImageUrl?: string;
// //   nightSkyImageUrl?: string;
// // }

// // const DEFAULT_VALUE_ITEMS: ValueItem[] = [
// //   {
// //     name: "Obsess over the details",
// //     description:
// //       "Exceptional products are built through deep craftsmanship, relentless iteration, and an obsessive focus on micro-interactions.",
// //   },
// //   {
// //     name: "Bias towards action",
// //     description:
// //       "Velocity is our competitive advantage. We prefer shipping and learning quickly over protracted debates and theoretical alignment.",
// //   },
// //   {
// //     name: "Default to transparency",
// //     description:
// //       "We share context openly, communicate candidly, and build trust through radical honesty across the entire organization.",
// //   },
// //   {
// //     name: "Customer-first mindset",
// //     description:
// //       "Everything we design and engineer starts and ends with real customer pain points and driving tangible business value.",
// //   },
// //   {
// //     name: "Think in first principles",
// //     description:
// //       "We question conventional assumptions, deconstruct complex problems, and engineer solutions from the ground up.",
// //   },
// //   {
// //     name: "Craft with passion",
// //     description:
// //       "We care deeply about our work. We take pride in building software that is elegant, durable, and genuinely delightful to use.",
// //   },
// //   {
// //     name: "High velocity, high quality",
// //     description:
// //       "Speed without quality creates tech debt. Quality without speed creates missed opportunities. We hold the bar high for both.",
// //   },
// //   {
// //     name: "Radical ownership",
// //     description:
// //       "No task is beneath anyone. We take full responsibility from inception to deployment without waiting to be told what to do.",
// //   },
// //   {
// //     name: "Win as a team",
// //     description:
// //       "We achieve greatness collectively. We celebrate individual contributions while optimizing for the shared mission.",
// //   },
// // ];

// // // Mathematical SVG Crosshair for grid intersections
// // function GridCrosshair({ className }: { className?: string }) {
// //   return (
// //     <svg
// //       aria-hidden="true"
// //       viewBox="0 0 13 13"
// //       fill="none"
// //       stroke="currentColor"
// //       strokeWidth="1.25"
// //       className={cn(
// //         "pointer-events-none absolute z-30 size-3 -translate-x-1/2 -translate-y-1/2 text-neutral-400 dark:text-neutral-600",
// //         className
// //       )}
// //     >
// //       <path d="M6.5 1.5v10M1.5 6.5h10" strokeLinecap="round" />
// //     </svg>
// //   );
// // }

// // interface ValueCardProps {
// //   name: string;
// //   description: React.ReactNode;
// //   idx: number;
// //   shouldReduceMotion: boolean | null;
// // }

// // function ValueCard({
// //   name,
// //   description,
// //   idx,
// //   shouldReduceMotion,
// // }: ValueCardProps) {
// //   const col = idx % 3;
// //   const row = Math.floor(idx / 3);

// //   const isLastCol = col === 2;
// //   const isBottomRow = row === 2;

// //   const mouseX = useMotionValue(0);
// //   const mouseY = useMotionValue(0);

// //   function handleMouseMove({
// //     currentTarget,
// //     clientX,
// //     clientY,
// //   }: React.MouseEvent<HTMLDivElement>) {
// //     const { left, top } = currentTarget.getBoundingClientRect();
// //     mouseX.set(clientX - left);
// //     mouseY.set(clientY - top);
// //   }

// //   return (
// //     <motion.div
// //       onMouseMove={handleMouseMove}
// //       initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
// //       whileInView={{ opacity: 1, y: 0 }}
// //       viewport={{ once: true, amount: 0.15 }}
// //       transition={{
// //         duration: 0.5,
// //         delay: shouldReduceMotion ? 0 : 0.05 * idx,
// //         ease: [0.21, 0.47, 0.32, 0.98],
// //       }}
// //       className={cn(
// //         "group relative flex flex-col justify-between border-t border-neutral-200/90 p-8 sm:p-10 font-satoshi dark:border-neutral-800/90",
// //         !isLastCol && "md:border-r"
// //       )}
// //     >
// //       {/* Vercel-style interactive spotlight glow */}
// //       <div className="pointer-events-none absolute inset-0 overflow-hidden">
// //         <motion.div
// //           aria-hidden="true"
// //           className="absolute -inset-px opacity-0 transition-opacity duration-300 group-hover:opacity-100"
// //           style={{
// //             background: useMotionTemplate`
// //               radial-gradient(
// //                 320px circle at ${mouseX}px ${mouseY}px,
// //                 rgba(249, 115, 22, 0.08),
// //                 transparent 80%
// //               )
// //             `,
// //           }}
// //         />

// //         <motion.div
// //           aria-hidden="true"
// //           className="absolute -inset-px hidden opacity-0 transition-opacity duration-300 group-hover:opacity-100 dark:block"
// //           style={{
// //             background: useMotionTemplate`
// //               radial-gradient(
// //                 260px circle at ${mouseX}px ${mouseY}px,
// //                 rgba(255, 255, 255, 0.05),
// //                 transparent 75%
// //               )
// //             `,
// //           }}
// //         />
// //       </div>

// //       {/* Grid Joints Crosshairs */}
// //       <GridCrosshair
// //         className={cn("left-0 top-0", col > 0 && "hidden md:block")}
// //       />
// //       {isLastCol && (
// //         <GridCrosshair className="left-full top-0 hidden md:block" />
// //       )}
// //       {isBottomRow && (
// //         <GridCrosshair
// //           className={cn("left-0 top-full", col > 0 && "hidden md:block")}
// //         />
// //       )}
// //       {idx === 8 && (
// //         <GridCrosshair className="left-full top-full hidden md:block" />
// //       )}

// //       {/* Card Content - Pure Satoshi */}
// //       <div className="relative z-10 font-satoshi">
// //         {/* Serial Number */}
// //         <span className="inline-block font-satoshi text-xs font-semibold tracking-wider tabular-nums text-orange-600 transition-transform duration-300 group-hover:translate-x-0.5 dark:text-orange-500">
// //           0{idx + 1}
// //         </span>

// //         {/* Card Heading */}
// //         <h3 className="mt-5 font-satoshi text-lg font-medium tracking-tight text-neutral-900 transition-colors duration-200 group-hover:text-black sm:text-xl dark:text-neutral-100 dark:group-hover:text-white">
// //           {name}
// //         </h3>

// //         {/* Card Body */}
// //         <div className="mt-3 font-satoshi text-pretty text-sm leading-relaxed text-neutral-500 transition-colors duration-200 group-hover:text-neutral-600 dark:text-neutral-400 dark:group-hover:text-neutral-300">
// //           {description}
// //         </div>
// //       </div>
// //     </motion.div>
// //   );
// // }

// // export function CareersValues({
// //   heading = "Our values",
// //   subheading,
// //   items = DEFAULT_VALUE_ITEMS,
// //   dayCloudImageUrl = "https://cdn.21st.dev/assets/mirror/ef/ef3f957762907f78c8f4d30da9af6beebb20f599f67a9eec184a798fe121d915.png",
// //   nightSkyImageUrl = "https://cdn.21st.dev/assets/mirror/5b/5b25eacb6c7a56e1646ebb11cece08df3a29109f1576bda42f959862fc4e744d.jpg",
// //   className,
// //   ...props
// // }: CareersValuesProps) {
// //   const shouldReduceMotion = useReducedMotion();

// //   return (
// //     <section
// //       aria-labelledby="careers-values-title"
// //       className={cn(
// //         "font-satoshi relative w-full overflow-hidden border-y border-neutral-200/90 bg-white px-4 sm:px-6 lg:px-8 dark:border-neutral-800/90 dark:bg-neutral-950",
// //         className
// //       )}
// //       {...props}
// //     >
// //       {/* Fontshare Satoshi Global Font Injector */}
// //       <style
// //         dangerouslySetInnerHTML={{
// //           __html: `
// //             @import url('https://api.fontshare.com/v2/css?f[]=satoshi@400,500,600,700,900&display=swap');
// //             .font-satoshi {
// //               font-family: 'Satoshi', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif !important;
// //             }
// //           `,
// //         }}
// //       />

// //       <div className="relative mx-auto max-w-6xl border-x border-neutral-200/90 dark:border-neutral-800/90">
// //         {/* Top Outer Crosshairs */}
// //         <GridCrosshair className="left-0 top-0" />
// //         <GridCrosshair className="left-full top-0" />

// //         <div className="w-full">
// //           {/* Header Area with Day / Night Animated Sky Background */}
// //           <div className="relative flex flex-col items-center justify-center pt-28 pb-20">
            
// //             {/* Sky Background Container with Soft Radial Feathering */}
// //             <div
// //               aria-hidden="true"
// //               className="pointer-events-none absolute left-1/2 top-1 h-[270px] w-full max-w-2xl -translate-x-1/2 overflow-hidden select-none [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)] [-webkit-mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]"
// //             >
// //               {/* --- 1. DAY MODE: ONLY DAY CLOUDS LOOP --- */}
// //               <div className="absolute inset-0 transition-opacity duration-700 dark:opacity-0">
// //                 <div className="absolute inset-0 bg-gradient-to-b from-sky-300/40 via-sky-200/20 to-transparent" />
                
// //                 <motion.div
// //                   className="flex w-max opacity-60 saturate-[1.2]"
// //                   animate={shouldReduceMotion ? { x: 0 } : { x: [0, -887] }}
// //                   transition={{
// //                     repeat: Infinity,
// //                     duration: 50,
// //                     ease: "linear",
// //                   }}
// //                 >
// //                   <img
// //                     alt=""
// //                     src={dayCloudImageUrl}
// //                     width={887}
// //                     height={267}
// //                     className="h-[240px] w-[887px] max-w-none flex-none select-none object-cover"
// //                   />
// //                   <img
// //                     alt=""
// //                     src={dayCloudImageUrl}
// //                     width={887}
// //                     height={267}
// //                     className="-ml-px h-[240px] w-[887px] max-w-none flex-none select-none object-cover"
// //                   />
// //                 </motion.div>
// //               </div>

// //               {/* --- 2. NIGHT MODE: ONLY NIGHT MOON IMAGE SEAMLESS LOOP --- */}
// //               <div className="absolute inset-0 opacity-0 transition-opacity duration-700 dark:opacity-100">
// //                 <motion.div
// //                   className="flex h-full w-[400%]"
// //                   animate={shouldReduceMotion ? { x: 0 } : { x: ["0%", "-50%"] }}
// //                   transition={{
// //                     repeat: Infinity,
// //                     duration: 45,
// //                     ease: "linear",
// //                   }}
// //                 >
// //                   {/* Panel 1: Normal Night Sky */}
// //                   <div className="h-full w-1/4 flex-shrink-0">
// //                     <img
// //                       alt="Night Moon Sky"
// //                       src={nightSkyImageUrl}
// //                       className="h-full w-full object-cover object-center pointer-events-none opacity-85 contrast-110"
// //                     />
// //                   </div>

// //                   {/* Panel 2: Mirrored Night Sky */}
// //                   <div className="h-full w-1/4 flex-shrink-0 -scale-x-100">
// //                     <img
// //                       alt="Night Moon Sky"
// //                       src={nightSkyImageUrl}
// //                       className="h-full w-full object-cover object-center pointer-events-none opacity-85 contrast-110"
// //                     />
// //                   </div>

// //                   {/* Panel 3: Normal Night Sky */}
// //                   <div className="h-full w-1/4 flex-shrink-0">
// //                     <img
// //                       alt="Night Moon Sky"
// //                       src={nightSkyImageUrl}
// //                       className="h-full w-full object-cover object-center pointer-events-none opacity-85 contrast-110"
// //                     />
// //                   </div>

// //                   {/* Panel 4: Mirrored Night Sky */}
// //                   <div className="h-full w-1/4 flex-shrink-0 -scale-x-100">
// //                     <img
// //                       alt="Night Moon Sky"
// //                       src={nightSkyImageUrl}
// //                       className="h-full w-full object-cover object-center pointer-events-none opacity-85 contrast-110"
// //                     />
// //                   </div>
// //                 </motion.div>
// //               </div>
// //             </div>

// //             {/* Header Title & Flag Icon - Pure Satoshi */}
// //             <div className="relative z-10 flex flex-col items-center text-center px-4 font-satoshi">
// //               <div className="flex size-10 items-center justify-center rounded-full border border-neutral-200/90 bg-white/80 shadow-sm backdrop-blur-md dark:border-neutral-800/90 dark:bg-neutral-900/80">
// //                 <svg
// //                   aria-hidden="true"
// //                   height="18"
// //                   width="18"
// //                   viewBox="0 0 18 18"
// //                   xmlns="http://www.w3.org/2000/svg"
// //                   className="size-4.5 text-neutral-800 dark:text-neutral-200"
// //                 >
// //                   <g
// //                     fill="none"
// //                     stroke="currentColor"
// //                     strokeLinecap="round"
// //                     strokeLinejoin="round"
// //                     strokeWidth="1.5"
// //                   >
// //                     <path d="M3.75,3.25h7.5c.552,0,1,.448,1,1v5H3.75" />
// //                     <path d="M12.25,5.75h2c.552,0,1,.448,1,1v4c0,.552-.448,1-1,1h-3.5c-.552,0-1-.448-1-1v-1.5" />
// //                     <line x1="10.043" x2="12.25" y1="11.457" y2="9.25" />
// //                     <line x1="3.75" x2="3.75" y1="1.75" y2="16.25" />
// //                   </g>
// //                 </svg>
// //               </div>

// //               <h2
// //                 id="careers-values-title"
// //                 className="mt-4 font-satoshi text-balance text-3xl font-medium tracking-tight text-neutral-900 sm:text-4xl dark:text-neutral-50"
// //               >
// //                 {heading}
// //               </h2>

// //               {subheading && (
// //                 <p className="mt-3 max-w-lg font-satoshi text-balance text-sm text-neutral-500 sm:text-base dark:text-neutral-400">
// //                   {subheading}
// //                 </p>
// //               )}
// //             </div>
// //           </div>

// //           {/* 3x3 Values Grid with 16 Joint Crosshairs */}
// //           <div className="grid w-full grid-cols-1 md:grid-cols-3">
// //             {items.map((item, idx) => (
// //               <ValueCard
// //                 key={item.name}
// //                 name={item.name}
// //                 description={item.description}
// //                 idx={idx}
// //                 shouldReduceMotion={shouldReduceMotion}
// //               />
// //             ))}
// //           </div>
// //         </div>
// //       </div>
// //     </section>
// //   );
// // }

// // export default CareersValues;

// // // --- Demo ---
// // // This is a file with a demo for your component
// // // That's what users will see in the preview
// // // Create new files in this directory to add more demos

// // import { CareersValues } from "@/components/ui/interactive-values-grid";

// // // ONLY DEFAULT EXPORT WILL BE TREATED AS A DEMO
// // export default function DemoOne() {
// //   return <CareersValues />;
// // }










// // import { ArrowUpRight, Calculator, AlertCircle, FileQuestion } from 'lucide-react';
// // import { motion } from 'motion/react';
// // import { useOutletContext } from 'react-router-dom';
// // import useFetch from '@/hooks/useFetch';
// // import LangLink from '@/components/common/LangLink';

// // function CalculatorCard({ item }) {
// //   return (
// //     <motion.div
// //       whileHover={{ y: -4 }}
// //       className="group border-gray-border bg-background focus-within:ring-primary hover:border-primary/50 hover:shadow-primary/5 relative flex h-full cursor-pointer flex-col rounded-2xl border p-6 transition-all duration-300 focus-within:border-transparent focus-within:ring-2 hover:shadow-lg sm:p-8"
// //     >
// //       <div className="mb-6 flex items-start justify-between">
// //         <div className="bg-foreground/5 text-muted group-hover:bg-primary/10 group-hover:text-primary rounded-xl p-3.5 transition-all duration-300 group-hover:scale-110">
// //           <Calculator size={24} aria-hidden="true" />
// //         </div>
// //         <ArrowUpRight
// //           size={20}
// //           className="text-muted/50 group-hover:text-primary transition-colors duration-300"
// //           aria-hidden="true"
// //         />
// //       </div>
// //       <h3 className="text-foreground group-hover:text-primary mb-3 text-xl font-bold transition-colors">{item.name}</h3>
// //       <p className="text-muted line-clamp-3 text-sm leading-relaxed font-medium">{item.info}</p>
// //       <LangLink to={`/calculators/${item.slug}`} className="absolute inset-0 z-10 rounded-2xl focus:outline-none">
// //         <span className="sr-only">Open {item.name}</span>
// //       </LangLink>
// //     </motion.div>
// //   );
// // }

// // export default function CalculatorHome() {
// //   // FIX 1: Destructured categorySlug to match what layout passes down
// //   const { categorySlug } = useOutletContext();

// //   // FIX 2: Updated endpoint to singular /category/ to match your Express backend router
// //   const url = `/calculators/category/${categorySlug || 'all'}`;
// //   const { data: calculators, isLoading, error } = useFetch(url);

// //   // FIX 3: Added a safety check fallback in case slug is temporarily undefined
// //   const formatTitle = (slug) => {
// //     if (!slug) return '';
// //     if (slug === 'all') return 'All Calculators';
// //     return slug
// //       .split('-')
// //       .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
// //       .join(' ');
// //   };

// //   const renderContent = () => {
// //     if (isLoading) {
// //       return (
// //         <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
// //           {Array.from({ length: 6 }).map((_, i) => (
// //             <div
// //               key={i}
// //               className="border-gray-border bg-foreground/5 flex h-48 animate-pulse flex-col rounded-2xl border p-6"
// //             >
// //               <div className="bg-background mb-6 h-12 w-12 rounded-xl" />
// //               <div className="bg-background mb-4 h-5 w-3/4 rounded" />
// //               <div className="bg-background mb-2 h-3 w-full rounded" />
// //               <div className="bg-background h-3 w-2/3 rounded" />
// //             </div>
// //           ))}
// //         </div>
// //       );
// //     }

// //     if (error) {
// //       return (
// //         <div className="border-gray-border bg-foreground/5 flex flex-col items-center justify-center rounded-2xl border py-20 text-center">
// //           <AlertCircle className="text-muted mb-4" size={32} />
// //           <p className="text-foreground mb-2 text-lg font-bold">Failed to load calculators</p>
// //           <p className="text-muted text-sm">Please check your connection and try again.</p>
// //         </div>
// //       );
// //     }

// //     if (!calculators?.length) {
// //       return (
// //         <div className="border-gray-border bg-foreground/5 flex flex-col items-center justify-center rounded-2xl border py-20 text-center">
// //           <FileQuestion className="text-muted mb-4" size={32} />
// //           <p className="text-foreground mb-2 text-lg font-bold">No calculators found</p>
// //           <p className="text-muted text-sm">We don't have any tools in this category yet.</p>
// //         </div>
// //       );
// //     }

// //     return (
// //       <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
// //         {calculators.map((item) => (
// //           <CalculatorCard key={item.id} item={item} />
// //         ))}
// //       </div>
// //     );
// //   };

// //   return (
// //     <div className="w-full flex-1 pb-24">
// //       <h3 className="title-secondary text-foreground mb-8">{formatTitle(categorySlug)}</h3>
// //       {renderContent()}
// //     </div>
// //   );
// // }
// // import { useState, useCallback } from 'react';
// // import { useParams } from 'react-router-dom';
// // import { RotateCcw, ChevronRight, AlertCircle, ArrowLeft } from 'lucide-react';
// // import useFetch from '@/hooks/useFetch';
// // import LangLink from '@/components/common/LangLink';

// // export default function CalculatorHubDetail() {
// //   const { slug } = useParams();
// //   const url = `/calculators/${slug}`;
// //   const { data: calculator, isLoading, error } = useFetch(url);

// //   // These will now reset automatically if you use the "key" prop in the router
// //   const [values, setValues] = useState({});
// //   const [results, setResults] = useState({});

// //   const handleInputChange = useCallback((id, value) => {
// //     setValues((prev) => ({ ...prev, [id]: value }));
// //   }, []);

// //   /**
// //    * Evaluates formulas safely.
// //    * Wrapped in useCallback to prevent unnecessary re-renders of child components
// //    */
// //   const evaluateFormula = useCallback((formula, vars) => {
// //     try {
// //       const keys = Object.keys(vars);
// //       const args = keys.map((key) => Number(vars[key]) || 0);
// //       const evaluator = new Function(...keys, `return ${formula}`);
// //       return evaluator(...args);
// //     } catch {
// //       return 0;
// //     }
// //   }, []);

// //   const calculate = () => {
// //     if (!calculator?.logic) return;

// //     const computed = {};
// //     calculator.logic.forEach((rule) => {
// //       if (rule.formula) {
// //         computed[rule.id] = evaluateFormula(rule.formula, { ...values, ...computed });
// //       } else if (rule.type === 'lookup') {
// //         computed[rule.id] = rule.values[values[rule.field]] || 0;
// //       } else if (rule.type === 'tier') {
// //         const val = computed[rule.compare];
// //         const tier = rule.ranges.find((r) => val <= r.max);
// //         computed[rule.id] = tier?.label || '';
// //       }
// //     });

// //     setResults(computed);
// //   };

// //   // --- Early Returns for UI States ---

// //   if (isLoading) return <LoadingSkeleton />;

// //   if (error || !calculator) return <ErrorState />;

// //   return (
// //     <div className="animate-fade-in mx-auto max-w-6xl px-4">
// //       <LangLink
// //         to="/calculators"
// //         className="text-muted hover:text-foreground mb-6 inline-flex items-center gap-2 text-xs font-bold tracking-widest uppercase transition-colors"
// //       >
// //         <ArrowLeft size={16} /> Back to calculators
// //       </LangLink>

// //       <div className="mb-12 text-center">
// //         <h1 className="title-display text-foreground mb-4 text-4xl sm:text-5xl">{calculator.name}</h1>
// //         <p className="text-muted mx-auto max-w-2xl text-lg">{calculator.info}</p>
// //       </div>

// //       <div className="grid items-start gap-8 lg:grid-cols-12">
// //         {/* Form Section */}
// //         <div className="border-gray-border bg-background rounded-2xl border p-6 shadow-sm md:p-10 lg:col-span-7">
// //           <div className="space-y-6">
// //             {calculator.fields?.map((field) => (
// //               <div key={field.id}>
// //                 <label className="text-foreground mb-2 block text-sm font-bold">{field.label}</label>
// //                 {field.type === 'input' ? (
// //                   <input
// //                     type="number"
// //                     className="border-gray-border bg-background focus:ring-primary/20 w-full rounded-xl border p-3.5 transition-all outline-none focus:ring-2"
// //                     onChange={(e) => handleInputChange(field.id, e.target.value)}
// //                     value={values[field.id] || ''}
// //                     placeholder="0.00"
// //                   />
// //                 ) : (
// //                   <div className="relative">
// //                     <select
// //                       className="border-gray-border bg-background focus:ring-primary/20 w-full appearance-none rounded-xl border p-3.5 outline-none focus:ring-2"
// //                       onChange={(e) => handleInputChange(field.id, e.target.value)}
// //                       value={values[field.id] || ''}
// //                     >
// //                       <option value="">Select option...</option>
// //                       {field.values?.map((v) => (
// //                         <option key={v} value={v}>
// //                           {v}
// //                         </option>
// //                       ))}
// //                     </select>
// //                     <ChevronRight
// //                       className="text-muted pointer-events-none absolute top-4 right-4 rotate-90"
// //                       size={18}
// //                     />
// //                   </div>
// //                 )}
// //               </div>
// //             ))}
// //             <button onClick={calculate} className="btn btn-solid w-full py-4 text-lg">
// //               Calculate Results
// //             </button>
// //           </div>
// //         </div>

// //         {/* Results Section */}
// //         <div className="lg:col-span-5">
// //           <div className="border-gray-border bg-foreground/5 sticky top-28 rounded-2xl border p-6 md:p-8">
// //             <h3 className="mb-6 text-xl font-bold">{calculator.result?.title || 'Results'}</h3>
// //             {Object.keys(results).length === 0 ? (
// //               <div className="border-gray-border rounded-2xl border-2 border-dashed py-12 text-center">
// //                 <p className="text-muted text-sm">Enter details</p>
// //               </div>
// //             ) : (
// //               <div className="space-y-4">
// //                 {calculator.result?.items?.map((item) => (
// //                   <div
// //                     key={item.value}
// //                     className="border-gray-border bg-background flex items-center justify-between rounded-2xl border p-4"
// //                   >
// //                     <span className="text-muted text-sm font-semibold">{item.label}</span>
// //                     <span className="text-primary text-xl font-black">
// //                       {typeof results[item.value] === 'number'
// //                         ? results[item.value].toLocaleString()
// //                         : results[item.value]}
// //                     </span>
// //                   </div>
// //                 ))}
// //                 <button
// //                   onClick={() => setResults({})}
// //                   className="text-muted hover:text-foreground mt-4 flex w-full cursor-pointer items-center justify-center gap-2 text-sm"
// //                 >
// //                   <RotateCcw size={14} /> Clear
// //                 </button>
// //               </div>
// //             )}
// //           </div>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }

// // // Sub-components for cleaner code
// // function LoadingSkeleton() {
// //   return (
// //     <div className="mx-auto max-w-6xl animate-pulse px-4 py-24">
// //       <div className="bg-foreground/5 mb-8 h-10 w-1/3" />
// //       <div className="bg-foreground/5 h-64 rounded-2xl" />
// //     </div>
// //   );
// // }

// // function ErrorState() {
// //   return (
// //     <div className="w-full py-32 text-center">
// //       <AlertCircle size={48} className="text-muted mx-auto mb-4" />
// //       <h2 className="mb-4 text-2xl font-bold">Not Found</h2>
// //       <LangLink to="/calculators" className="btn btn-solid">
// //         Return to Hub
// //       </LangLink>
// //     </div>
// //   );
// // }
// "use client"
// import { useMemo, useState } from 'react';
// import {
//   IconArrowUpRight,
//   IconSearch,
//   IconX,
//   IconAlertCircle,
//   IconMoodEmpty,
//   IconCalculator,
//   IconHeartbeat,
//   IconCoin,
//   IconRuler2,
//   IconCalendarEvent,
//   IconCode,
//   IconSchool,
//   IconTools,
// } from '@tabler/icons-react';
// import { motion, AnimatePresence } from 'motion/react';
// import { TOOLS } from './tools';
// import Link from 'next/link';
 

// /* Category slug -> icon. Anything unknown falls back to IconTools. */
// const CATEGORY_ICONS = {
//   finance: IconCoin,
//   health: IconHeartbeat,
//   math: IconCalculator,
//   conversion: IconRuler2,
//   'date-time': IconCalendarEvent,
//   developer: IconCode,
//   education: IconSchool,
// };

// const slugOf = (t) => (t.category || 'other').toString().toLowerCase().replace(/\s+/g, '-');
// const labelOf = (slug) =>
//   slug
//     .split('-')
//     .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
//     .join(' ');
// const iconOf = (slug) => CATEGORY_ICONS[slug] || IconTools;

// function ToolCard({ tool, Icon }) {
//   return (
//     <motion.li layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
//       <Link
//         href={`/tools/${tool.slug}`}
//         className="group border-border bg-card hover:border-primary/50 focus-visible:ring-ring relative flex h-full flex-col gap-4 rounded-xl border p-5 transition-colors outline-none focus-visible:ring-2"
//       >
//         <div className="flex items-start justify-between">
//           <span className="bg-accent text-accent-foreground group-hover:bg-primary group-hover:text-primary-foreground flex size-11 items-center justify-center rounded-lg transition-colors">
//             <Icon size={22} stroke={1.75} aria-hidden="true" />
//           </span>
//           <IconArrowUpRight
//             size={18}
//             aria-hidden="true"
//             className="text-muted-foreground group-hover:text-primary transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
//           />
//         </div>
//         <div className="space-y-1.5">
//           <h3 className="card-title">{tool.name}</h3>
//           <p className="card-text line-clamp-2">{tool.info}</p>
//         </div>
//       </Link>
//     </motion.li>
//   );
// }

// function Skeleton() {
//   return (
//     <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
//       {Array.from({ length: 6 }).map((_, i) => (
//         <div key={i} className="border-border bg-muted h-40 animate-pulse rounded-xl border" />
//       ))}
//     </div>
//   );
// }

// function Message({ Icon, title, text }) {
//   return (
//     <div className="border-border bg-muted flex flex-col items-center rounded-xl border py-20 text-center">
//       <Icon size={32} className="text-muted-foreground mb-4" aria-hidden="true" />
//       <p className="text-foreground mb-1 text-lg font-medium">{title}</p>
//       <p className="text-muted-foreground text-sm">{text}</p>
//     </div>
//   );
// }

// export default function AllTools() {
//   const tools = TOOLS;
//   const isLoading = false;
//   const error = null;
//   const [query, setQuery] = useState('');
//   const [active, setActive] = useState('all');

//   const categories = useMemo(() => {
//     const map = new Map();
//     (tools || []).forEach((t) => map.set(slugOf(t), (map.get(slugOf(t)) || 0) + 1));
//     return [...map.entries()].map(([slug, count]) => ({ slug, count }));
//   }, [tools]);

//   const groups = useMemo(() => {
//     const q = query.trim().toLowerCase();
//     const filtered = (tools || []).filter(
//       (t) =>
//         (active === 'all' || slugOf(t) === active) &&
//         (!q || `${t.name} ${t.info}`.toLowerCase().includes(q))
//     );
//     const map = new Map();
//     filtered.forEach((t) => map.set(slugOf(t), [...(map.get(slugOf(t)) || []), t]));
//     return [...map.entries()];
//   }, [tools, query, active]);

//   const total = tools?.length || 0;

//   return (
//     <div className="pb-24">
//       {/* Header: the search is the page's main action */}
//       <header className="content-container section-padding">
//         <div className="section-head mb-8!">
//           <h1 className="section-title">Every tool, one place</h1>
//           <p className="section-lead">
//             {total ? `${total} free tools` : 'Free tools'} for money, health, math and everyday
//             conversions. Search or pick a category.
//           </p>
//         </div>

//         <div className="relative max-w-xl">
//           <IconSearch
//             size={20}
//             aria-hidden="true"
//             className="text-muted-foreground pointer-events-none absolute top-1/2 left-4 -translate-y-1/2"
//           />
//           <input
//             type="search"
//             value={query}
//             onChange={(e) => setQuery(e.target.value)}
//             placeholder="Search tools, e.g. EMI, BMI, tax"
//             aria-label="Search tools"
//             className="border-border bg-card focus:ring-ring placeholder:text-muted-foreground w-full rounded-full border py-3.5 pr-12 pl-12 outline-none focus:ring-2"
//           />
//           {query && (
//             <button
//               onClick={() => setQuery('')}
//               aria-label="Clear search"
//               className="text-muted-foreground hover:text-foreground absolute top-1/2 right-4 -translate-y-1/2"
//             >
//               <IconX size={18} />
//             </button>
//           )}
//         </div>
//       </header>

//       <div className="content-container grid gap-10 lg:grid-cols-[14rem_1fr]">
//         {/* Category rail: sticky on desktop, scrolling chips on mobile */}
//         <nav aria-label="Categories" className="lg:sticky lg:top-24 lg:self-start">
//           <ul className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-2 lg:mx-0 lg:flex-col lg:gap-1 lg:overflow-visible lg:px-0">
//             {[{ slug: 'all', count: total }, ...categories].map(({ slug, count }) => {
//               const Icon = slug === 'all' ? IconTools : iconOf(slug);
//               const isActive = active === slug;
//               return (
//                 <li key={slug} className="shrink-0">
//                   <button
//                     onClick={() => setActive(slug)}
//                     aria-pressed={isActive}
//                     className={`flex w-full items-center gap-3 rounded-full px-4 py-2.5 text-sm font-medium whitespace-nowrap transition-colors lg:rounded-lg ${
//                       isActive
//                         ? 'bg-primary text-primary-foreground'
//                         : 'text-muted-foreground hover:bg-muted hover:text-foreground'
//                     }`}
//                   >
//                     <Icon size={18} aria-hidden="true" />
//                     <span className="flex-1 text-left">
//                       {slug === 'all' ? 'All tools' : labelOf(slug)}
//                     </span>
//                     <span className={`text-xs tabular-nums ${isActive ? 'opacity-80' : ''}`}>
//                       {count}
//                     </span>
//                   </button>
//                 </li>
//               );
//             })}
//           </ul>
//         </nav>

//         <main className="min-w-0 space-y-14">
//           {isLoading && <Skeleton />}
//           {error && (
//             <Message
//               Icon={IconAlertCircle}
//               title="Couldn't load tools"
//               text="Check your connection and refresh the page."
//             />
//           )}
//           {!isLoading && !error && groups.length === 0 && (
//             <Message
//               Icon={IconMoodEmpty}
//               title="No tools match your search"
//               text="Try a shorter keyword or choose another category."
//             />
//           )}

//           {groups.map(([slug, items]) => {
//             const Icon = iconOf(slug);
//             return (
//               <section key={slug} aria-labelledby={`cat-${slug}`}>
//                 <div className="mb-5 flex items-center gap-3">
//                   <h2 id={`cat-${slug}`} className="text-2xl font-medium tracking-tight">
//                     {labelOf(slug)}
//                   </h2>
//                   <span className="tag">{items.length} tools</span>
//                 </div>
//                 <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
//                   <AnimatePresence mode="popLayout">
//                     {items.map((t) => (
//                       <ToolCard key={t.id} tool={t} Icon={Icon} />
//                     ))}
//                   </AnimatePresence>
//                 </ul>
//               </section>
//             );
//           })}
//         </main>
//       </div>
//     </div>
//   );
// }
import AllTools from '../../../src/components/tools/AllTools';

export const metadata = {
  title: 'All Tools',
  description: 'Free calculators and converters for finance, health, math and more.',
};

export default function ToolsPage() {
  return <AllTools />;
}
