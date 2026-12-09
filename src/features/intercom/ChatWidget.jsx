'use client';

import { useState } from 'react';
import { IconMessageCircle2, IconX } from '@tabler/icons-react';
import { cn } from '../../lib/cn';
import { ChatView } from './ChatView';
import { HomeView } from './HomeView';
import { MessagesView } from './MessagesView';
import { TabBar } from './TabBar';
import { HOME } from './chat-flow';
import { useChat } from './useChat';

/**
 * Complete floating chat widget.
 * Pass a full Calendly event URL to enable the meeting-booking step.
 */
export function ChatWidgetv3({ title = 'RevKnew Assistant', calendlyUrl = '', className }) {
  const chat = useChat();
  const [open, setOpen] = useState(false);
  const [view, setView] = useState('home');
  const [expanded, setExpanded] = useState(false);

  const closeWidget = () => {
    setOpen(false);
    setExpanded(false);
  };

  const openChat = () => {
    setView('chat');
    setOpen(true);
  };

  const startNewChat = () => {
    chat.restart();
    setView('chat');
  };

  const chooseTopic = (answer) => {
    setView('chat');
    chat.choose(answer);
  };

  return (
    <div className={cn('fixed right-24 bottom-4 z-[100] font-sans', className)}>
      {open && (
        <section
          aria-label="Customer support chat"
          className={cn(
            'mb-3 flex h-[min(680px,calc(100dvh-6rem))] w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-3xl border border-[#e7e7ee] bg-white shadow-[0_20px_70px_-20px_rgba(20,20,26,0.35)] sm:w-[390px]',
            expanded && 'sm:h-[min(820px,calc(100dvh-6rem))] sm:w-[min(560px,calc(100vw-2rem))]',
          )}
        >
          {view === 'chat' ? (
            <ChatView
              chat={chat}
              title={title}
              expanded={expanded}
              onBack={() => setView('home')}
              onToggleExpand={() => setExpanded((value) => !value)}
              onClose={closeWidget}
              calendlyUrl={calendlyUrl}
            />
          ) : view === 'messages' ? (
            <>
              <div className="min-h-0 flex-1">
                <MessagesView
                  title={title}
                  messages={chat.messages}
                  hasStarted={chat.hasStarted}
                  onOpen={() => setView('chat')}
                  onNew={startNewChat}
                />
              </div>
              <TabBar view={view} onChange={setView} unread={chat.hasStarted} />
            </>
          ) : (
            <>
              <div className="min-h-0 flex-1">
                <HomeView
                  title={title}
                  home={HOME}
                  ready={chat.ready}
                  onAsk={openChat}
                  onTopic={chooseTopic}
                  onClose={closeWidget}
                />
              </div>
              <TabBar view={view} onChange={setView} unread={chat.hasStarted} />
            </>
          )}
        </section>
      )}

      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-label={open ? 'Close support chat' : 'Open support chat'}
        aria-expanded={open}
        className="ml-auto grid h-14 w-14 place-items-center rounded-full bg-[#c92d6a] text-white shadow-[0_10px_30px_-8px_rgba(201,45,106,0.7)] transition hover:-translate-y-0.5 hover:bg-[#ad2459] focus-visible:ring-2 focus-visible:ring-[#c92d6a]/50 focus-visible:ring-offset-2 focus-visible:outline-none active:scale-95"
      >
        {open ? <IconX size={24} /> : <IconMessageCircle2 size={25} />}
      </button>
    </div>
  );
}
