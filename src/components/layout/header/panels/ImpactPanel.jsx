// import { Button } from '@/components/ui/Button';
// import { IconArrowUpRight, IconExternalLink } from '@tabler/icons-react';
// import Image from 'next/image';
// import Link from 'next/link';

// const explore = [
//   { label: 'Webinars', desc: 'Sessions with Tabs and industry experts', href: '#' },
//   { label: 'Blog', desc: 'News and insights from our team', href: '#' },
//   { label: 'Videos', desc: 'Watch Tabs in action', href: '#' },
//   { label: 'Guides', desc: 'Explore our comprehensive guides', href: '#' },
//   {
//     label: 'Docs',
//     desc: 'Learn how to get started with Tabs',
//     href: '#',
//     external: true,
//   },
// ];

// const updates = [
//   {
//     title: 'Monthly Product Releases',
//     desc: 'The latest updates from Tabs',
//     href: '#',
//     image: '/header/impact-banner-2.webp',
//   },
//   {
//     title: 'Release Notes',
//     desc: 'Keep up with Tabs’ latest product news',
//     href: '#',
//     image: '/header/impact-banner-3.webp',
//   },
// ];

// function ExploreLink({ label, desc, href, external }) {
//   return (
//     <Link
//       href={href}
//       className="panel-item group"
//       {...(external && { target: '_blank', rel: 'noreferrer' })}
//     >
//       <span className="min-w-0">
//         <span className="panel-title flex items-center gap-1.5">
//           {label}
//           {external && (
//             <IconArrowUpRight className="size-3 text-muted-foreground transition-all duration-200 group-hover:-translate-y-0.5 group-hover:text-foreground motion-reduce:transform-none" />
//           )}
//         </span>

//         <span className="panel-desc">{desc}</span>
//       </span>
//     </Link>
//   );
// }

// function UpdateCard({ title, desc, href, image }) {
//   return (
//     <Link href={href} className="panel-media group min-h-40">
//       <Image src={image} alt="" width={1200} height={800} className="panel-media-img" />
//       <span aria-hidden="true" className="panel-media-overlay" />

//       <p className="panel-media-title">{title}</p>
//       <p className="panel-media-desc">{desc}</p>
//     </Link>
//   );
// }

// export default function ImpactPanel() {
//   return (
//     <div className="grid gap-8 @3xl:grid-cols-2 @5xl:grid-cols-[280px_1fr_380px] @5xl:gap-12">
//       <div className="panel-card group p-6">
//         <div className="panel-thumb flex h-32 items-center justify-center rounded-lg">
//           <Image
//             src="/header/impact-banner-1.webp"
//             alt=""
//             width={800}
//             height={450}
//             className="panel-card-img"
//           />
//         </div>

//         <p className="panel-card-title mt-5">Resource Center</p>
//         <p className="panel-card-desc">Learn how modern, intelligent billing works</p>

//         <Button
//           as="a"
//           href="https://example.com"
//           target="_blank"
//           rel="noreferrer"
//           variant="link"
//           rightIcon={<IconExternalLink stroke="1.75" />}
//           iconMotion="external"
//           className="mt-4"
//         >
//           Explore resources
//         </Button>
//       </div>

//       <div>
//         <h3 className="panel-eyebrow">Explore</h3>
//         <ul className="space-y-0.5">
//           {explore.map((item) => (
//             <li key={item.label}>
//               <ExploreLink {...item} />
//             </li>
//           ))}
//         </ul>
//       </div>

//       <div className="grid gap-3 @3xl:col-span-2 @3xl:grid-cols-2 @5xl:col-span-1 @5xl:grid-cols-1">
//         {updates.map((card) => (
//           <UpdateCard key={card.title} {...card} />
//         ))}
//       </div>
//     </div>
//   );
// }
import { useMessages } from 'next-intl';
import { Button } from '@/components/ui/Button';
import { IconArrowUpRight, IconExternalLink } from '@tabler/icons-react';
import Image from 'next/image';
import Link from 'next/link';

function ExploreLink({ label, desc, href, external }) {
  return (
    <Link
      href={href}
      className="panel-item group"
      {...(external && { target: '_blank', rel: 'noreferrer' })}
    >
      <span className="min-w-0">
        <span className="panel-title flex items-center gap-1.5">
          {label}
          {external && (
            <IconArrowUpRight className="size-3 text-muted-foreground transition-all duration-200 group-hover:-translate-y-0.5 group-hover:text-foreground motion-reduce:transform-none" />
          )}
        </span>

        <span className="panel-desc">{desc}</span>
      </span>
    </Link>
  );
}

function UpdateCard({ title, desc, href, image, imageAlt }) {
  return (
    <Link href={href} className="panel-media group min-h-40">
      <Image src={image} alt={imageAlt} width={1200} height={800} className="panel-media-img" />
      <span aria-hidden="true" className="panel-media-overlay" />

      <p className="panel-media-title">{title}</p>
      <p className="panel-media-desc">{desc}</p>
    </Link>
  );
}

export default function ImpactPanel() {
  const messages = useMessages();
  const { resourceCenter, exploreTitle, explore, updates } = messages.Header.Impact;

  return (
    <div className="grid gap-8 @3xl:grid-cols-2 @5xl:grid-cols-[280px_1fr_380px] @5xl:gap-12">
      <div className="panel-card group p-6">
        <div className="panel-thumb flex h-32 items-center justify-center rounded-lg">
          <Image
            src={resourceCenter.image}
            alt={resourceCenter.imageAlt}
            width={800}
            height={450}
            className="panel-card-img"
          />
        </div>

        <p className="panel-card-title mt-5">{resourceCenter.title}</p>
        <p className="panel-card-desc">{resourceCenter.description}</p>

        <Button
          as="a"
          href="https://example.com"
          target="_blank"
          rel="noreferrer"
          variant="link"
          rightIcon={<IconExternalLink stroke="1.75" />}
          iconMotion="external"
          className="mt-4"
        >
          {resourceCenter.button}
        </Button>
      </div>

      <div>
        <h3 className="panel-eyebrow">{exploreTitle}</h3>
        <ul className="space-y-0.5">
          {explore.map((item) => (
            <li key={item.label}>
              <ExploreLink label={item.label} desc={item.description} {...item} />
            </li>
          ))}
        </ul>
      </div>

      <div className="grid gap-3 @3xl:col-span-2 @3xl:grid-cols-2 @5xl:col-span-1 @5xl:grid-cols-1">
        {updates.map((card) => (
          <UpdateCard key={card.title} title={card.title} desc={card.description} {...card} />
        ))}
      </div>
    </div>
  );
}
