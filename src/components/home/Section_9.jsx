import { cn } from '@/lib/cn';
import { IconArrowNarrowRight, IconExternalLink } from '@tabler/icons-react';
import { getTranslations } from 'next-intl/server';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '../ui/Button';

const DESTINATIONS = [
  {
    key: 'alpineLodge',
    href: '/destinations/alpine-lodge',
    src: '/trash/ramon-salinero-vee00hx5d0q-unsplash.webp',
    statKeys: ['elevation', 'suites', 'rating'],
  },
  {
    key: 'desertOasis',
    href: '/destinations/desert-oasis',
    src: '/trash/istockphoto-2230239866-1024x1024.webp',
    statKeys: ['area', 'villas', 'rating'],
  },
  {
    key: 'coastalVilla',
    href: '/destinations/coastal-villa',
    src: '/trash/mario-gogh-vblhicvh-li-unsplash.webp',
    statKeys: ['seaView', 'suites', 'rating'],
  },
  {
    key: 'urbanLoft',
    href: '/destinations/urban-loft',
    src: '/trash/donn-strain-pdj67zgjnsi-unsplash.webp',
    statKeys: ['floor', 'space', 'rating'],
  },
];

/* The row opens on hover (md and up) and when its link has keyboard focus.
   On mobile it stays a compact, tappable row. */
function DestinationRow({ id, title, location, description, cta, href, src, alt, stats }) {
  return (
    <article
      className={cn(
        'group relative flex h-24 w-full flex-col justify-between overflow-hidden rounded-lg border-b border-border bg-background',
        'transition-[height,background-color] duration-500 ease-out motion-reduce:transition-none',
        'hover:bg-card md:hover:h-104 md:has-[a:focus-visible]:h-104',
        'has-[a:focus-visible]:ring-2 has-[a:focus-visible]:ring-ring has-[a:focus-visible]:ring-inset',
      )}
    >
      {/* Background image and contrast gradients */}
      <div
        aria-hidden={alt ? undefined : 'true'}
        className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-500 ease-out motion-reduce:transition-none md:group-hover:opacity-100 md:group-has-[a:focus-visible]:opacity-100"
      >
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(min-width: 1280px) 1280px, 100vw"
          className="scale-105 object-cover transition-transform duration-700 ease-out motion-reduce:transition-none md:group-hover:scale-100 md:group-has-[a:focus-visible]:scale-100"
        />
        <div className="absolute inset-x-0 top-0 h-28 bg-linear-to-b from-black/70 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-2/3 bg-linear-to-t from-black/95 via-black/60 to-transparent" />
      </div>

      {/* Always-visible row. z-10 works on flex items, so the title link's
          stretched ::after stays anchored to the article. */}
      <div className="z-10 flex h-24 w-full shrink-0 items-center justify-between px-4 sm:px-8 md:px-10">
        <div className="flex items-center gap-6 md:gap-12">
          <span
            aria-hidden="true"
            className="font-mono text-sm font-medium text-muted-foreground transition-colors duration-300 md:group-hover:text-white/75 md:group-has-[a:focus-visible]:text-white/75"
          >
            {id}
          </span>

          <div className="flex flex-col">
            <h3 className="text-2xl font-medium tracking-tight text-foreground uppercase transition-colors duration-300 md:text-4xl md:group-hover:text-white md:group-has-[a:focus-visible]:text-white">
              <Link
                href={href}
                className='outline-none after:absolute after:inset-0 after:content-[""]'
              >
                {title}
              </Link>
            </h3>
            <p className="text-xs font-medium tracking-[0.14em] text-muted-foreground uppercase md:hidden">
              {location}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4 md:gap-8">
          <p className="hidden text-xs font-medium tracking-[0.14em] text-muted-foreground uppercase transition-colors duration-300 md:block md:group-hover:text-white/80 md:group-has-[a:focus-visible]:text-white/80">
            {location}
          </p>

          <span
            aria-hidden="true"
            className="flex size-10 items-center justify-center rounded-full border border-border bg-card text-foreground transition-[scale,background-color,border-color,color] duration-300 ease-out motion-reduce:transition-none md:group-hover:scale-110 md:group-hover:border-primary md:group-hover:bg-primary md:group-hover:text-primary-foreground md:group-has-[a:focus-visible]:border-primary md:group-has-[a:focus-visible]:bg-primary md:group-has-[a:focus-visible]:text-primary-foreground"
          >
            <IconArrowNarrowRight
              className="size-5 transition-transform duration-300 ease-out motion-reduce:transition-none md:group-hover:-rotate-45 md:group-has-[a:focus-visible]:-rotate-45"
              stroke={1.75}
            />
          </span>
        </div>
      </div>

      {/* Expanded content (md and up). pointer-events-none lets clicks reach the stretched link. */}
      <div
        className={cn(
          'pointer-events-none z-10 hidden w-full items-end justify-between gap-6 px-4 pb-8 sm:px-8 md:flex md:px-10',
          'translate-y-4 opacity-0 transition-[opacity,translate] duration-500 ease-out motion-reduce:transition-none',
          'md:group-hover:translate-y-0 md:group-hover:opacity-100 md:group-has-[a:focus-visible]:translate-y-0 md:group-has-[a:focus-visible]:opacity-100',
        )}
      >
        <div className="flex max-w-md flex-col items-start gap-4">
          <p className="text-xl leading-relaxed font-light text-white/80">{description}</p>

          <Button
            size="xl"
            pill
            variant="outline"
            as="a"
            href="#"
            target="_blank"
            rel="noreferrer"

            rightIcon={<IconExternalLink stroke={2} />}
            iconMotion="external"
            className="mt-2 justify-self-start"
          >
            {cta}
          </Button>
        </div>

        <dl className="grid min-w-68 grid-cols-3 gap-4 rounded-lg border border-white/15 bg-black/45 p-4 text-white shadow-lg backdrop-blur-md">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse">
              <dt className="text-[11px] font-medium text-white/65">{stat.label}</dt>
              <dd className="text-base font-medium tracking-tight tabular-nums">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </article>
  );
}

export async function Section_9() {
  const t = await getTranslations('Section_9');
  const cta = t('cta');

  return (
    <section
      id="destinations"
      aria-labelledby="destinations-title"
      className="section-padding bg-background text-foreground"
    >
      <div className="content-container">
        <header className="section-head">
          <p className="section-eyebrow">{t('eyebrow')}</p>
          <h2 id="destinations-title" className="section-title">
            {t('title')}
          </h2>
        </header>

        <ul className="flex flex-col border-t border-border">
          {DESTINATIONS.map((destination) => (
            <li key={destination.key}>
              <DestinationRow
                id={t(`items.${destination.key}.id`)}
                title={t(`items.${destination.key}.title`)}
                location={t(`items.${destination.key}.location`)}
                description={t(`items.${destination.key}.description`)}
                cta={cta}
                href={destination.href}
                src={destination.src}
                alt={t(`items.${destination.key}.alt`)}
                stats={destination.statKeys.map((statKey) => ({
                  label: t(`items.${destination.key}.stats.${statKey}.label`),
                  value: t(`items.${destination.key}.stats.${statKey}.value`),
                }))}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
