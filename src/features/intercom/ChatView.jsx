'use client';

import {
  IconArrowsMaximize,
  IconArrowsMinimize,
  IconChevronLeft,
  IconRefresh,
  IconSparkles,
  IconX,
} from '@tabler/icons-react';
import { cn } from '../../lib/cn';
import { IconButton } from './IconButton';
import { ChatMessages, ChatSkeleton } from './ChatMessages';
import { ChatComposer } from './ChatComposer';

export function ChatView({ chat, title, expanded, onBack, onToggleExpand, onClose, calendlyUrl }) {
  const { node, typing, ready } = chat;
  const canCompose = Boolean(node && !node.isFinal && (node.input || node.answers));
  const disabled = !ready || typing || !node;
  const placeholder = !ready
    ? 'Loading…'
    : typing
      ? 'Assistant is typing…'
      : node?.input
        ? (node.inputPlaceholder ?? 'Type your message…')
        : node?.answers
          ? 'Choose an option or type…'
          : 'Chat ended';

  return (
    <div className="flex h-full min-h-0 flex-col bg-white text-[#14141a]">
      <header className="flex shrink-0 items-center gap-1 border-b border-[#e7e7ee] px-2 py-2.5">
        <IconButton label="Back" onClick={onBack}>
          <IconChevronLeft size={20} />
        </IconButton>
        <span className="ml-0.5 grid h-8 w-8 place-items-center rounded-full bg-[#c92d6a] text-white">
          <IconSparkles size={16} />
        </span>
        <div className="ml-1.5 min-w-0 leading-tight">
          <p className="truncate text-sm font-semibold tracking-tight">{title}</p>
          <p className="flex items-center gap-1.5 text-[11px] text-[#62626e]">
            <span
              className={cn(
                'h-1.5 w-1.5 rounded-full',
                typing ? 'animate-pulse bg-amber-400' : 'bg-emerald-500',
              )}
            />
            {typing ? 'Typing…' : 'Online'}
          </p>
        </div>
        <div className="ml-auto flex items-center">
          <IconButton label="Restart chat" onClick={chat.restart} disabled={!ready}>
            <IconRefresh size={18} />
          </IconButton>
          <span className="hidden sm:block">
            <IconButton
              label={expanded ? 'Collapse' : 'Expand'}
              onClick={onToggleExpand}
              disabled={chat.isCalendly}
            >
              {expanded ? <IconArrowsMinimize size={18} /> : <IconArrowsMaximize size={18} />}
            </IconButton>
          </span>
          <IconButton label="Close chat" onClick={onClose}>
            <IconX size={18} />
          </IconButton>
        </div>
      </header>

      {ready ? (
        <ChatMessages
          messages={chat.messages}
          typing={typing}
          nodeKey={chat.currentKey}
          calendlyUrl={calendlyUrl}
          onChoose={chat.choose}
          onRestart={chat.restart}
          onBooked={chat.booked}
        />
      ) : (
        <ChatSkeleton />
      )}

      {!chat.isCalendly && canCompose && (
        <ChatComposer
          onSend={chat.send}
          disabled={disabled}
          autoFocus={Boolean(node?.input)}
          placeholder={placeholder}
          inputMode={node?.input === 'email' ? 'email' : 'text'}
        />
      )}
    </div>
  );
}
