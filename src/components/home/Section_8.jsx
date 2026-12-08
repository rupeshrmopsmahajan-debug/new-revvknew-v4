import Image from 'next/image';
import { cn } from '../../lib/cn';
import { Reveal } from '../ui/Reveal';

function FeatureCard({ card, delay = '' }) {
  return (
    <Reveal className={cn('h-full', delay)}>
      <article className="group relative isolate flex aspect-16/10 h-full w-full flex-col overflow-hidden rounded-(--radius)">
        {card.image && (
          <Reveal effect="aperture" className="absolute inset-0 -z-10">
            <Image
              src={card.image}
              alt={card.imageAlt ?? ''}
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover transition-transform duration-1200 ease-[cubic-bezier(0.2,0.7,0.1,1)] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
            />
            {card.invert && (
              <div
                aria-hidden
                className="absolute inset-0 bg-linear-to-t from-black/75 via-black/25 to-black/10"
              />
            )}
          </Reveal>
        )}

        <div className="mt-auto flex flex-col items-start gap-4 p-6 sm:p-8">
          {card.tag && (
            <span
              className={cn(
                'tag',
                card.invert && 'border-white/20 bg-white/10 text-white backdrop-blur-sm',
              )}
            >
              {card.tag}
            </span>
          )}

          <div>
            <h3 className={cn('card-title sm:text-2xl md:text-3xl', card.invert && 'text-white')}>
              {card.title}
            </h3>
            <p className={cn('card-text mt-1.5 text-sm', card.invert && 'text-white/80')}>
              {card.subtitle}
            </p>
          </div>

          {card.cta?.ctaEnabled && (
            <a
              href={card.cta.link || '#'}
              className="inline-flex h-10 items-center gap-2 rounded-md bg-primary px-5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none"
            >
              {card.cta.text}
              <span
                aria-hidden
                className="transition-transform duration-300 group-hover:translate-x-0.5"
              >
                →
              </span>
            </a>
          )}
        </div>
      </article>
    </Reveal>
  );
}

function Hero08({ eyebrow, title, description, socialProof, avatars, cards }) {
  const hasSocialProof = socialProof || avatars?.length;

  return (
    <section className="section-padding relative isolate w-full overflow-hidden bg-background">
      <div className="content-container">
        {/* Header */}
        <div className="section-head grid grid-cols-1 items-end gap-8 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
          <div>
            {eyebrow && (
              <Reveal>
                <p className="section-eyebrow">{eyebrow}</p>
              </Reveal>
            )}
            {title && (
              <Reveal as="h2" className="section-title delay-100">
                {title}
              </Reveal>
            )}
          </div>

          <Reveal className="flex flex-col items-start gap-6 delay-200">
            {description && <p className="section-lead mt-0">{description}</p>}

            {hasSocialProof && (
              <div className="flex items-center gap-4">
                {avatars?.length > 0 && (
                  <div className="flex -space-x-2.5">
                    {avatars.map((a) => (
                      <span
                        key={a.src}
                        className="relative inline-flex size-9 items-center justify-center overflow-hidden rounded-full bg-muted text-xs font-medium text-muted-foreground ring-2 ring-background"
                      >
                        {a.fallback}
                        <Image
                          src={a.src}
                          alt=""
                          fill
                          sizes="(max-width: 768px) 100vw, 50vw"
                          className="object-cover"
                        />
                      </span>
                    ))}
                  </div>
                )}
                {socialProof && (
                  <p className="text-sm font-medium text-foreground">{socialProof}</p>
                )}
              </div>
            )}
          </Reveal>
        </div>

        {cards?.length > 0 && (
          <div className="grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-2">
            {cards.map((card, i) => (
              <FeatureCard key={card.title} card={card} delay={i % 2 === 1 ? 'md:delay-150' : ''} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

const values = {
  eyebrow: 'Courses',
  title: 'Learn the craft behind every great design',
  description: 'Hands-on courses taught by working designers, built to fit around your schedule.',
  socialProof: 'Join 40,000+ makers learning with us',
  avatars: [
    {
      src: 'https://cdn.21st.dev/assets/mirror/35/35e88d6df4352adfe86dbd6d4e74293990ddd3badd8b317aa098176c64df65bd.jpg',
      fallback: 'JD',
    },
    {
      src: 'https://cdn.21st.dev/assets/mirror/6d/6d76c261198390e80a6448b6dd6bf68179bda789fe2ec98ae29a8127b011334d.jpg',
      fallback: 'SL',
    },
    {
      src: 'https://cdn.21st.dev/assets/mirror/3b/3b8932f3a4d8063b129c8e624a531db16ea71cdcde0555425419aef2da5615d7.jpg',
      fallback: 'MV',
    },
  ],
  cards: [
    {
      tag: 'Beginner',
      title: 'Design Fundamentals',
      subtitle: 'Starting at $29 per month',
      image:
        'https://cdn.21st.dev/assets/mirror/83/839c9582581e0c20b8fbd2ad66e9c87c31206f709d28534d411674d10c913757.jpg',
      imageAlt: 'Designers collaborating at a shared desk',
      invert: true,
      cta: { ctaEnabled: true, text: 'Get Started', link: '' },
    },
    {
      tag: 'Advanced',
      title: 'Advanced Motion',
      subtitle: 'Starting at $29 per month',
      image:
        'https://cdn.21st.dev/assets/mirror/18/18129f9729d7e9fd5393c61d23efb785da4320478b3a878a3e6dd084d86a229d.jpg',
      imageAlt: 'Designer working on a laptop in a studio',
      invert: true,
      cta: { ctaEnabled: true, text: 'Get Started', link: '' },
    },
  ],
};

export function Section_8() {
  return <Hero08 {...values} />;
}
