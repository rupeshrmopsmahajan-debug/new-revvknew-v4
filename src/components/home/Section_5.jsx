'use client';
import { useMemo, useRef } from 'react';
import { useTranslations } from 'next-intl';
import { motion, MotionConfig, useInView } from 'motion/react';
import { IconCheck, IconExternalLink } from '@tabler/icons-react';
import { cn } from '@/lib/cn';
import { Button } from '../ui/Button';

const EASE = [0.42, 0, 0, 1];
const REVEAL_EASE = [0.22, 1, 0.36, 1];

const ROW_CONFIGS = [
  {
    key: 'demandGen',
    tone: 'primary',
    href: '#bant-lead-gen',
    visual: 'checklist',
    rowKeys: ['audienceMatch', 'bantCriteria', 'leadValidation', 'crmHandoff'],
    statValue: 98,
  },
  {
    key: 'growthLeaders',
    tone: 'surface',
    reverse: true,
    href: '#our-philosophy',
    visual: 'timeline',
    stageConfigs: [
      { key: 'discovery', weeks: 2 },
      { key: 'launch', weeks: 3 },
    ],
    total: 5,
  },
];

const copyContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const copyItem = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.85, ease: REVEAL_EASE } },
};

function Reel({ digit, lh, delay }) {
  return (
    <span className="inline-block overflow-hidden align-top" style={{ height: lh }}>
      <motion.span
        className="flex flex-col"
        initial={{ y: 0 }}
        animate={{ y: -digit * lh }}
        transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1], delay }}
      >
        {Array.from({ length: 10 }, (_, d) => (
          <span key={d} className="block" style={{ height: lh, lineHeight: `${lh}px` }}>
            {d}
          </span>
        ))}
      </motion.span>
    </span>
  );
}

function Odometer({ value, size, run, suffix = '' }) {
  const lh = Math.round(size * 1.05);

  return (
    <span
      className="inline-flex font-medium tabular-nums"
      style={{ fontSize: size, height: lh, lineHeight: `${lh}px` }}
      role="img"
      aria-label={`${value}${suffix}`}
    >
      <span aria-hidden="true" className="inline-flex select-none">
        {String(value)
          .split('')
          .map((c, i) => (
            <Reel key={i} digit={run ? Number(c) : 0} lh={lh} delay={0.3 + i * 0.08} />
          ))}
        {suffix}
      </span>
    </span>
  );
}

function ChecklistVisual({ title, rows, stat, inView }) {
  const show = inView ? { opacity: 1, y: 0 } : undefined;

  return (
    <div className="relative mt-14 w-[min(380px,78vw)]">
      <motion.div
        className="absolute -top-20 -right-1 z-10 rounded-lg border border-border bg-background px-5 py-4 text-foreground shadow-xl md:-right-16"
        initial={{ opacity: 0, y: 24 }}
        animate={show}
        transition={{ duration: 0.9, ease: EASE, delay: 0.2 }}
      >
        <div className="text-primary">
          <Odometer value={stat.value} size={44} run={inView} suffix={stat.suffix} />
        </div>
        <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
      </motion.div>

      <motion.div
        className="rounded-xl border border-primary-foreground/20 bg-primary-foreground/10 p-2 backdrop-blur-sm"
        initial={{ opacity: 0, y: 60 }}
        animate={show}
        transition={{ duration: 0.95, ease: EASE }}
      >
        <div className="rounded-lg bg-card p-4 text-card-foreground shadow-md">
          <p className="pb-3 text-base font-medium tracking-tight">{title}</p>
          <ul>
            {rows.map((r, i) => (
              <motion.li
                key={r.label}
                className="-mx-2 flex items-center justify-between gap-4 rounded-md border-t border-border px-2 py-2.5 text-sm transition-colors duration-200 hover:bg-primary/10 motion-reduce:transition-none"
                initial={{ opacity: 0, y: 14 }}
                animate={show}
                transition={{ duration: 0.7, ease: EASE, delay: 0.35 + i * 0.09 }}
              >
                <span className="flex items-center gap-2 text-muted-foreground">
                  <motion.span
                    className="grid size-4 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground"
                    initial={{ scale: 0 }}
                    animate={inView ? { scale: 1 } : undefined}
                    transition={{
                      type: 'spring',
                      bounce: 0.5,
                      duration: 0.5,
                      delay: 0.8 + i * 0.2,
                    }}
                  >
                    <IconCheck className="size-2.5" stroke={3} aria-hidden="true" />
                  </motion.span>
                  {r.label}
                </span>
                <span className="text-right font-medium">{r.value}</span>
              </motion.li>
            ))}
          </ul>
        </div>
      </motion.div>
    </div>
  );
}

