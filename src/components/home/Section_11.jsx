import { cn } from "../../lib/cn";
import { InfiniteSlider } from "@/components/ui/infinite-slider";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

 
const testimonials = [
  {
    quote:
      "Efferd is so polished I might just retire and become a full-time potato farmer. The ecosystem is in safe hands.",
    image: "https://cdn.21st.dev/assets/mirror/51/513d06f542692036ff0bb17938f04b3efd60567ba2cae08049469d21f18e0524.jpg",
    name: "Shadcn",
    role: "Founder",
    company: "Shadcn UI",
  },
  {
    quote:
      "Efferd is why I still have hair. No more pulling it out over centering divs or fighting with CSS grid.",
    image: "https://cdn.21st.dev/assets/mirror/fa/fa600e6e3f008d0a54390646f123fcd1c952304522185e7b85837595eacb74db.jpg",
    name: "Guillermo Rauch",
    role: "CEO",
    company: "Vercel",
  },

  {
    quote:
      "I tried to buy Efferd but they wouldn't sell. So I just bought Twitter instead to complain about it.",
    image: "https://unavatar.io/x/elonmusk",
    name: "Elon Musk",
    role: "CEO",
    company: "X.com",
  },
  {
    quote:
      "We just acquired Efferd for 3 gazillion dollars. We're calling it iEfferd. It's our best product yet.",
    image: "https://unavatar.io/x/tim_cook",
    name: "Tim Cook",
    role: "CEO",
    company: "Apple",
  },
  {
    quote:
      "I'm considering shipping Efferd components with Prime delivery. 2-day shipping on beautiful UIs? Done.",
    image: "https://unavatar.io/x/JeffBezos",
    name: "Jeff Bezos",
    role: "Founder",
    company: "Amazon",
  },
  {
    quote:
      "We're rewriting OpenAI's entire frontend in Efferd. The AGI told us it's the only logical choice.",
    image: "https://unavatar.io/x/sama",
    name: "Sam Altman",
    role: "CEO",
    company: "OpenAI",
  },
  {
    quote:
      "We processed 100 petabytes of data to find the perfect UI library. The algorithm returned 'Efferd' with 99.9% confidence.",
    image: "https://unavatar.io/x/sundarpichai",
    name: "Sundar Pichai",
    role: "CEO",
    company: "Google",
  },
  {
    quote:
      "Our links might 404 sometimes, but thanks to Efferd, at least the 404 page looks absolutely stunning.",
    image: "https://cdn.21st.dev/assets/mirror/f4/f4913839b819c1ff0504a29fcaa228f16bfafc248be78282d14556dabcc1e131.jpg",
    name: "Steven Tey",
    role: "Founder",
    company: "Dub.co",
  },
  {
    quote:
      "It's so fast, I finished my UI sprint before my next meeting even started. Open source for the win.",
    image: "https://unavatar.io/x/peer_rich",
    name: "Peer Richelsen",
    role: "Co-Founder",
    company: "Cal.com",
  },
];

const firstColumn = testimonials.slice(0, 3);
const secondColumn = testimonials.slice(3, 6);
const thirdColumn = testimonials.slice(6, 9);

export function TestimonialsSection() {
  return (
    <section className="relative py-10">
      <div className="mx-auto max-w-5xl">
        <div className="mx-auto flex max-w-sm flex-col items-center justify-center gap-4">
          <div className="flex justify-center">
            <div className="rounded-lg border px-4 py-1">Testimonials</div>
          </div>

          <h2 className="font-bold text-3xl tracking-tighter lg:text-4xl">
            What our users say
          </h2>
          <p className="text-center text-muted-foreground text-sm">
            See what our customers have to say about us.
          </p>
        </div>

        <div
          className={cn(
            "mt-10 flex max-h-160 justify-center gap-6 overflow-hidden",
            "mask-[linear-gradient(to_bottom,transparent,black_25%,black_75%,transparent)]",
          )}
        >
          <InfiniteSlider direction="vertical" speed={30} speedOnHover={15}>
            {firstColumn.map((testimonial) => (
              <TestimonialsCard
                key={testimonial.name}
                testimonial={testimonial}
              />
            ))}
          </InfiniteSlider>
          <InfiniteSlider
            className="hidden md:block"
            direction="vertical"
            speed={50}
            speedOnHover={25}
          >
            {secondColumn.map((testimonial) => (
              <TestimonialsCard
                key={testimonial.name}
                testimonial={testimonial}
              />
            ))}
          </InfiniteSlider>
          <InfiniteSlider
            className="hidden lg:block"
            direction="vertical"
            speed={35}
            speedOnHover={17}
          >
            {thirdColumn.map((testimonial) => (
              <TestimonialsCard
                key={testimonial.name}
                testimonial={testimonial}
              />
            ))}
          </InfiniteSlider>
        </div>
      </div>
    </section>
  );
}

