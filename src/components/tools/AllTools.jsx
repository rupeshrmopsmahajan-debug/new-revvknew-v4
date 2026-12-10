"use client";

import { useMemo, useState } from 'react';
import {
  IconArrowUpRight,
  IconSearch,
  IconX,
  IconAlertCircle,
  IconMoodEmpty,
  IconCalculator,
  IconHeartbeat,
  IconCoin,
  IconRuler2,
  IconCalendarEvent,
  IconCode,
  IconSchool,
  IconTools,
} from '@tabler/icons-react';
import { motion, AnimatePresence } from 'motion/react';
import { TOOLS } from './tools';
import Link from 'next/link';

/* Category slug -> icon. Anything unknown falls back to IconTools. */
const CATEGORY_ICONS = {
  finance: IconCoin,
  health: IconHeartbeat,
  math: IconCalculator,
  conversion: IconRuler2,
  'date-time': IconCalendarEvent,
  developer: IconCode,
  education: IconSchool,
};

const slugOf = (t) => (t.category || 'other').toString().toLowerCase().replace(/\s+/g, '-');
const labelOf = (slug) =>
  slug
    .split('-')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
const iconOf = (slug) => CATEGORY_ICONS[slug] || IconTools;

function ToolCard({ tool, Icon }) {
  return (
    <motion.li layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <Link
        href={`/tools/${tool.slug}`}
        className="group border-border bg-card hover:border-primary/50 focus-visible:ring-ring relative flex h-full flex-col gap-4 rounded-xl border p-5 transition-colors outline-none focus-visible:ring-2"
      >
        <div className="flex items-start justify-between">
          <span className="bg-accent text-accent-foreground group-hover:bg-primary group-hover:text-primary-foreground flex size-11 items-center justify-center rounded-lg transition-colors">
            <Icon size={22} stroke={1.75} aria-hidden="true" />
          </span>
          <IconArrowUpRight
            size={18}
            aria-hidden="true"
            className="text-muted-foreground group-hover:text-primary transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </div>
        <div className="space-y-1.5">
          <h3 className="card-title">{tool.name}</h3>
          <p className="card-text line-clamp-2">{tool.info}</p>
        </div>
      </Link>
    </motion.li>
  );
}

function Skeleton() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className="border-border bg-muted h-40 animate-pulse rounded-xl border" />
      ))}
    </div>
  );
}

function Message({ Icon, title, text }) {
  return (
    <div className="border-border bg-muted flex flex-col items-center rounded-xl border py-20 text-center">
      <Icon size={32} className="text-muted-foreground mb-4" aria-hidden="true" />
      <p className="text-foreground mb-1 text-lg font-medium">{title}</p>
      <p className="text-muted-foreground text-sm">{text}</p>
    </div>
  );
}

export default function AllTools() {
  const tools = TOOLS;
  const isLoading = false;
  const error = null;
  const [query, setQuery] = useState('');
  const [active, setActive] = useState('all');

  const categories = useMemo(() => {
    const map = new Map();
    (tools || []).forEach((t) => map.set(slugOf(t), (map.get(slugOf(t)) || 0) + 1));
    return [...map.entries()].map(([slug, count]) => ({ slug, count }));
  }, [tools]);

  const groups = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = (tools || []).filter(
      (t) =>
        (active === 'all' || slugOf(t) === active) &&
        (!q || `${t.name} ${t.info}`.toLowerCase().includes(q))
    );
    const map = new Map();
    filtered.forEach((t) => map.set(slugOf(t), [...(map.get(slugOf(t)) || []), t]));
    return [...map.entries()];
  }, [tools, query, active]);

  const total = tools?.length || 0;

  return (
    <div className="pb-24">
      {/* Header: the search is the page's main action */}
      <header className="content-container section-padding">
        <div className="section-head !mb-8">
          <h1 className="section-title">Every tool, one place</h1>
          <p className="section-lead">
            {total ? `${total} free tools` : 'Free tools'} for money, health, math and everyday
            conversions. Search or pick a category.
          </p>
        </div>

        <div className="relative max-w-xl">
          <IconSearch
            size={20}
            aria-hidden="true"
            className="text-muted-foreground pointer-events-none absolute top-1/2 left-4 -translate-y-1/2"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search tools, e.g. EMI, BMI, tax"
            aria-label="Search tools"
            className="border-border bg-card focus:ring-ring placeholder:text-muted-foreground w-full rounded-full border py-3.5 pr-12 pl-12 outline-none focus:ring-2"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="text-muted-foreground hover:text-foreground absolute top-1/2 right-4 -translate-y-1/2"
            >
              <IconX size={18} />
            </button>
          )}
        </div>
      </header>

      <div className="content-container grid gap-10 lg:grid-cols-[14rem_1fr]">
        {/* Category rail: sticky on desktop, scrolling chips on mobile */}
        <nav aria-label="Categories" className="lg:sticky lg:top-24 lg:self-start">
          <ul className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-2 lg:mx-0 lg:flex-col lg:gap-1 lg:overflow-visible lg:px-0">
            {[{ slug: 'all', count: total }, ...categories].map(({ slug, count }) => {
              const Icon = slug === 'all' ? IconTools : iconOf(slug);
              const isActive = active === slug;
              return (
                <li key={slug} className="shrink-0">
                  <button
                    onClick={() => setActive(slug)}
                    aria-pressed={isActive}
                    className={`flex w-full items-center gap-3 rounded-full px-4 py-2.5 text-sm font-medium whitespace-nowrap transition-colors lg:rounded-lg ${
                      isActive
                        ? 'bg-primary text-primary-foreground'
                        : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                    }`}
                  >
                    <Icon size={18} aria-hidden="true" />
                    <span className="flex-1 text-left">
                      {slug === 'all' ? 'All tools' : labelOf(slug)}
                    </span>
                    <span className={`text-xs tabular-nums ${isActive ? 'opacity-80' : ''}`}>
                      {count}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        <main className="min-w-0 space-y-14">
          {isLoading && <Skeleton />}
          {error && (
            <Message
              Icon={IconAlertCircle}
              title="Couldn't load tools"
              text="Check your connection and refresh the page."
            />
          )}
          {!isLoading && !error && groups.length === 0 && (
            <Message
              Icon={IconMoodEmpty}
              title="No tools match your search"
              text="Try a shorter keyword or choose another category."
            />
          )}

          {groups.map(([slug, items]) => {
            const Icon = iconOf(slug);
            return (
              <section key={slug} aria-labelledby={`cat-${slug}`}>
                <div className="mb-5 flex items-center gap-3">
                  <h2 id={`cat-${slug}`} className="text-2xl font-medium tracking-tight">
                    {labelOf(slug)}
                  </h2>
                  <span className="tag">{items.length} tools</span>
                </div>
                <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                  <AnimatePresence mode="popLayout">
                    {items.map((t) => (
                      <ToolCard key={t.id} tool={t} Icon={Icon} />
                    ))}
                  </AnimatePresence>
                </ul>
              </section>
            );
          })}
        </main>
      </div>
    </div>
  );
}
