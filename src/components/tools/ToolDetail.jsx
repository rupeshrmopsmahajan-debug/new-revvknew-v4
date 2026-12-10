"use client";

import { useState, useCallback } from 'react';
import { useParams } from 'next/navigation';
import {
  IconArrowLeft,
  IconChevronDown,
  IconRotate,
  IconAlertCircle,
  IconArrowUpRight,
  IconCalculator,
  IconSparkles,
} from '@tabler/icons-react';
import { motion, AnimatePresence } from 'motion/react';
import { getTool, getToolsByCategory } from './tools';
import Link from 'next/link';

const labelOf = (slug = '') =>
  slug
    .toString()
    .split('-')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');

export default function ToolDetail() {
  const { slug } = useParams();
  const tool = getTool(slug);
  const isLoading = false;
  const error = null;

  const [values, setValues] = useState({});
  const [results, setResults] = useState({});

  const setValue = useCallback((id, value) => setValues((p) => ({ ...p, [id]: value })), []);

  const evaluateFormula = useCallback((formula, vars) => {
    try {
      const keys = Object.keys(vars);
      const args = keys.map((k) => Number(vars[k]) || 0);
      return new Function(...keys, `return ${formula}`)(...args);
    } catch {
      return 0;
    }
  }, []);

  const calculate = (e) => {
    e?.preventDefault();
    if (!tool?.logic) return;
    const computed = {};
    tool.logic.forEach((rule) => {
      if (rule.formula) {
        computed[rule.id] = evaluateFormula(rule.formula, { ...values, ...computed });
      } else if (rule.type === 'lookup') {
        computed[rule.id] = rule.values[values[rule.field]] || 0;
      } else if (rule.type === 'tier') {
        const tier = rule.ranges.find((r) => computed[rule.compare] <= r.max);
        computed[rule.id] = tier?.label || '';
      }
    });
    setResults(computed);
  };

  const reset = () => {
    setValues({});
    setResults({});
  };

  if (isLoading) return <LoadingSkeleton />;
  if (error || !tool) return <ErrorState />;

  const items = tool.result?.items || [];
  const [headline, ...rest] = items;
  const hasResults = Object.keys(results).length > 0;
  const fmt = (v) => (typeof v === 'number' ? v.toLocaleString(undefined, { maximumFractionDigits: 2 }) : v);

  return (
    <div className="content-container pt-8 pb-24">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="text-muted-foreground mb-8 flex flex-wrap items-center gap-2 text-sm">
        <Link href="/tools" className="hover:text-foreground inline-flex items-center gap-1.5 transition-colors">
          <IconArrowLeft size={16} aria-hidden="true" /> All tools
        </Link>
        {tool.category && (
          <>
            <span aria-hidden="true">/</span>
            <span>{labelOf(tool.category)}</span>
          </>
        )}
      </nav>

      {/* Title */}
      <header className="mb-10 flex max-w-3xl items-start gap-5">
        <span className="bg-accent text-accent-foreground flex size-14 shrink-0 items-center justify-center rounded-xl">
          <IconCalculator size={28} stroke={1.75} aria-hidden="true" />
        </span>
        <div className="space-y-3">
          <h1 className="section-title">{tool.name}</h1>
          <p className="section-lead">{tool.info}</p>
        </div>
      </header>

      <div className="grid items-start gap-6 lg:grid-cols-12">
        {/* Inputs */}
        <form
          onSubmit={calculate}
          className="border-border bg-card space-y-6 rounded-xl border p-6 shadow-sm sm:p-8 lg:col-span-7"
        >
          {tool.fields?.map((field) => {
            const id = `field-${field.id}`;
            return (
              <div key={field.id}>
                <label htmlFor={id} className="text-foreground mb-2 block text-sm font-medium">
                  {field.label}
                </label>
                {field.type === 'input' ? (
                  <input
                    id={id}
                    type="number"
                    inputMode="decimal"
                    value={values[field.id] || ''}
                    onChange={(e) => setValue(field.id, e.target.value)}
                    placeholder="0.00"
                    className="border-border bg-background focus:ring-ring w-full rounded-lg border p-3.5 outline-none focus:ring-2"
                  />
                ) : (
                  <div className="relative">
                    <select
                      id={id}
                      value={values[field.id] || ''}
                      onChange={(e) => setValue(field.id, e.target.value)}
                      className="border-border bg-background focus:ring-ring w-full appearance-none rounded-lg border p-3.5 pr-10 outline-none focus:ring-2"
                    >
                      <option value="">Select an option</option>
                      {field.values?.map((v) => (
                        <option key={v} value={v}>
                          {v}
                        </option>
                      ))}
                    </select>
                    <IconChevronDown
                      size={18}
                      aria-hidden="true"
                      className="text-muted-foreground pointer-events-none absolute top-1/2 right-4 -translate-y-1/2"
                    />
                  </div>
                )}
              </div>
            );
          })}

          <div className="flex gap-3 pt-2">
            <button
              type="submit"
              className="bg-primary text-primary-foreground focus-visible:ring-ring flex-1 rounded-full px-6 py-3.5 text-base font-medium transition-opacity outline-none hover:opacity-90 focus-visible:ring-2"
            >
              Calculate
            </button>
            <button
              type="button"
              onClick={reset}
              className="border-border text-muted-foreground hover:text-foreground hover:bg-muted inline-flex items-center gap-2 rounded-full border px-5 py-3.5 text-sm font-medium transition-colors"
            >
              <IconRotate size={16} aria-hidden="true" /> Reset
            </button>
          </div>
        </form>

        {/* Results: the one place with bold colour */}
        <aside className="lg:sticky lg:top-24 lg:col-span-5" aria-live="polite">
          <AnimatePresence mode="wait">
            {!hasResults ? (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="border-border bg-muted flex flex-col items-center rounded-xl border border-dashed px-6 py-16 text-center"
              >
                <IconSparkles size={28} className="text-muted-foreground mb-3" aria-hidden="true" />
                <p className="text-foreground font-medium">{tool.result?.title || 'Your results'}</p>
                <p className="text-muted-foreground mt-1 text-sm">Fill in the form and select Calculate.</p>
              </motion.div>
            ) : (
              <motion.div
                key="results"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3, ease: [0.21, 0.47, 0.32, 0.98] }}
                className="space-y-3"
              >
                {headline && (
                  <div className="bg-primary text-primary-foreground rounded-xl p-6 sm:p-8">
                    <p className="text-sm opacity-80">{headline.label}</p>
                    <p className="mt-2 text-4xl font-semibold tracking-tight tabular-nums sm:text-5xl">
                      {fmt(results[headline.value])}
                    </p>
                  </div>
                )}
                {rest.length > 0 && (
                  <dl className="border-border bg-card divide-border divide-y rounded-xl border">
                    {rest.map((item) => (
                      <div key={item.value} className="flex items-center justify-between gap-4 px-5 py-4">
                        <dt className="text-muted-foreground text-sm">{item.label}</dt>
                        <dd className="text-foreground text-lg font-semibold tabular-nums">
                          {fmt(results[item.value])}
                        </dd>
                      </div>
                    ))}
                  </dl>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </aside>
      </div>

      <RelatedTools category={tool.category} currentSlug={tool.slug} />
    </div>
  );
}

function RelatedTools({ category, currentSlug }) {
  const related = getToolsByCategory(category).filter((t) => t.slug !== currentSlug).slice(0, 3);
  if (!related.length) return null;

  return (
    <section className="mt-20" aria-labelledby="related-title">
      <h2 id="related-title" className="mb-5 text-2xl font-medium tracking-tight">
        More {category ? labelOf(category) : ''} tools
      </h2>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {related.map((t) => (
          <li key={t.id}>
            <Link
              href={`/tools/${t.slug}`}
              className="group border-border bg-card hover:border-primary/50 flex h-full flex-col gap-2 rounded-xl border p-5 transition-colors"
            >
              <div className="flex items-center justify-between">
                <h3 className="card-title">{t.name}</h3>
                <IconArrowUpRight
                  size={18}
                  aria-hidden="true"
                  className="text-muted-foreground group-hover:text-primary transition-colors"
                />
              </div>
              <p className="card-text line-clamp-2">{t.info}</p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

function LoadingSkeleton() {
  return (
    <div className="content-container animate-pulse py-16">
      <div className="bg-muted mb-4 h-5 w-24 rounded" />
      <div className="bg-muted mb-10 h-12 w-1/2 rounded-lg" />
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="bg-muted h-96 rounded-xl lg:col-span-7" />
        <div className="bg-muted h-64 rounded-xl lg:col-span-5" />
      </div>
    </div>
  );
}

function ErrorState() {
  return (
    <div className="content-container py-32 text-center">
      <IconAlertCircle size={44} className="text-muted-foreground mx-auto mb-4" aria-hidden="true" />
      <h2 className="mb-2 text-2xl font-medium">We couldn't find this tool</h2>
      <p className="text-muted-foreground mb-6">It may have moved or been removed.</p>
      <Link
        href="/tools"
        className="bg-primary text-primary-foreground inline-block rounded-full px-6 py-3 font-medium"
      >
        Browse all tools
      </Link>
    </div>
  );
}