function TestimonialsCard({
  testimonial,
  className,
  ...props
}) {
  const { quote, image, name, role, company } = testimonial;
  return (
    <figure
      className={cn(
        "w-full max-w-xs rounded-3xl border bg-card p-8 shadow-foreground/10 shadow-lg dark:bg-card/20",
        className,
      )}
      {...props}
    >
      <blockquote>{quote}</blockquote>
      <figcaption className="mt-5 flex items-center gap-2">
        <Avatar className="size-8 rounded-full">
          <AvatarImage alt={`${name}'s profile picture`} src={image} />
          <AvatarFallback>{name.charAt(0)}</AvatarFallback>
        </Avatar>
        <div className="flex flex-col">
          <cite className="font-medium not-italic leading-5 tracking-tight">
            {name}
          </cite>
          <span className="text-muted-foreground text-sm leading-5 tracking-tight">
            {role} {company && `, ${company}`}
          </span>
        </div>
      </figcaption>
    </figure>
  );
}






// --- Component ---
/**
 * Cue Foundations · Split Panel Image-Synced FAQ/Features
 * ────────────────────────────────────────────
 * A two-panel FAQ accordion where opening a question cross-fades a de-blurring poster-style image on the right using pure CSS grid-row transitions.
 *
 * The full AI prompt used to design this lives at:
 *   lib/prompts/split-panel-image-synced-faq-features.md
 *
 * Awwwards-tier premium version → https://cuedesign.space/component/cue122
 *
 * Original Cue ID: cue122
 * Category: Sections & Layouts
 * ────────────────────────────────────────────
 */

import { useState } from "react";

/* ============================================================
   FaqAccordion — single-file React (TSX) drop-in.
   Split-panel tab switcher: 5 accordion items on the left, a
   soft-blur Pinterest image on the right that cross-fades to
   match the currently open item. Single-open state.

   Usage:  <FaqAccordion />   (all copy + images baked in)
           <FaqAccordion items={CUSTOM} />
   Requires: React 18+
   ============================================================ */

const PROXY = "https://wsrv.nl/?url=";

export type FaqItem = {
  num: string;
  question: string;
  answer: string;
  img: string;
};

