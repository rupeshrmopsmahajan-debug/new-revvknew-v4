'use client';

import { motion } from 'motion/react';
import {
  IconArrowRight,
  IconCalendarEvent,
  IconChevronRight,
  IconCompass,
  IconHeadset,
  IconSparkles,
  IconUsers,
  IconX,
} from '@tabler/icons-react';
import { IconButton } from './IconButton';

const ICONS = {
  calendar: IconCalendarEvent,
  expert: IconUsers,
  explore: IconCompass,
  support: IconHeadset,
};

const rise = (index) => ({
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  transition: { delay: 0.05 + index * 0.05, duration: 0.3, ease: [0.22, 1, 0.36, 1] },
});

export function HomeView({ title, home, ready, onAsk, onTopic, onClose }) {
  return (
    <div className="h-full min-h-0 overflow-y-auto overscroll-contain bg-[#f7f7f9] text-[#14141a]">
      <div className="relative overflow-hidden bg-gradient-to-br from-[#c92d6a] to-[#8f1d4c] px-6 pt-5 pb-16 text-white">
        <div className="pointer-events-none absolute -top-10 -right-8 h-40 w-40 rounded-full bg-white/15 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-12 -left-10 h-40 w-40 rounded-full bg-fuchsia-300/25 blur-2xl" />

        <div className="relative flex items-center justify-between gap-3">
          <span className="inline-flex min-w-0 items-center gap-2 rounded-full bg-white/15 py-1 pr-3 pl-1 text-xs font-medium backdrop-blur">
            <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-white text-[#c92d6a]">
              <IconSparkles size={13} />
            </span>
            <span className="truncate">{title}</span>
          </span>
          <IconButton label="Close chat" variant="onDark" onClick={onClose}>
            <IconX size={18} />
          </IconButton>
        </div>

        <motion.h2
          {...rise(0)}
          className="relative mt-9 max-w-[18rem] text-[30px] leading-[1.1] font-semibold tracking-tight"
        >
          <span className="block text-white/75">{home.greeting}</span>
          <span className="mt-1 block">{home.title}</span>
        </motion.h2>
        <p className="relative mt-3 max-w-[17rem] text-sm leading-relaxed text-white/80">
          Tell us what you are working on. We’ll point you in the right direction.
        </p>
      </div>

      <div className="relative -mt-9 space-y-3 px-4 pb-4">
        <motion.button
          type="button"
          onClick={onAsk}
          {...rise(1)}
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.985 }}
          className="group flex w-full items-center gap-3 rounded-2xl border border-[#e7e7ee] bg-white p-4 text-left shadow-[0_8px_24px_-12px_rgba(20,20,26,0.25)] transition-shadow outline-none hover:shadow-[0_12px_28px_-12px_rgba(201,45,106,0.35)] focus-visible:ring-2 focus-visible:ring-[#c92d6a]/40"
        >
          <span className="min-w-0 flex-1">
            <span className="block text-[15px] font-semibold tracking-tight">
              {home.cta?.title ?? 'Ask a question'}
            </span>
            <span className="mt-0.5 flex items-center gap-1.5 text-xs text-[#62626e]">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              {home.cta?.hint}
            </span>
          </span>
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#c92d6a] text-white transition-transform group-hover:translate-x-0.5">
            <IconArrowRight size={18} />
          </span>
        </motion.button>

        <motion.div
          {...rise(2)}
          className="rounded-2xl border border-[#e7e7ee] bg-white p-1.5 shadow-sm"
        >
          <p className="px-3 pt-2 pb-1 text-[11px] font-semibold tracking-wider text-[#62626e] uppercase">
            {home.topicsTitle ?? 'Popular topics'}
          </p>

          {!ready || !home.topics?.length
            ? [0, 1, 2].map((index) => (
                <div key={index} className="flex items-center gap-3 px-3 py-2.5">
                  <span className="h-8 w-8 animate-pulse rounded-xl bg-[#f0f0f4]" />
                  <span className="h-3.5 w-32 animate-pulse rounded-full bg-[#f0f0f4]" />
                </div>
              ))
            : home.topics.map((topic, index) => {
                const Icon = ICONS[topic.icon] ?? IconSparkles;
                return (
                  <motion.button
                    key={topic.label}
                    type="button"
                    onClick={() => onTopic(topic.answer)}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 + index * 0.045, duration: 0.22 }}
                    whileTap={{ scale: 0.985 }}
                    className="group flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors outline-none hover:bg-[#f7f7f9] focus-visible:ring-2 focus-visible:ring-[#c92d6a]/40"
                  >
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-[#fbe4ee] text-[#c92d6a] transition-transform group-hover:scale-105">
                      <Icon size={17} />
                    </span>
                    <span className="flex-1 text-sm font-medium">{topic.label}</span>
                    <IconChevronRight
                      size={16}
                      className="text-[#92929d] transition-transform group-hover:translate-x-0.5"
                    />
                  </motion.button>
                );
              })}
        </motion.div>
      </div>
    </div>
  );
}
