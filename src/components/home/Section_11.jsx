'use client';

import { useId, useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { IconPlus } from '@tabler/icons-react';
import { cn } from '@/lib/cn';
import { Reveal } from '../ui/Reveal';

const PROXY = 'https://wsrv.nl/?url=';

const DEFAULT_IMAGES = [
  PROXY + encodeURIComponent('i.pinimg.com/1200x/97/86/c7/9786c75cf0594852c0097f263268f1b9.jpg'),
  PROXY + encodeURIComponent('i.pinimg.com/1200x/3d/2e/90/3d2e90b8d9f0f2212c4bb0d4cb00d1ab.jpg'),
  PROXY + encodeURIComponent('i.pinimg.com/1200x/a7/2c/6b/a72c6b401485df6e19218348f3fb2130.jpg'),
  PROXY + encodeURIComponent('i.pinimg.com/1200x/86/d7/70/86d77085718d949e7052ecc12a0d6114.jpg'),
  PROXY + encodeURIComponent('i.pinimg.com/736x/e8/89/cc/e889ccd45a9edd0642d42b53b6d597d0.jpg'),
];

const DEFAULT_ITEMS = [
  {
    question: 'What does Revknew Media do?',
    answer:
      'Revknew Media works across B2B marketing, demand generation, account intelligence and media. We bring together audience insights, content strategy and campaign execution to help brands reach relevant business audiences and build stronger market visibility.',
    img: DEFAULT_IMAGES[0],
  },
  {
    question: 'Which industries do you work with?',
    answer:
      'Our focus includes technology, SaaS, FinTech, data centers, healthcare and other B2B sectors. We shape our approach around each market, its audience, buying journey and communication needs.',
    img: DEFAULT_IMAGES[1],
  },
  {
    question: 'What is demand generation?',
    answer:
      'Demand generation is the process of building awareness, interest and engagement among potential buyers. It combines content, campaigns, audience research and ongoing communication to support a stronger and more informed buying journey.',
    img: DEFAULT_IMAGES[2],
  },
  {
    question: 'How do you approach account intelligence?',
    answer:
      'Account intelligence brings together company information, audience profiles and relevant engagement signals. It helps marketing and sales teams understand target accounts, recognize potential interest and prioritize more relevant conversations.',
    img: DEFAULT_IMAGES[3],
  },
  {
    question: 'How do you measure campaign performance?',
    answer:
      'Campaign performance can be understood through audience reach, engagement, lead quality, conversions and pipeline contribution. We focus on the indicators that align with campaign objectives and provide useful direction for future optimization.',
    img: DEFAULT_IMAGES[4],
  },
];

function renderStillHaveQuestion(rawText, linkHref) {
  if (!rawText) return null;
  const match = rawText.match(/^(.*?)<link>(.*?)<\/link>(.*)$/);
  if (!match) return rawText;

  const [, before, linkText, after] = match;
  return (
    <>
      {before}
      <Link
        href={linkHref}
        className="rounded-sm font-medium text-primary underline-offset-4 hover:underline focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
      >
        {linkText}
      </Link>
      {after}
    </>
  );
}

export function Section_11({ items: itemsProp, defaultOpen = 0, namespace = 'Section_11' }) {
  const t = useTranslations(namespace);
  const uid = useId();
  const [open, setOpen] = useState(defaultOpen);
  const [shown, setShown] = useState(defaultOpen ?? 0);

  const content = useMemo(() => {
    const rawItems = itemsProp ?? (t.has('items') ? t.raw('items') : DEFAULT_ITEMS);
    const parsedItems = Array.isArray(rawItems)
      ? rawItems.map((item, index) => ({
          question: item.question,
          answer: item.answer,
          img: item.img || DEFAULT_IMAGES[index % DEFAULT_IMAGES.length],
        }))
      : DEFAULT_ITEMS;

    return {
      eyebrow: t.has('eyebrow') ? t('eyebrow') : 'FAQ',
      title: t.has('title') ? t('title') : 'Questions about how we work',
      lead: t.has('lead')
        ? t('lead')
        : 'A few answers about our approach to B2B marketing, data intelligence and campaign strategy.',
      stillHaveQuestion: t.has('stillHaveQuestion')
        ? t('stillHaveQuestion')
        : 'Still have a question? Talk to <link>our team</link>.',
      contactHref: t.has('contactHref') ? t('contactHref') : '#contact',
      items: parsedItems,
    };
  }, [itemsProp, t]);

  const toggle = (index) => {
    if (open === index) {
      setOpen(null);
      return;
    }
    setOpen(index);
    setShown(index);
  };

  const activeIndex = shown !== null && shown >= 0 && shown < content.items.length ? shown : 0;

  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="content-container section-padding bg-background text-foreground"
    >
      <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="min-w-0 pt-4 sm:pt-6 lg:pt-10">
          <header className="section-head">
            {content.eyebrow && <p className="section-eyebrow">{content.eyebrow}</p>}
            <h2 id="faq-title" className="section-title mt-2">
              {content.title}
            </h2>
            {content.lead && <p className="section-lead mt-3 text-pretty">{content.lead}</p>}
            {content.stillHaveQuestion && (
              <p className="card-text mt-6">
                {renderStillHaveQuestion(content.stillHaveQuestion, content.contactHref)}
              </p>
            )}
          </header>

          <div className="border-t border-border">
            {content.items.map(({ question, answer }, i) => {
              const isOpen = open === i;
              const buttonId = `${uid}-q${i}`;
              const panelId = `${uid}-a${i}`;

              return (
                <div key={`${question}-${i}`} className="border-b border-border last:border-0">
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

        <div className="relative isolate aspect-4/3 overflow-hidden rounded-xl border border-border bg-card lg:sticky lg:top-[calc(var(--header-h-lg,4.75rem)+1.5rem)] lg:aspect-auto lg:h-[calc(100svh-var(--header-h-lg,4.75rem)-3rem)] lg:self-start">
          <Reveal effect="aperture" className="relative h-full w-full">
            {content.items.map((item, i) => (
              <Image
                key={`${item.question}-${i}`}
                src={item.img}
                alt=""
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className={cn(
                  'object-cover transition-[opacity,scale] duration-700 ease-out motion-reduce:transition-none',
                  activeIndex === i ? 'scale-100 opacity-100' : 'scale-105 opacity-0',
                )}
              />
            ))}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-linear-to-t from-primary/70 via-primary/15 to-transparent"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