const DEFAULT_ITEMS: FaqItem[] = [
  {
    num: "01",
    question: "What are these components?",
    answer:
      "These are carefully crafted Framer components focused on smooth motion, clean structure, and modern interaction patterns. Each component is built to feel intentional, lightweight, and ready to drop into real projects without extra setup.",
    img: PROXY + encodeURIComponent("i.pinimg.com/1200x/97/86/c7/9786c75cf0594852c0097f263268f1b9.jpg"),
  },
  {
    num: "02",
    question: "Can I customize them?",
    answer:
      "Every prop, color, and timing curve is exposed at the top of each file so you can wire it to your own design tokens without touching internals. Nothing is hardcoded — swap fonts, spacing, and durations and the motion stays balanced.",
    img: PROXY + encodeURIComponent("i.pinimg.com/1200x/3d/2e/90/3d2e90b8d9f0f2212c4bb0d4cb00d1ab.jpg"),
  },
  {
    num: "03",
    question: "Are they responsive?",
    answer:
      "Every component ships with a mobile breakpoint. Touch handlers, layout, and typography all adapt down to 320 px without losing the feel or the timing that makes the interaction read on desktop.",
    img: PROXY + encodeURIComponent("i.pinimg.com/1200x/a7/2c/6b/a72c6b401485df6e19218348f3fb2130.jpg"),
  },
  {
    num: "04",
    question: "Can I use them commercially?",
    answer:
      "Yes. Use them in production sites, client work, or personal projects. Attribution is appreciated but not required. Redistributing the collection itself as a template is the only thing off-limits.",
    img: PROXY + encodeURIComponent("i.pinimg.com/1200x/86/d7/70/86d77085718d949e7052ecc12a0d6114.jpg"),
  },
  {
    num: "05",
    question: "Do they work well together?",
    answer:
      "They're built on the same tokens, spacing scale, and easing curves — designed to compose. A hero, a filter row, and a CTA from this library will feel like they were made together.",
    img: PROXY + encodeURIComponent("i.pinimg.com/736x/e8/89/cc/e889ccd45a9edd0642d42b53b6d597d0.jpg"),
  },
];

type Props = {
  eyebrow?: string;
  items?: FaqItem[];
  defaultOpen?: number;
};

export default function FaqAccordion({
  eyebrow = "tab switcher",
  items = DEFAULT_ITEMS,
  defaultOpen = 0,
}: Props) {
  const [active, setActive] = useState<number | null>(defaultOpen);
  const [lastImg, setLastImg] = useState<number>(defaultOpen);

  const onClick = (i: number) => {
    if (active === i) {
      setActive(null);
      return;
    }
    setActive(i);
    setLastImg(i);
  };

  return (
    <>
      <style>{CSS}</style>

      <div className="fa-stage">
        <aside className="fa-panel-left">
          <span className="fa-eyebrow">{eyebrow}</span>

          <div className="fa-faq">
            {items.map((it, i) => (
              <div
                key={it.num}
                className={`fa-item${active === i ? " open" : ""}`}
              >
                <button className="fa-row" type="button" onClick={() => onClick(i)}>
                  <span className="fa-num">{it.num}</span>
                  <span className="fa-q">{it.question}</span>
                  <span className="fa-icon">
                    <span className="fa-v"></span>
                    <span className="fa-h"></span>
                  </span>
                </button>
                <div className="fa-body">
                  <span className="fa-spacer1"></span>
                  <div className="fa-content-wrap">
                    <div className="fa-content">
                      <p>{it.answer}</p>
                    </div>
                  </div>
                  <span className="fa-spacer2"></span>
                </div>
              </div>
            ))}
          </div>
        </aside>

        <aside className="fa-panel-right">
          {items.map((it, i) => (
            <img
              key={it.num}
              className={lastImg === i ? "active" : ""}
              src={it.img}
              alt=""
              draggable={false}
            />
          ))}
        </aside>
      </div>
    </>
  );
}

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Geist+Mono:wght@400;500;700&family=Inter+Tight:wght@400;500;600&family=Inter:wght@400;500;600&display=swap');

*, *::before, *::after { box-sizing: border-box; }
html, body { height: 100%; margin: 0; padding: 0; }
body {
  min-height: 100vh;
  font-family: 'Inter Tight', 'Inter', -apple-system, sans-serif;
  background: #000;
  color: #fff;
  overflow: hidden;
  -webkit-font-smoothing: antialiased;
}

.fa-stage {
  display: grid;
  grid-template-columns: 1fr 1fr;
  width: 100%;
  height: 100vh;
}

