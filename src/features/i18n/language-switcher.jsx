'use client';

import { useLocale, useTranslations } from 'next-intl';
import { useTransition } from 'react';

import { usePathname, useRouter } from './navigation';
import { localeNames, routing } from './routing';

export function LanguageSwitcher() {
  const t = useTranslations('Common');
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();

  function onChange(event) {
    const nextLocale = event.target.value;
    startTransition(() => {
      router.replace(pathname, { locale: nextLocale });
    });
  }

  return (
    <label
      className={`relative inline-flex cursor-pointer items-center gap-2 bg-muted focus-within:ring-offset-background ${
        isPending ? 'pointer-events-none opacity-60' : ''
      }`}
    >
      <span className="sr-only">Change language</span>

      <select
        value={locale}
        onChange={onChange}
        disabled={isPending}
        className="cursor-pointer bg-transparent outline-none"
      >
        {routing.locales.map((l) => (
          <option key={l} value={l} className="bg-background text-foreground">
            {localeNames[l]}
          </option>
        ))}
      </select>
    </label>
  );
}
