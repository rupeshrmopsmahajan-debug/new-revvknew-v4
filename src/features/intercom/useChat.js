'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { FLOWS, START } from './chat-flow';

let messageSequence = 0;
const createId = () => `chat-${++messageSequence}`;

function makeUserMessage(text) {
  return {
    id: createId(),
    role: 'user',
    text,
  };
}

function makeAssistantMessage(node, key, textOverride) {
  return {
    id: createId(),
    role: 'assistant',
    key,
    text: textOverride ?? [node?.text1, node?.text2].filter(Boolean).join('\n\n'),
    answers: node?.answers ?? [],
    links: node?.links ?? [],
    type: node?.type,
    isFinal: Boolean(node?.isFinal),
  };
}

function getNextKey(next, answer) {
  if (typeof next === 'function') return next(answer);
  if (typeof next === 'string') return next;
  if (next && typeof next === 'object') return next[answer];
  return undefined;
}

const isValidEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

export function useChat() {
  const [currentKey, setCurrentKey] = useState(START);
  const [messages, setMessages] = useState(() => [makeAssistantMessage(FLOWS[START], START)]);
  const [lead, setLead] = useState({});
  const [typing, setTyping] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const timerRef = useRef(null);

  const node = useMemo(() => FLOWS[currentKey] ?? null, [currentKey]);
  const ready = true;
  const isCalendly = node?.type === 'calendly';

  const clearPendingReply = useCallback(() => {
    if (timerRef.current) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  useEffect(() => clearPendingReply, [clearPendingReply]);

  const goTo = useCallback(
    (nextKey) => {
      if (!FLOWS[nextKey]) return false;
      clearPendingReply();
      setTyping(true);
      timerRef.current = window.setTimeout(() => {
        setCurrentKey(nextKey);
        setMessages((current) => [...current, makeAssistantMessage(FLOWS[nextKey], nextKey)]);
        setTyping(false);
        timerRef.current = null;
      }, 320);
      return true;
    },
    [clearPendingReply],
  );

  const choose = useCallback(
    (answer) => {
      if (!answer || typing || !node) return false;

      const nextKey = getNextKey(node.next, answer);
      setMessages((current) => [...current, makeUserMessage(answer)]);
      setHasStarted(true);

      if (node.field && !answer.startsWith('←')) {
        setLead((current) => ({ ...current, [node.field]: answer }));
      }

      if (!nextKey || !FLOWS[nextKey]) return false;
      return goTo(nextKey);
    },
    [goTo, node, typing],
  );

  const send = useCallback(
    (rawValue) => {
      const value = rawValue?.trim();
      if (!value || typing || !node) return false;

      if (node.input === 'email' && !isValidEmail(value)) return false;

      setMessages((current) => [...current, makeUserMessage(value)]);
      setHasStarted(true);

      if (node.input) {
        if (node.field) {
          setLead((current) => ({ ...current, [node.field]: value }));
        }
        const nextKey = getNextKey(node.next, value);
        if (nextKey && FLOWS[nextKey]) return goTo(nextKey);
        return true;
      }

      // Free-text is allowed on choice steps. Keep the choices available and
      // explain how to continue instead of silently discarding the message.
      clearPendingReply();
      setTyping(true);
      timerRef.current = window.setTimeout(() => {
        setMessages((current) => [
          ...current,
          makeAssistantMessage(
            node,
            currentKey,
            'Thanks for sharing that. Choose one of the options below so I can guide you to the right next step.',
          ),
        ]);
        setTyping(false);
        timerRef.current = null;
      }, 320);
      return true;
    },
    [clearPendingReply, currentKey, goTo, node, typing],
  );

  const restart = useCallback(() => {
    clearPendingReply();
    setCurrentKey(START);
    setMessages([makeAssistantMessage(FLOWS[START], START)]);
    setLead({});
    setTyping(false);
    setHasStarted(false);
  }, [clearPendingReply]);

  const booked = useCallback(() => {
    if (currentKey === 'slotbooking') {
      setHasStarted(true);
      goTo('booking_confirmed');
    }
  }, [currentKey, goTo]);

  return {
    node,
    currentKey,
    messages,
    lead,
    typing,
    ready,
    isCalendly,
    hasStarted,
    choose,
    send,
    restart,
    booked,
  };
}
