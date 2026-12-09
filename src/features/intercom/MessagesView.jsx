'use client';

import { motion } from 'motion/react';
import { IconChevronRight, IconMessageCircle2, IconSparkles } from '@tabler/icons-react';

const rise = (index) => ({
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  transition: { delay: 0.04 + index * 0.05, duration: 0.26, ease: [0.22, 1, 0.36, 1] },
});

export function MessagesView({ title, messages, hasStarted, onOpen, onNew }) {
  const last = messages[messages.length - 1];
  const preview =
    last?.role === 'user' ? `You: ${last.text}` : (last?.text ?? 'Start a conversation');

  return (
    <div className="flex h-full min-h-0 flex-col bg-white text-[#14141a]">
      <h2 className="px-5 pt-5 pb-3 text-xl font-semibold tracking-tight">Messages</h2>

      {hasStarted ? (
        <div className="px-3">
          <motion.button
            type="button"
            onClick={onOpen}
            {...rise(0)}
            whileTap={{ scale: 0.985 }}
            className="group flex w-full items-center gap-3 rounded-2xl border border-[#e7e7ee] p-3 text-left transition-colors outline-none hover:bg-[#f7f7f9] focus-visible:ring-2 focus-visible:ring-[#c92d6a]/40"
          >
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#c92d6a] text-white">
              <IconSparkles size={18} />
            </span>
            <span className="min-w-0 flex-1">
              <span className="flex items-center justify-between gap-2">
                <span className="text-sm font-semibold">{title}</span>
                <span className="text-[11px] text-[#92929d]">Recent</span>
              </span>
              <span className="mt-0.5 block truncate text-xs text-[#62626e]">{preview}</span>
            </span>
            <IconChevronRight
              size={16}
              className="text-[#92929d] transition-transform group-hover:translate-x-0.5"
            />
          </motion.button>
          <motion.button
            type="button"
            onClick={onNew}
            {...rise(1)}
            className="mt-3 w-full rounded-full border border-dashed border-[#d8d8e0] py-2 text-xs font-medium text-[#62626e] transition-colors hover:border-[#c92d6a]/50 hover:text-[#c92d6a]"
          >
            Start a new conversation
          </motion.button>
        </div>
      ) : (
        <motion.div
          {...rise(0)}
          className="flex flex-1 flex-col items-center justify-center gap-3 px-8 pb-10 text-center"
        >
          <span className="grid h-14 w-14 place-items-center rounded-full bg-[#fbe4ee] text-[#c92d6a]">
            <IconMessageCircle2 size={26} />
          </span>
          <div>
            <p className="text-sm font-semibold">No messages yet</p>
            <p className="mt-1 text-xs text-[#62626e]">
              Start a conversation and it will show up here.
            </p>
          </div>
          <motion.button
            type="button"
            onClick={onNew}
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.96 }}
            className="rounded-full bg-[#c92d6a] px-4 py-2 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-[#ad2459]"
          >
            Ask a question
          </motion.button>
        </motion.div>
      )}
    </div>
  );
}
