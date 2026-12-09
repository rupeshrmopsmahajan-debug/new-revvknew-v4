'use client';

import { useEffect, useMemo, useRef } from 'react';
import Link from 'next/link';
import { IconSparkles } from '@tabler/icons-react';

function CalendlyEmbed({ url, onBooked }) {
  const allowedOrigin = useMemo(() => {
    try {
      return new URL(url).origin;
    } catch {
      return null;
    }
  }, [url]);

  useEffect(() => {
    if (!url || !allowedOrigin) return undefined;

    const handleMessage = (event) => {
      if (event.origin !== allowedOrigin) return;
      const data =
        typeof event.data === 'string'
          ? (() => {
              try {
                return JSON.parse(event.data);
              } catch {
                return null;
              }
            })()
          : event.data;

      if (data?.event === 'calendly.event_scheduled') onBooked?.();
    };

    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, [allowedOrigin, onBooked, url]);

  if (!url) {
    return (
      <div className="mt-3 rounded-xl border border-dashed border-[#e7e7ee] bg-[#fafafd] p-4 text-sm text-[#62626e]">
        Add your Calendly URL to the{' '}
        <code className="rounded bg-[#f0f0f4] px-1 py-0.5">ChatWidget</code> component to enable
        meeting bookings.
      </div>
    );
  }

  return (
    <div className="mt-3 overflow-hidden rounded-xl border border-[#e7e7ee] bg-white">
      <iframe
        title="Schedule a meeting"
        src={url}
        className="h-[520px] w-full border-0"
        loading="lazy"
        allow="camera; microphone; fullscreen; display-capture"
      />
    </div>
  );
}

function TypingIndicator() {
  return (
    <div
      className="flex items-center gap-1.5 rounded-2xl rounded-tl-md bg-[#f4f4f6] px-4 py-3"
      aria-label="Assistant is typing"
    >
      {['delay-0', 'delay-100', 'delay-200'].map((delay) => (
        <span
          key={delay}
          className={`h-1.5 w-1.5 animate-bounce rounded-full bg-[#92929d] ${delay}`}
        />
      ))}
    </div>
  );
}

export function ChatMessages({
  messages,
  typing,
  nodeKey,
  calendlyUrl,
  onChoose,
  onRestart,
  onBooked,
}) {
  const bottomRef = useRef(null);
  const currentAssistantId = [...messages]
    .reverse()
    .find((message) => message.role === 'assistant')?.id;

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages, typing]);

  return (
    <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain bg-white px-4 py-5">
      <div className="flex flex-col gap-4">
        {messages.map((message) => {
          if (message.role === 'user') {
            return (
              <div key={message.id} className="flex justify-end">
                <div className="max-w-[85%] rounded-2xl rounded-br-md bg-[#c92d6a] px-4 py-3 text-sm leading-relaxed whitespace-pre-line text-white shadow-sm">
                  {message.text}
                </div>
              </div>
            );
          }

          const isCurrent = message.id === currentAssistantId && message.key === nodeKey;

          return (
            <div key={message.id} className="flex items-start gap-2.5">
              <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#fbe4ee] text-[#c92d6a]">
                <IconSparkles size={15} />
              </span>
              <div className="max-w-[88%] min-w-0">
                <div className="rounded-2xl rounded-tl-md bg-[#f4f4f6] px-4 py-3 text-sm leading-relaxed whitespace-pre-line text-[#292932]">
                  {message.text}
                </div>

                {isCurrent && message.answers?.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {message.answers.map((answer) => (
                      <button
                        key={answer}
                        type="button"
                        onClick={() => onChoose(answer)}
                        disabled={typing}
                        className="rounded-full border border-[#c92d6a]/35 bg-white px-3.5 py-2 text-left text-xs font-medium text-[#c92d6a] transition hover:border-[#c92d6a] hover:bg-[#fff7fa] focus-visible:ring-2 focus-visible:ring-[#c92d6a]/40 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        {answer}
                      </button>
                    ))}
                  </div>
                )}

                {isCurrent && message.links?.length > 0 && (
                  <div className="mt-3 flex flex-col gap-2">
                    {message.links.map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        className="inline-flex w-fit items-center rounded-lg border border-[#e7e7ee] bg-white px-3 py-2 text-xs font-medium text-[#c92d6a] transition hover:border-[#c92d6a]/40 hover:bg-[#fff7fa]"
                      >
                        {link.label}{' '}
                        <span className="ml-1" aria-hidden="true">
                          ↗
                        </span>
                      </Link>
                    ))}
                  </div>
                )}

                {isCurrent && message.type === 'calendly' && (
                  <CalendlyEmbed url={calendlyUrl} onBooked={onBooked} />
                )}

                {isCurrent && message.isFinal && (
                  <button
                    type="button"
                    onClick={onRestart}
                    className="mt-3 rounded-full bg-[#c92d6a] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#ad2459] focus-visible:ring-2 focus-visible:ring-[#c92d6a]/50 focus-visible:ring-offset-2 focus-visible:outline-none"
                  >
                    Start over
                  </button>
                )}
              </div>
            </div>
          );
        })}

        {typing && (
          <div className="flex items-start gap-2.5">
            <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#fbe4ee] text-[#c92d6a]">
              <IconSparkles size={15} />
            </span>
            <TypingIndicator />
          </div>
        )}
        <div ref={bottomRef} />
      </div>
    </div>
  );
}

export function ChatSkeleton() {
  return (
    <div className="min-h-0 flex-1 space-y-5 overflow-hidden bg-white px-4 py-6">
      <div className="flex items-start gap-2.5">
        <div className="h-8 w-8 animate-pulse rounded-full bg-[#fbe4ee]" />
        <div className="w-3/4 space-y-2 rounded-2xl bg-[#f4f4f6] p-4">
          <div className="h-3 w-4/5 animate-pulse rounded bg-[#e7e7ee]" />
          <div className="h-3 w-full animate-pulse rounded bg-[#e7e7ee]" />
          <div className="h-3 w-2/3 animate-pulse rounded bg-[#e7e7ee]" />
        </div>
      </div>
      <div className="ml-auto h-10 w-2/5 animate-pulse rounded-2xl bg-[#fbe4ee]" />
    </div>
  );
}