function TimelineVisual({ title, weeksLabel, stages, total, thenLabel, note, inView }) {
  // Each bar starts where the previous one ends.
  const bars = useMemo(
    () =>
      stages.reduce((acc, s) => {
        const prev = acc[acc.length - 1];
        return [...acc, { ...s, start: prev ? prev.start + prev.weeks : 0 }];
      }, []),
    [stages],
  );

  return (
    <motion.div
      className="w-[min(440px,80vw)] rounded-xl border border-border bg-background p-5 text-foreground shadow-md"
      initial={{ opacity: 0, y: 60 }}
      animate={inView ? { opacity: 1, y: 0 } : undefined}
      transition={{ duration: 0.95, ease: EASE }}
    >
      <div className="flex items-baseline justify-between text-sm">
        <span className="font-medium">{title}</span>
        <span className="text-muted-foreground">{weeksLabel}</span>
      </div>

      <div className="mt-4 flex h-10 overflow-hidden rounded-lg bg-muted">
        {bars.map((s, i) => (
          <motion.div
            key={s.label}
            className={cn(
              'flex h-full items-center px-3 text-xs font-medium',
              i === 0 ? 'bg-primary text-primary-foreground' : 'bg-foreground text-background',
            )}
            style={{ width: `${(s.weeks / total) * 100}%`, transformOrigin: 'left' }}
            initial={{ scaleX: 0 }}
            animate={inView ? { scaleX: 1 } : undefined}
            transition={{
              duration: 0.9,
              ease: EASE,
              delay: 0.4 + (s.start / total) * 1.2,
            }}
          >
            <span className="truncate">{s.label}</span>
          </motion.div>
        ))}
      </div>

      <div
        className="mt-2 flex justify-between text-xs text-muted-foreground tabular-nums"
        aria-hidden="true"
      >
        {Array.from({ length: total + 1 }, (_, i) => (
          <span key={i}>{i}</span>
        ))}
      </div>

      <motion.p
        className="mt-4 flex items-center gap-2 text-sm text-muted-foreground"
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : undefined}
        transition={{ delay: 1.6, duration: 0.6 }}
      >
        <span className="rounded-sm bg-foreground px-1.5 py-0.5 text-xs font-medium text-background">
          {thenLabel}
        </span>
        {note}
      </motion.p>
    </motion.div>
  );
}

const VISUALS = { checklist: ChecklistVisual, timeline: TimelineVisual };

function EdgeLines({ side, direction }) {
  return (
    <div
      aria-hidden="true"
      className={cn('pointer-events-none absolute inset-y-0 w-1/4 opacity-30', side)}
      style={{
        backgroundImage:
          'repeating-linear-gradient(90deg, currentColor 0 1px, transparent 1px 9px)',
        maskImage: `linear-gradient(${direction}, #000, transparent)`,
        WebkitMaskImage: `linear-gradient(${direction}, #000, transparent)`,
      }}
    />
  );
}

