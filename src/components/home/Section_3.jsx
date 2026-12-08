import Link from 'next/link';
import { Reveal } from '../ui/Reveal';

const images = {
  main: {
    src: '/home/anthony-rosset-5r5554u-mho-unsplash.webp',
    alt: 'Our team reviewing campaign results together',
  },
  one: {
    src: '/home/videodeck-co-ewbixs2xh5s-unsplash.webp',
    alt: 'A campaign dashboard showing replies and booked meetings',
  },
  two: {
    src: '/home/videodeck-co-4s-0zzkmmga-unsplash.webp',
    alt: 'An email sequence being written and reviewed',
  },
};

const steps = [
  {
    name: 'Audience',
    when: 'Week 1',
    text: 'We define your ideal customer profile, build the account and contact list, and verify every email. We also set up sending domains, inboxes, SPF, DKIM and DMARC so your mail lands in the inbox, not spam.',
    output: 'Verified prospect list + warmed inboxes',
  },
  {
    name: 'Messaging',
    when: 'Week 2',
    text: 'We write cold email and LinkedIn sequences plus a focused landing page around one clear offer. Two angles run side by side so data, not opinion, decides which one scales.',
    output: 'Multi-step sequences + landing page',
  },
  {
    name: 'Launch',
    when: 'Week 3',
    text: 'Campaigns go out in small batches. We watch deliverability, bounce rate and replies daily, route positive replies to your sales team fast, and fix issues before they cost you reputation.',
    output: 'Live campaigns + reply handling',
  },
  {
    name: 'Reporting',
    when: 'Every week',
    text: 'One short note: emails sent, reply rate, meetings booked, what we changed and what we test next. You can tie every number back to pipeline.',
    output: 'Weekly report + next-step plan',
  },
];

// Replace with your real numbers.
const stats = [
  { value: '4–8%', label: 'Typical positive reply rate' },
  { value: '20+', label: 'Qualified meetings per month' },
  { value: '21 days', label: 'From kickoff to first meeting' },
];

// Replace with a real client quote before launch.
const quote = {
  text: 'We stopped guessing where our next deals would come from. Within the first month we had qualified meetings on the calendar, and our sales team finally had a predictable pipeline.',
  name: 'Client name',
  role: 'Head of Sales, Company',
};

const BTN_PRIMARY =
  'inline-flex h-11 items-center justify-center rounded-md bg-primary px-5 text-sm font-medium whitespace-nowrap text-primary-foreground shadow-sm transition-colors duration-200 outline-none hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background motion-reduce:transition-none';

function Photo({ src, alt, className = '' }) {
  return (
    <div className={`group isolate overflow-hidden rounded-xl ${className}`}>
      <Reveal effect="aperture" className="size-full">
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transform-none motion-reduce:transition-none"
        />
      </Reveal>
    </div>
  );
}

export function Section_3() {
  return (
    <section id="process" className="content-container section-padding">
      <div className="grid gap-10 md:grid-cols-2 md:gap-12 lg:gap-16">
        {/* Sticky main image */}
        <div className="aspect-4/3 overflow-hidden rounded-xl border border-border md:sticky md:top-[calc(var(--header-h-lg,4.75rem)+1.5rem)] md:aspect-auto md:h-[calc(100svh-var(--header-h-lg,4.75rem)-3rem)] md:self-start">
          <img
            src={images.main.src}
            alt={images.main.alt}
            loading="lazy"
            decoding="async"
            className="size-full object-cover"
          />
        </div>

        <div className="grid content-start gap-12 md:gap-14">
          {/* Heading block */}
          <div>
            <Reveal as="p" className="section-eyebrow">
              Our process
            </Reveal>
            <Reveal as="h2" className="section-title text-[clamp(1.875rem,3.4vw,3rem)]">
              Every campaign starts with the list
            </Reveal>
            <p className="section-lead text-pretty">
              Most outbound fails because of the data and the setup, not the copy. We build the
              right audience first, write second and send last. Every week you see replies and
              booked meetings, not only opens and clicks.
            </p>
          </div>

          {/* Stats */}
          <dl className="grid grid-cols-3 divide-x divide-border rounded-xl border border-border shadow-sm">
            {stats.map(({ value, label }) => (
              <div key={label} className="grid content-start gap-2 p-4 sm:p-6">
                <dt className="text-[clamp(1.5rem,2.6vw,2.5rem)] leading-none font-medium tracking-tight text-foreground tabular-nums">
                  {value}
                </dt>
                <dd className="text-xs leading-snug text-muted-foreground sm:text-sm">{label}</dd>
              </div>
            ))}
          </dl>

          {/* Two photos (moved up to where the banner was) */}
          <div className="grid grid-cols-2 items-end gap-3 sm:gap-4">
            <Photo {...images.one} className="aspect-4/5" />
            <Photo {...images.two} className="aspect-square" />
          </div>

          {/* Steps */}
          <ol className="divide-y divide-border border-y border-border">
            {steps.map(({ name, when, text, output }, index) => (
              <Reveal
                as="li"
                key={name}
                className="grid gap-x-5 gap-y-3 py-6 lg:grid-cols-[1fr_2fr]"
              >
                <div className="grid content-start gap-1">
                  <span className="text-xs font-semibold tracking-[0.14em] text-primary tabular-nums">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className="card-title">{name}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{when}</p>
                </div>
                <div className="grid content-start gap-3">
                  <p className="leading-relaxed text-pretty text-foreground/90">{text}</p>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    <span className="font-medium text-foreground">You get: </span>
                    {output}
                  </p>
                </div>
              </Reveal>
            ))}
          </ol>

          {/* Banner (moved down to where the two photos were) */}
          <Reveal className="overflow-hidden rounded-xl">
            <img
              src="/home/15-demand-generation-statistics.webp"
              alt=""
              loading="lazy"
              decoding="async"
              className="h-auto w-full"
            />
          </Reveal>

          {/* Quote */}
          <figure className="grid gap-4 pl-5 sm:pl-6">
            <blockquote className="text-[clamp(1.25rem,2.2vw,1.875rem)] leading-snug font-medium tracking-tight text-balance text-foreground">
              &ldquo;{quote.text}&rdquo;
            </blockquote>
            <figcaption className="text-sm leading-relaxed text-muted-foreground">
              <span className="font-medium text-foreground">{quote.name}</span>, {quote.role}
            </figcaption>
            <Link href="#contact" className={`${BTN_PRIMARY} mt-2 justify-self-start`}>
              Book a strategy call
            </Link>
          </figure>
        </div>
      </div>
    </section>
  );
}
