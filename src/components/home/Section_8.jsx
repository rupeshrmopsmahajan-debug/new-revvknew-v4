import Image from 'next/image';
import { getTranslations } from 'next-intl/server';
import { cn } from '../../lib/cn';
import { Reveal } from '../ui/Reveal';
import { Button } from '../ui/Button';
import { IconExternalLink } from '@tabler/icons-react';
function CourseCard({ card }) {
  return (
    <article className="group relative isolate flex min-h-80 flex-col overflow-hidden rounded-lg md:aspect-16/10">
      {card.image && (
        <Reveal effect="aperture" className="absolute inset-0 -z-10">
          <Image
            src={card.image}
            alt={card.imageAlt ?? ''}
            fill
            sizes="(min-width: 1280px) 600px, (min-width: 768px) 50vw, 100vw"
            className="object-cover transition-transform duration-1200 ease-[cubic-bezier(0.2,0.7,0.1,1)] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
          {card.invert && (
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-linear-to-t from-black/75 via-black/25 to-black/10"
            />
          )}
        </Reveal>
      )}

      <div className="mt-auto flex flex-col items-start gap-4 p-6 sm:p-8">
        {card.tag && (
          <p
            className={cn(
              'tag',
              card.invert && 'border-white/20 bg-white/10 text-white backdrop-blur-sm',
            )}
          >
            {card.tag}
          </p>
        )}

        <div>
          <h3 className={cn('card-title sm:text-2xl md:text-3xl', card.invert && 'text-white')}>
            {card.title}
          </h3>
          {card.subtitle && (
            <p className={cn('card-text mt-1.5 text-sm', card.invert && 'text-white/80')}>
              {card.subtitle}
            </p>
          )}
        </div>

        {card.cta && (
          <div className=" ">
            <Button
              size="md"
              variant="white"
              as="a"
              href=""
              target="_blank"
              rel="noreferrer"

              rightIcon={<IconExternalLink stroke={2} />}
              iconMotion="external"
              className="mt-2 justify-self-start"
            >
              {' '}
              {card.cta.text}
            </Button>
          </div>
        )}
      </div>
    </article>
  );
}

function Avatars({ avatars }) {
  return (
    <div aria-hidden="true" className="flex -space-x-2.5">
      {avatars.map((avatar) => (
        <span
          key={avatar.src}
          className="relative inline-flex size-9 items-center justify-center overflow-hidden rounded-full bg-muted text-xs font-medium text-muted-foreground ring-2 ring-background"
        >
          {avatar.fallback}
          <Image src={avatar.src} alt="" fill sizes="36px" className="object-cover" />
        </span>
      ))}
    </div>
  );
}

export function Hero08({ eyebrow, title, description, socialProof, avatars = [], cards = [] }) {
  const hasSocialProof = Boolean(socialProof) || avatars.length > 0;

  return (
    <section aria-labelledby="courses-title" className="section-padding bg-background">
      <div className="content-container">
        <header className="section-head grid items-end gap-8 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
          <div>
            {eyebrow && <p className="section-eyebrow">{eyebrow}</p>}
            {title && (
              <h2 id="courses-title" className="section-title">
                {title}
              </h2>
            )}
          </div>

          <div className="flex flex-col items-start gap-6">
            {description && <p className="section-lead mt-0">{description}</p>}

            {hasSocialProof && (
              <div className="flex items-center gap-4">
                {avatars.length > 0 && <Avatars avatars={avatars} />}
                {socialProof && (
                  <p className="text-sm font-medium text-foreground">{socialProof}</p>
                )}
              </div>
            )}
          </div>
        </header>

        {cards.length > 0 && (
          <ul className="grid gap-5 sm:gap-6 md:grid-cols-2">
            {cards.map((card) => (
              <li key={card.title}>
                <CourseCard card={card} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

const AVATAR_CONFIG = [
  {
    key: 'jd',
    src: 'https://cdn.21st.dev/assets/mirror/35/35e88d6df4352adfe86dbd6d4e74293990ddd3badd8b317aa098176c64df65bd.jpg',
  },
  {
    key: 'sl',
    src: 'https://cdn.21st.dev/assets/mirror/6d/6d76c261198390e80a6448b6dd6bf68179bda789fe2ec98ae29a8127b011334d.jpg',
  },
  {
    key: 'mv',
    src: 'https://cdn.21st.dev/assets/mirror/3b/3b8932f3a4d8063b129c8e624a531db16ea71cdcde0555425419aef2da5615d7.jpg',
  },
];

const CARD_CONFIG = [
  {
    key: 'designFundamentals',
    image:
      'https://cdn.21st.dev/assets/mirror/83/839c9582581e0c20b8fbd2ad66e9c87c31206f709d28534d411674d10c913757.jpg',
    invert: true,
    link: '#',
  },
  {
    key: 'advancedMotion',
    image:
      'https://cdn.21st.dev/assets/mirror/18/18129f9729d7e9fd5393c61d23efb785da4320478b3a878a3e6dd084d86a229d.jpg',
    invert: true,
    link: '#',
  },
];

export async function Section_8() {
  const t = await getTranslations('Section_8');

  const values = {
    eyebrow: t('eyebrow'),
    title: t('title'),
    description: t('description'),
    socialProof: t('socialProof'),
    avatars: AVATAR_CONFIG.map((avatar) => ({
      src: avatar.src,
      fallback: t(`avatars.${avatar.key}`),
    })),
    cards: CARD_CONFIG.map((card) => ({
      tag: t(`cards.${card.key}.tag`),
      title: t(`cards.${card.key}.title`),
      subtitle: t(`cards.${card.key}.subtitle`),
      image: card.image,
      imageAlt: t(`cards.${card.key}.imageAlt`),
      invert: card.invert,
      cta: {
        text: t(`cards.${card.key}.ctaText`),
        link: card.link,
      },
    })),
  };

  return <Hero08 {...values} />;
}