function FeatureRow({ eyebrow, title, body, cta, visual, data, reverse, tone }) {
  const rowRef = useRef(null);
  const inView = useInView(rowRef, { once: true, margin: '0px 0px -25% 0px' });
  const Visual = VISUALS[visual];
  const isPrimary = tone === 'primary';

  return (
    <div ref={rowRef} className="grid w-full items-center gap-10 md:grid-cols-[5fr_7fr] md:gap-16">
      <motion.div
        className={cn('max-w-md', reverse && 'md:order-2')}
        variants={copyContainer}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
      >
        <motion.p variants={copyItem} className="section-eyebrow">
          {eyebrow}
        </motion.p>
        <motion.h2
          variants={copyItem}
          className="section-title text-[clamp(1.75rem,3.5vw,2.75rem)]"
        >
          {title}
        </motion.h2>
        <motion.p variants={copyItem} className="section-lead text-pretty">
          {body}
        </motion.p>
        {cta && (
          <motion.div variants={copyItem} className="mt-7">
            <Button
              size="xl"
              pill
              variant="outline"
              as="a"
              href={cta.href}
              target="_blank"
              rel="noreferrer"

              rightIcon={<IconExternalLink stroke={2} />}
              iconMotion="external"
              className="mt-2 justify-self-start"
            >
              {cta.label}
            </Button>
          </motion.div>
        )}
      </motion.div>

      <div
        className={cn(
          'relative isolate flex w-full items-center justify-center overflow-hidden rounded-xl px-5 py-16 shadow-sm md:aspect-7/5 md:px-8 md:py-0',
          isPrimary
            ? 'bg-linear-to-br from-primary to-[color-mix(in_oklab,var(--primary),black_35%)] text-primary-foreground'
            : 'border border-border bg-muted text-foreground',
          reverse && 'md:order-1',
        )}
      >
        <EdgeLines side="left-0" direction="90deg" />
        <EdgeLines side="right-0" direction="270deg" />
        <div className="relative">
          <Visual {...data} inView={inView} />
        </div>
      </div>
    </div>
  );
}

export function Section_5() {
  const t = useTranslations('Section_5');

  const rows = useMemo(
    () => [
      {
        tone: ROW_CONFIGS[0].tone,
        eyebrow: t(`rows.${ROW_CONFIGS[0].key}.eyebrow`),
        title: t(`rows.${ROW_CONFIGS[0].key}.title`),
        body: t(`rows.${ROW_CONFIGS[0].key}.body`),
        cta: {
          label: t(`rows.${ROW_CONFIGS[0].key}.ctaLabel`),
          href: ROW_CONFIGS[0].href,
        },
        visual: ROW_CONFIGS[0].visual,
        data: {
          title: t(`rows.${ROW_CONFIGS[0].key}.visual.title`),
          rows: ROW_CONFIGS[0].rowKeys.map((rowKey) => ({
            label: t(`rows.${ROW_CONFIGS[0].key}.visual.rows.${rowKey}.label`),
            value: t(`rows.${ROW_CONFIGS[0].key}.visual.rows.${rowKey}.value`),
          })),
          stat: {
            value: ROW_CONFIGS[0].statValue,
            suffix: t(`rows.${ROW_CONFIGS[0].key}.visual.stat.suffix`),
            label: t(`rows.${ROW_CONFIGS[0].key}.visual.stat.label`),
          },
        },
      },
      {
        tone: ROW_CONFIGS[1].tone,
        reverse: ROW_CONFIGS[1].reverse,
        eyebrow: t(`rows.${ROW_CONFIGS[1].key}.eyebrow`),
        title: t(`rows.${ROW_CONFIGS[1].key}.title`),
        body: t(`rows.${ROW_CONFIGS[1].key}.body`),
        cta: {
          label: t(`rows.${ROW_CONFIGS[1].key}.ctaLabel`),
          href: ROW_CONFIGS[1].href,
        },
        visual: ROW_CONFIGS[1].visual,
        data: {
          title: t(`rows.${ROW_CONFIGS[1].key}.visual.title`),
          weeksLabel: t(`rows.${ROW_CONFIGS[1].key}.visual.weeksUnit`, {
            count: ROW_CONFIGS[1].total,
          }),
          stages: ROW_CONFIGS[1].stageConfigs.map((stage) => ({
            label: t(`rows.${ROW_CONFIGS[1].key}.visual.stages.${stage.key}.label`),
            weeks: stage.weeks,
          })),
          total: ROW_CONFIGS[1].total,
          thenLabel: t(`rows.${ROW_CONFIGS[1].key}.visual.thenBadge`),
          note: t(`rows.${ROW_CONFIGS[1].key}.visual.note`),
        },
      },
    ],
    [t],
  );

  return (
    <MotionConfig reducedMotion="user">
      <section id="methodology" className="section-padding w-full bg-background text-foreground">
        <div className="content-container flex flex-col gap-24">
          {rows.map((row) => (
            <FeatureRow key={row.title} {...row} />
          ))}
        </div>
      </section>
    </MotionConfig>
  );
}
