'use client';

import { useState } from 'react';
import { IconArrowUp } from '@tabler/icons-react';

export function ChatComposer({
  onSend,
  disabled,
  autoFocus = false,
  placeholder,
  inputMode = 'text',
}) {
  const [value, setValue] = useState('');
  const isEmail = inputMode === 'email';

  const handleSubmit = (event) => {
    event.preventDefault();
    const message = value.trim();
    if (!message || disabled) return;

    const accepted = onSend(message);
    if (accepted !== false) setValue('');
  };

  return (
    <form onSubmit={handleSubmit} className="border-t border-[#e7e7ee] bg-white p-3">
      <div className="flex items-center gap-2 rounded-2xl border border-[#e7e7ee] bg-[#fafafd] p-1.5 pl-3 transition focus-within:border-[#c92d6a]/50 focus-within:ring-2 focus-within:ring-[#c92d6a]/10">
        <input
          type={isEmail ? 'email' : 'text'}
          inputMode={inputMode}
          autoComplete={isEmail ? 'email' : 'off'}
          autoFocus={autoFocus}
          value={value}
          onChange={(event) => setValue(event.target.value)}
          placeholder={placeholder ?? 'Type your message…'}
          disabled={disabled}
          aria-label={placeholder ?? 'Type your message'}
          className="min-w-0 flex-1 bg-transparent py-2 text-sm text-[#14141a] outline-none placeholder:text-[#92929d] disabled:cursor-not-allowed"
        />
        <button
          type="submit"
          disabled={disabled || !value.trim()}
          aria-label="Send message"
          className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[#c92d6a] text-white transition hover:bg-[#ad2459] focus-visible:ring-2 focus-visible:ring-[#c92d6a]/50 focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-40"
        >
          <IconArrowUp size={18} stroke={2.4} />
        </button>
      </div>
      <p className="mt-2 text-center text-[10px] text-[#92929d]">Powered by your support team</p>
    </form>
  );
}
