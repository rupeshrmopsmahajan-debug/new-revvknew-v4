import {
  IconHelpCircle,
  IconGripVertical,
  IconChartBar,
  IconShare,
  IconLayoutDashboard,
  IconStack2,
  IconCode,
  IconTrendingUp,
  IconComponents,
  IconList,
  IconChevronRight,
} from '@tabler/icons-react';
import Link from 'next/link';

const columns = [
  {
    title: 'Product',
    items: [
      {
        label: 'Conversational analytics',
        desc: 'Ask AI questions in plain English',
        icon: IconHelpCircle,
        href: '#',
      },
      {
        label: 'Data apps',
        desc: 'Build apps on governed data',
        icon: IconGripVertical,
        href: '#',
      },
      {
        label: 'Metrics catalog',
        desc: 'Every KPI in one trusted place',
        icon: IconChartBar,
        href: '#',
      },
      {
        label: 'Embedded analytics',
        desc: 'AI-powered insights anywhere',
        icon: IconShare,
        href: '#',
      },
      {
        label: 'Interactive dashboards',
        desc: 'Dig into every number',
        icon: IconLayoutDashboard,
        href: '#',
      },
    ],
  },
  {
    title: 'Platform',
    items: [
      {
        label: 'Context layer',
        desc: 'One source of truth for agents',
        icon: IconStack2,
        href: '#',
      },
      {
        label: 'Analytics as code',
        desc: 'Build dashboards and apps in code',
        icon: IconCode,
        href: '#',
      },
      {
        label: 'Self-improving analytics',
        desc: 'Automate maintenance',
        icon: IconTrendingUp,
        href: '#',
      },
      {
        label: 'Integrations',
        desc: 'Use the tools you already love',
        icon: IconComponents,
        href: '#',
      },
    ],
  },
  {
    title: '',
    items: [
      {
        label: 'Changelog',
        desc: 'Check out our latest product updates',
        icon: IconList,
        href: '#',
      },
      {
        label: 'Try live demo',
        desc: 'Give Lightdash a go',
        icon: IconChevronRight,
        href: '#',
      },
    ],
  },
];

function MenuItem({ label, desc, icon: Icon, href }) {
  return (
    <Link href={href} className="panel-item group">
      <span className="panel-icon">
        <Icon className="size-4.5" strokeWidth={2} />
      </span>
      <span className="min-w-0">
        <span className="panel-title">{label}</span>
        <span className="panel-desc">{desc}</span>
      </span>
    </Link>
  );
}

export default function MethodologiesPanel() {
  return (
    <div className="grid gap-x-8 @3xl:grid-cols-2 @5xl:grid-cols-4 @5xl:gap-x-0">
      {columns.map((col, i) => (
        <div
          key={i}
          className="border-b border-dashed border-border py-6 first:pt-0 @3xl:border-b-0 @3xl:py-4 @5xl:border-r @5xl:px-6 @5xl:py-0 @5xl:first:pl-0"
        >
          {col.title ? (
            <h3 className="panel-eyebrow">{col.title}</h3>
          ) : (
            <div aria-hidden="true" className="mb-4 hidden h-4 @5xl:block" />
          )}

          <ul className="space-y-0.5">
            {col.items.map((item) => (
              <li key={item.label}>
                <MenuItem {...item} />
              </li>
            ))}
          </ul>
        </div>
      ))}

      <Link
        href="#"
        className="panel-media group mt-6 @3xl:col-span-2 @3xl:mt-4 @5xl:col-span-1 @5xl:mt-0 @5xl:ml-6"
      >
        <img src="/header/methodologies-banner-1.webp" alt="banner" className="panel-media-img" />
        <span aria-hidden="true" className="panel-media-overlay" />

        <p className="panel-media-title">
          Billdr Secures $3.2M to Power the AI Future of Construction
        </p>
      </Link>
    </div>
  );
}
