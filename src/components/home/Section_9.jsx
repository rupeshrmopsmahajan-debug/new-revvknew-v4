import { cn } from '@/lib/cn';
import { IconArrowNarrowRight, IconArrowUpRight } from '@tabler/icons-react';
import Link from 'next/link';

function CinematicListItem({ id, title, location, description, href, src, alt, stats }) {
  return (
    <div
      className={cn(
        'group relative flex w-full cursor-pointer flex-col justify-between overflow-hidden rounded-lg border-b border-border bg-background',
        'transition-[height,background-color] duration-500 ease-out hover:bg-card',
        'h-24 md:hover:h-104',
      )}
    >
      {/* Background Image + Pure Dark Gradient Shadow */}
      <div className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-500 ease-out group-hover:opacity-100">
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          className="h-full w-full scale-105 object-cover transition-transform duration-700 ease-out group-hover:scale-100"
        />

        {/* Top shadow for header contrast */}
        <div className="absolute inset-x-0 top-0 h-28 bg-linear-to-b from-black/70 to-transparent" />

        {/* Bottom dark gradient shadow */}
        <div className="absolute inset-x-0 bottom-0 h-2/3 bg-linear-to-t from-black/95 via-black/60 to-transparent" />
      </div>

      {/* Top Row (always visible) */}
      <div className="relative z-10 flex h-24 w-full shrink-0 items-center justify-between px-4 sm:px-8 md:px-10">
        <div className="flex items-center gap-6 md:gap-12">
          <span className="font-mono text-sm font-medium text-muted-foreground transition-colors duration-300 group-hover:text-white/75">
            {id}
          </span>

          <div className="flex flex-col">
            <h3 className="text-2xl font-medium tracking-tight text-foreground uppercase transition-colors duration-300 group-hover:text-white md:text-4xl">
              {title}
            </h3>

            <span className="block text-xs font-medium tracking-[0.14em] text-muted-foreground uppercase transition-colors duration-300 group-hover:text-white/75 md:hidden">
              {location}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-4 md:gap-8">
          <span className="hidden text-xs font-medium tracking-[0.14em] text-muted-foreground uppercase transition-colors duration-300 group-hover:text-white/80 md:block">
            {location}
          </span>

          <div
            className={cn(
              'flex size-10 items-center justify-center rounded-full border border-border bg-card text-foreground',
              'transition-all duration-300 ease-out',
              'group-hover:scale-110 group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground',
            )}
          >
            <IconArrowNarrowRight
              className="size-5 transition-transform duration-300 ease-out group-hover:-rotate-45"
              aria-hidden="true"
            />
          </div>
        </div>
      </div>

      {/* Expanded Bottom Content */}
      <div
        className={cn(
          'relative z-10 hidden w-full items-end justify-between gap-6 px-4 pb-8 sm:px-8 md:flex md:px-10',
          'pointer-events-none translate-y-4 opacity-0 transition-all duration-500 ease-out',
          'group-hover:pointer-events-auto group-hover:translate-y-0 group-hover:opacity-100',
        )}
      >
        {/* Left: Title / Description / Link Button */}
        <div className="flex max-w-md flex-col items-start gap-4">
          <div className="space-y-1.5">
            <p className="text-xs font-medium tracking-[0.14em] text-primary uppercase">
              {location}
            </p>
            <h4 className="text-xl font-medium tracking-tight text-white">{title}</h4>
            <p className="text-sm leading-relaxed text-white/80">{description}</p>
          </div>

          <Link
            href={href}
            className="inline-flex items-center gap-2 rounded-md border border-white/25 bg-white/10 px-4 py-2 text-sm font-medium whitespace-nowrap text-white transition-colors duration-200 hover:border-primary hover:bg-primary hover:text-primary-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
          >
            Explore Destination
            <IconArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Right: Compact Glass Stats Card */}
        <div className="w-fit min-w-68 rounded-lg border border-white/15 bg-black/45 p-4 text-white shadow-lg backdrop-blur-md">
          <div className="mb-2.5 flex items-center justify-between border-b border-white/15 pb-2">
            <span className="text-[11px] font-medium tracking-[0.14em] text-white/70 uppercase">
              Property Snapshot
            </span>
            <span className="size-2 rounded-full bg-primary" />
          </div>

          <div className="grid grid-cols-3 gap-4">
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col">
                <span className="text-base font-medium tracking-tight text-white tabular-nums">
                  {stat.value}
                </span>
                <span className="text-[11px] font-medium text-white/65">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function Section_9() {
  const items = [
    {
      id: '01',
      title: 'Alpine Lodge',
      location: 'Switzerland',
      description:
        'A secluded timber-and-glass sanctuary perched above the Engadin valley with direct ski-in access and thermal spa terraces.',
      href: '/destinations/alpine-lodge',
      src: '/trash/ramon-salinero-vee00hx5d0q-unsplash.webp',
      alt: 'Snowy mountains',
      stats: [
        { label: 'Elevation', value: '2,140m' },
        { label: 'Suites', value: '18' },
        { label: 'Rating', value: '4.9 ★' },
      ],
    },
    {
      id: '02',
      title: 'Desert Oasis',
      location: 'Morocco',
      description:
        'Private rammed-earth pavilions framed by golden Sahara dunes, candlelit courtyards, and stargazing decks.',
      href: '/destinations/desert-oasis',
      src: '/trash/istockphoto-2230239866-1024x1024.webp',
      alt: 'Desert dunes',
      stats: [
        { label: 'Area', value: '42 ha' },
        { label: 'Villas', value: '12' },
        { label: 'Rating', value: '4.8 ★' },
      ],
    },
    {
      id: '03',
      title: 'Coastal Villa',
      location: 'Amalfi Coast',
      description:
        'Cliffside limestone suites overlooking the Tyrrhenian Sea with private infinity pools and terraced lemon groves.',
      href: '/destinations/coastal-villa',
      src: '/trash/mario-gogh-vblhicvh-li-unsplash.webp',
      alt: 'Coastal view',
      stats: [
        { label: 'Sea View', value: '180°' },
        { label: 'Suites', value: '14' },
        { label: 'Rating', value: '5.0 ★' },
      ],
    },
    {
      id: '04',
      title: 'Urban Loft',
      location: 'New York',
      description:
        'Double-height Tribeca penthouse featuring museum-grade interiors, private rooftop gardens, and panoramic skyline views.',
      href: '/destinations/urban-loft',
      src: '/trash/donn-strain-pdj67zgjnsi-unsplash.webp',
      alt: 'City skyline',
      stats: [
        { label: 'Floor', value: '48th' },
        { label: 'Space', value: '380 m²' },
        { label: 'Rating', value: '4.9 ★' },
      ],
    },
  ];

  return (
    <section className="section-padding w-full bg-background text-foreground">
      <div className="content-container">
        <div className="section-head flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="section-eyebrow">Curated Stays</p>
            <h2 className="text-[clamp(1.875rem,3.5vw,2.75rem)] leading-[1.08] font-medium tracking-tight text-foreground uppercase">
              Exclusive Destinations
            </h2>
          </div>
          <span className="text-sm font-medium text-muted-foreground">Explore the collection</span>
        </div>

        <div className="flex flex-col border-t border-border">
          {items.map((item) => (
            <CinematicListItem key={item.id} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
}