/* ============ LEFT PANEL ============ */
.fa-panel-left {
  position: relative;
  background: #000;
  padding: 56px 72px;
  display: flex; flex-direction: column;
}
.fa-eyebrow {
  font-family: 'Geist Mono', 'JetBrains Mono', monospace;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: -0.02em;
  text-transform: uppercase;
  color: #fff;
  margin-bottom: auto;
}
.fa-faq { margin-top: 0; }
.fa-item {
  border-bottom: 1px solid rgba(255, 255, 255, 0.20);
}
.fa-row {
  appearance: none;
  border: none; background: transparent;
  width: 100%;
  display: grid;
  grid-template-columns: 40px 1fr 22px;
  column-gap: 24px;
  align-items: center;
  padding: 22px 0;
  cursor: pointer;
  color: #fff;
  text-align: left;
  opacity: 0.30;
  transition: opacity 0.35s cubic-bezier(0.22, 1, 0.36, 1);
  font-family: inherit;
}
.fa-item.open .fa-row { opacity: 1; }
.fa-item:not(.open):hover .fa-row { opacity: 0.55; }

.fa-num {
  font-family: 'Geist Mono', monospace;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: -0.02em;
  text-transform: uppercase;
  line-height: 1;
}
.fa-q {
  font-family: 'Inter Tight', 'Inter', sans-serif;
  font-size: 18px;
  letter-spacing: -0.01em;
  line-height: 1;
}

.fa-icon {
  position: relative;
  width: 14px; height: 14px;
  justify-self: end;
  display: inline-block;
}
.fa-icon .fa-v, .fa-icon .fa-h {
  position: absolute;
  background: #fff;
  transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1);
}
.fa-icon .fa-v { left: 50%; top: 0;  width: 1px; height: 100%; transform: translateX(-50%); }
.fa-icon .fa-h { left: 0;  top: 50%; width: 100%; height: 1px; transform: translateY(-50%); }
.fa-item.open .fa-icon .fa-v { transform: translateX(-50%) rotate(90deg); }
.fa-item.open .fa-icon .fa-h { transform: translateY(-50%) rotate(180deg); }

.fa-body {
  display: grid;
  grid-template-columns: 40px 1fr 22px;
  column-gap: 24px;
}
.fa-content-wrap {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 0.5s cubic-bezier(0.22, 1, 0.36, 1);
}
.fa-item.open .fa-content-wrap { grid-template-rows: 1fr; }
.fa-content { overflow: hidden; min-height: 0; }
.fa-body p {
  padding: 0 0 26px 0;
  margin: 0;
  font-family: 'Inter Tight', 'Inter', sans-serif;
  font-size: 15px;
  line-height: 1.48;
  letter-spacing: -0.005em;
  color: rgba(255, 255, 255, 0.6);
}

/* ============ RIGHT PANEL ============ */
.fa-panel-right {
  position: relative;
  overflow: hidden;
  background: #0E1214;
}
.fa-panel-right img {
  position: absolute; inset: 0;
  width: 100%; height: 100%;
  object-fit: cover;
  filter: blur(28px) saturate(1.15);
  transform: scale(1.18);
  opacity: 0;
  transition:
    opacity   0.8s cubic-bezier(0.22, 1, 0.36, 1),
    transform 1.2s cubic-bezier(0.22, 1, 0.36, 1),
    filter    0.8s cubic-bezier(0.22, 1, 0.36, 1);
}
.fa-panel-right img.active {
  opacity: 1;
  transform: scale(1.10);
}
.fa-panel-right::after {
  content: '';
  position: absolute; inset: 0;
  background: radial-gradient(80% 60% at 60% 40%,
    rgba(255, 255, 255, 0.22) 0%,
    rgba(255, 255, 255, 0.04) 55%,
    rgba(0,  10,  20, 0.20) 100%);
  mix-blend-mode: overlay;
  pointer-events: none;
}

@media (max-width: 900px) {
  .fa-stage { grid-template-columns: 1fr; grid-template-rows: 1fr 40vh; }
  .fa-panel-left { padding: 32px 24px; }
  .fa-q { font-size: 16px; }
}
@media (prefers-reduced-motion: reduce) {
  .fa-content-wrap, .fa-row, .fa-icon .fa-v, .fa-icon .fa-h {
    transition-duration: 0.15s !important;
  }
}
`;


// --- Demo ---
"use client"

import Component from "@/components/ui/cue-split-panel-image-synced-faq-features"

export default function Demo() {
  return <Component />
}
