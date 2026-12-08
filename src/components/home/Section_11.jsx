'use client';

import { useId, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { IconPlus } from '@tabler/icons-react';
import { cn } from '@/lib/cn';
import { Reveal } from '../ui/Reveal';

const PROXY = 'https://wsrv.nl/?url=';

// Placeholder copy and images from the original template. Replace both before launch.
const DEFAULT_ITEMS = [
  {
    question: 'What are these components?',
    answer:
      'These are carefully crafted Framer components focused on smooth motion, clean structure, and modern interaction patterns. Each component is built to feel intentional, lightweight, and ready to drop into real projects without extra setup.',
    img:
      PROXY +
      encodeURIComponent('i.pinimg.com/1200x/97/86/c7/9786c75cf0594852c0097f263268f1b9.jpg'),
  },
  {
    question: 'Can I customize them?',
    answer:
      'Every prop, color, and timing curve is exposed at the top of each file so you can wire it to your own design tokens without touching internals. Nothing is hardcoded — swap fonts, spacing, and durations and the motion stays balanced.',
    img:
      PROXY +
      encodeURIComponent('i.pinimg.com/1200x/3d/2e/90/3d2e90b8d9f0f2212c4bb0d4cb00d1ab.jpg'),
  },
  {
    question: 'Are they responsive?',
    answer:
      'Every component ships with a mobile breakpoint. Touch handlers, layout, and typography all adapt down to 320 px without losing the feel or the timing that makes the interaction read on desktop.',
    img:
      PROXY +
      encodeURIComponent('i.pinimg.com/1200x/a7/2c/6b/a72c6b401485df6e19218348f3fb2130.jpg'),
  },
  {
    question: 'Can I use them commercially?',
    answer:
      'Yes. Use them in production sites, client work, or personal projects. Attribution is appreciated but not required. Redistributing the collection itself as a template is the only thing off-limits.',
    img:
      PROXY +
      encodeURIComponent('i.pinimg.com/1200x/86/d7/70/86d77085718d949e7052ecc12a0d6114.jpg'),
  },
  {
    question: 'Do they work well together?',
    answer:
      "They're built on the same tokens, spacing scale, and easing curves — designed to compose. A hero, a filter row, and a CTA from this library will feel like they were made together.",
    img:
      PROXY + encodeURIComponent('i.pinimg.com/736x/e8/89/cc/e889ccd45a9edd0642d42b53b6d597d0.jpg'),
  },
];

export function Section_11({ items = DEFAULT_ITEMS, defaultOpen = 0 }) {
  const uid = useId();
  const [open, setOpen] = useState(defaultOpen);
  // The image stays on the last opened question when everything is collapsed.
  const [shown, setShown] = useState(defaultOpen ?? 0);

  const toggle = (index) => {
    if (open === index) {
      setOpen(null);
      return;
    }
    setOpen(index);
    setShown(index);
  };

  return (
    <section id="faq" aria-labelledby="faq-title" className="content-container">
      <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="pt-10">
          <header className="section-head">
            <p className="section-eyebrow">FAQ</p>
            <h2 id="faq-title" className="section-title">
              Questions we hear before every kickoff
            </h2>
            <p className="section-lead text-pretty">
              Straight answers on timelines, deliverability, lead quality and who owns what.
            </p>
            <p className="card-text mt-6">
              Still have a question? Talk to{' '}
              <Link
                href="#contact"
                className="rounded-sm font-medium text-primary underline-offset-4 hover:underline focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
              >
                our team
              </Link>
              .
            </p>
          </header>

          <div className="border-t border-border">
            {items.map(({ question, answer }, i) => {
              const isOpen = open === i;
              const buttonId = `${uid}-q${i}`;
              const panelId = `${uid}-a${i}`;

              return (
                <div key={question} className="border-b border-border last:border-0">
                  <h3>
                    <button
                      type="button"
                      id={buttonId}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggle(i)}
                      className="group flex w-full items-center justify-between gap-6 rounded-md py-5 text-left outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
                    >
                      <span
                        className={cn(
                          'text-lg leading-snug font-medium tracking-tight transition-colors duration-300 motion-reduce:transition-none',
                          isOpen
                            ? 'text-foreground'
                            : 'text-muted-foreground group-hover:text-foreground',
                        )}
                      >
                        {question}
                      </span>
                      <span
                        className={cn(
                          'grid size-8 shrink-0 place-items-center rounded-full border transition-colors duration-300 motion-reduce:transition-none',
                          isOpen
                            ? 'border-primary bg-primary text-primary-foreground'
                            : 'border-border bg-card text-foreground group-hover:border-primary',
                        )}
                      >
                        <IconPlus
                          aria-hidden="true"
                          stroke={1.75}
                          className={cn(
                            'size-4 transition-transform duration-300 motion-reduce:transition-none',
                            isOpen && 'rotate-45',
                          )}
                        />
                      </span>
                    </button>
                  </h3>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    inert={!isOpen}
                    className={cn(
                      'grid transition-[grid-template-rows] duration-500 ease-out motion-reduce:transition-none',
                      isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
                    )}
                  >
                    <div className="overflow-hidden">
                      <p className="card-text pr-14 pb-6 text-pretty">{answer}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Image follows the open question; sticky like the process section */}
        <div className="relative isolate aspect-4/3 overflow-hidden lg:sticky lg:top-[calc(var(--header-h-lg,4.75rem)+1.5rem)] lg:aspect-auto lg:h-[calc(100svh-var(--header-h-lg,4.75rem)-3rem)] lg:self-start">
          <Reveal effect="aperture" className="absolute inset-0">
            {items.map((item, i) => (
              <Image
                key={item.question}
                src={item.img}
                alt=""
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className={cn(
                  'object-cover transition-[opacity,scale] duration-700 ease-out motion-reduce:transition-none',
                  shown === i ? 'scale-100 opacity-100' : 'scale-105 opacity-0',
                )}
              />
            ))}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-linear-to-t from-primary/70 via-primary/15 to-transparent"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
