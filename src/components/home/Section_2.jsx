import { IconArrowUpRight } from '@tabler/icons-react';
import Image from 'next/image';
import Link from 'next/link';

const FILLET =
  'pointer-events-none absolute size-(--fillet) bg-[radial-gradient(circle_at_top_left,transparent_calc(var(--fillet)-0.5px),var(--background)_var(--fillet))]';

const PROJECTS = [
  {
    title: 'SaaS Pipeline Acceleration',
    description:
      'A BANT lead generation program that gave a growing SaaS team a steady flow of sales-ready conversations.',
    image: '/home/cabri-caldwell-iv-n0ovjgcs-unsplash.webp',
    badge: 'Technology',
    tags: ['BANT Lead Gen', 'SQL Generation'],
  },
  {
    title: 'FinTech Executive Reach',
    description:
      'Booked meetings with senior decision-makers at target accounts through account-based outreach.',
    image: '/home/austin-distel-mpn7xjkq-ns-unsplash.webp',
    badge: 'FinTech',
    tags: ['Executive Appointments', 'ABM'],
  },
  {
    title: 'Healthcare Webinar Series',
    description:
      'A webinar program that filled every session with the right audience and followed up on each lead.',
    image: '/home/carlos-gil-nujx4f9s-mo-unsplash.webp',
    badge: 'Life Sciences',
    tags: ['Webinar Acceleration', 'Email Marketing'],
  },
];

function ProjectCard({ title, description, image, badge, tags }) {
  return (
    <Link
      href="#client-success-stories"
      className="group flex flex-col rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background"
    >
      <div className="relative [--btn:4rem] [--fillet:1.75rem] [--notch:5rem]">
        <div className="relative aspect-4/3 overflow-hidden rounded-xl border bg-card">
          <Image
            src={image}
            alt={title}
            fill
            sizes="(min-width: 768px) 33vw, 100vw"
            className="object-cover grayscale transition-[filter,transform] duration-500 group-focus-visible:grayscale-0 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
          <div className="pointer-events-none absolute inset-x-0 top-0 flex justify-center pt-4">
            <span className="rounded-md border border-white/40 bg-black/40 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-md">
              {badge}
            </span>
          </div>
        </div>

        {/* Cut-out notch with inverted corners */}
        <div
          aria-hidden="true"
          className="absolute right-0 bottom-0 size-(--notch) rounded-tl-[3rem] bg-background"
        />
        <div aria-hidden="true" className={`${FILLET} right-0 bottom-(--notch)`} />
        <div aria-hidden="true" className={`${FILLET} right-(--notch) bottom-0`} />

        <span
          aria-hidden="true"
          className="absolute right-0 bottom-0 flex size-(--btn) items-center justify-center rounded-full border bg-card text-foreground shadow-sm transition-[background-color,border-color,color,scale] duration-300 group-hover:scale-105 group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        >
          <IconArrowUpRight className="size-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transform-none motion-reduce:transition-none" />
        </span>
      </div>

      <h3 className="card-title mt-5">{title}</h3>
      <p className="card-text mt-2">{description}</p>

      <ul className="mt-4 flex flex-wrap gap-2">
        {tags.map((tag) => (
          <li key={tag} className="tag">
            {tag}
          </li>
        ))}
      </ul>
    </Link>
  );
}

export function Section_2() {
  return (
    <section id="work" className="content-container section-padding">
      <div className="section-head">
        <h2 className="section-title">Featured Expertise. Proven Results.</h2>
        <p className="section-lead">
          Every engagement begins with deep discovery and ends with measurable business impact.
        </p>
      </div>

      <div className="grid gap-x-5 gap-y-12 md:grid-cols-3 lg:gap-x-8">
        {PROJECTS.map((project) => (
          <ProjectCard key={project.title} {...project} />
        ))}
      </div>
    </section>
  );
}
