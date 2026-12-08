import { IconArrowUpRight } from '@tabler/icons-react';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from './Button';

const NOISE = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`;

const AVATARS = [
  {
    src: 'https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=200',
    alt: 'Customer avatar 1',
  },
  {
    src: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200',
    alt: 'Customer avatar 2',
  },
  {
    src: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200&h=200&auto=format&fit=crop',
    alt: 'Customer avatar 3',
  },
];

const DEFAULTS = {
  title: 'Ready to fill your calendar with qualified conversations?',
  text: 'Tell us about your pipeline goals and we’ll map the fastest route from first list to booked meeting.',
  cta: { label: 'Book a strategy call', href: '#contact' },
  stat: { value: '5.3K', label: 'meetings booked for B2B teams' },
  image: '/footer/cta-2.png',
};

export function CtaBanner({
  title = DEFAULTS.title,
  text = DEFAULTS.text,
  cta = DEFAULTS.cta,
  stat = DEFAULTS.stat,
  image = DEFAULTS.image,
}) {
  return (
    <section className="section-padding">
      <div className="content-container">
        <div
          aria-labelledby="cta-banner-title"
          className="relative isolate min-h-96 overflow-hidden rounded-xl bg-primary text-primary-foreground shadow-md sm:min-h-104"
        >
          {/* 1. Base gradient anchored to --primary */}
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-40 bg-linear-to-r from-[color-mix(in_oklab,var(--primary),black_24%)] via-primary to-primary"
          />

          {/* 2. Right/bottom editorial photo with directional mask */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 -z-30 h-56 mask-[linear-gradient(to_top,black_55%,transparent)] sm:h-64 md:inset-y-0 md:right-0 md:left-auto md:h-full md:w-[62%] md:mask-[linear-gradient(to_right,transparent,black_42%)]"
          >
            <Image
              src={image}
              alt=""
              fill

              sizes="(min-width: 768px) 62vw, 100vw"
              className="object-cover object-right contrast-[1.06] saturate-[1.12]"
            />
          </div>

          {/* 3. Legibility scrim behind copy on desktop */}
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-20 hidden bg-linear-to-r from-primary via-primary/75 to-transparent md:block md:mask-[linear-gradient(to_right,black_45%,transparent_72%)]"
          />

          {/* Ambient highlights + subtle grain */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-28 -left-24 -z-10 size-80 rounded-full bg-primary-foreground/15 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 -z-10 w-1/3 bg-linear-to-l from-[color-mix(in_oklab,var(--primary),black_20%)]/40 to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 opacity-[0.16] mix-blend-overlay"
            style={{ backgroundImage: NOISE }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-primary-foreground/15 ring-inset"
          />

          {/* Content */}
          <div className="relative flex min-h-96 flex-col justify-center px-6 pt-8 pb-56 sm:min-h-104 sm:px-8 sm:pt-10 sm:pb-64 md:py-10 md:pr-8 md:pl-10 lg:p-12">
            <div className="max-w-xl md:max-w-[54%] lg:max-w-[52%]">
              <h2
                id="cta-banner-title"
                className="text-[clamp(1.75rem,3.2vw,2.75rem)] leading-[1.08] font-medium tracking-tight text-balance text-primary-foreground"
              >
                {title}
              </h2>

              <p className="mt-4 max-w-[46ch] text-base leading-relaxed text-pretty text-primary-foreground/85 sm:text-lg">
                {text}
              </p>

              <div className="mt-7 flex flex-col items-start gap-5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-6">
                <Link href={cta.href} className="group/cta inline-flex shrink-0">
                  <Button
                    size="xl"
                    pill
                    variant="outline"
                    rightIcon={
                      <IconArrowUpRight
                        stroke={2}
                        aria-hidden="true"
                        className="size-4 transition-transform duration-200 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5 motion-reduce:transform-none"
                      />
                    }
                    className="border-primary-foreground/25 bg-accent text-accent-foreground hover:bg-accent/90"
                  >
                    {cta.label}
                  </Button>
                </Link>

                <div className="flex items-center gap-3">
                  <div className="flex -space-x-2.5" role="img" aria-label="Customer avatars">
                    {AVATARS.map((person) => (
                      <Image
                        key={person.src}
                        src={person.src}
                        alt={person.alt}
                        width={40}
                        height={40}
                        sizes="40px"
                        className="size-10 rounded-full border-2 border-primary object-cover"
                      />
                    ))}
                  </div>

                  <p className="text-sm leading-tight text-primary-foreground/85">
                    <span className="block text-lg font-semibold text-primary-foreground tabular-nums">
                      {stat.value}
                    </span>
                    {stat.label}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
