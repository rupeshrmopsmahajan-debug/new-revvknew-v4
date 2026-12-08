'use client';
import {
  IconArrowRight,
  IconArrowLeft,
  IconBrandGoogle,
  IconCheck,
  IconDownload,
  IconExternalLink,
  IconHeart,
  IconMail,
  IconPlus,
  IconRefresh,
  IconSend,
  IconSettings,
  IconTrash,
  IconUpload,
  IconX,
} from '@tabler/icons-react';
import { useState } from 'react';
import { Button } from '../../../src/components/ui/Button';

const stroke = 1.75;

function Block({ title, note, children }) {
  return (
    <section className="space-y-3 rounded-xl border border-border bg-card p-5">
      <header>
        <h3 className="card-title">{title}</h3>
        {note ? <p className="card-text text-sm">{note}</p> : null}
      </header>
      <div className="flex flex-wrap items-center gap-3">{children}</div>
    </section>
  );
}

export default function Page() {
  const [saving, setSaving] = useState(false);

  const fakeSave = () => {
    setSaving(true);
    setTimeout(() => setSaving(false), 1800);
  };
  return (
    <div className="content-container section-padding space-y-6">
      {/* 1. Every variant */}
      <Block title="All variants" note="Pick the emphasis level that matches the action.">
        <Button>Default</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="outline">Outline</Button>
        <Button variant="ghost">Ghost</Button>
        <Button variant="soft">Soft</Button>
        <Button variant="white">White</Button>
        <Button variant="destructive">Destructive</Button>
        <Button variant="destructive-soft">Destructive soft</Button>
        <Button variant="destructive-outline">Destructive outline</Button>
        <Button variant="link">Link</Button>
      </Block>

      {/* 2. Sizes */}
      <Block title="Sizes" note="xs for dense tables, md default, xl for hero sections.">
        <Button size="xs">Extra small</Button>
        <Button size="sm">Small</Button>
        <Button size="md">Medium</Button>
        <Button size="lg">Large</Button>
        <Button size="xl">Extra large</Button>
      </Block>

      {/* 3. Hero / landing page */}
      <Block title="Hero call-to-action" note="One primary + one quiet secondary.">
        <Button size="xl" pill rightIcon={<IconArrowRight stroke={stroke} />} iconMotion="arrow">
          Get started
        </Button>
        <Button size="xl" pill variant="outline">
          Book a demo
        </Button>
      </Block>

      {/* 4. Form actions */}
      <Block title="Form actions" note="Primary submit, quiet cancel, optional reset.">
        <Button leftIcon={<IconSend stroke={stroke} />} iconMotion="mail">
          Send message
        </Button>
        <Button variant="ghost">Cancel</Button>
        <Button variant="link">Reset form</Button>
      </Block>

      {/* 5. Loading state */}
      <Block
        title="Loading & async"
        note="Width stays stable; the label is hidden behind the spinner."
      >
        <Button loading={saving} onClick={fakeSave} leftIcon={<IconCheck stroke={stroke} />}>
          Save changes
        </Button>
        <Button variant="secondary" loading>
          Processing
        </Button>
        <Button variant="outline" size="icon" loading aria-label="Refreshing">
          <IconRefresh stroke={stroke} />
        </Button>
      </Block>

      {/* 6. Destructive flow */}
      <Block
        title="Destructive flows"
        note="Escalate: soft in lists → outline → solid in the confirm dialog."
      >
        <Button variant="destructive-soft" size="sm" leftIcon={<IconX stroke={stroke} />}>
          Remove
        </Button>
        <Button
          variant="destructive-outline"
          leftIcon={<IconTrash stroke={stroke} />}
          iconMotion="trash"
        >
          Delete project
        </Button>
        <Button variant="destructive" leftIcon={<IconTrash stroke={stroke} />} iconMotion="trash">
          Yes, delete forever
        </Button>
      </Block>

      {/* 7. Icon-only toolbar */}
      <Block title="Icon-only buttons" note="Always add aria-label.">
        <Button variant="outline" size="icon-sm" aria-label="Settings">
          <IconSettings stroke={stroke} />
        </Button>
        <Button variant="ghost" size="icon" aria-label="Like">
          <IconHeart stroke={stroke} />
        </Button>
        <Button variant="secondary" size="icon" aria-label="Add" iconMotion="plus">
          <IconPlus stroke={stroke} />
        </Button>
        <Button variant="soft" size="icon-lg" pill aria-label="Refresh" iconMotion="rotate">
          <IconRefresh stroke={stroke} />
        </Button>
      </Block>

      {/* 8. Files */}
      <Block title="Upload / download" note="Icon nudges in the direction of the action.">
        <Button
          variant="secondary"
          size="lg"
          rightIcon={<IconDownload stroke={stroke} />}
          iconMotion="download"
        >
          Download PDF
        </Button>
        <Button variant="outline" leftIcon={<IconUpload stroke={stroke} />} iconMotion="upload">
          Upload file
        </Button>
      </Block>

      {/* 9. Navigation / links */}
      <Block
        title="Links styled as buttons"
        note="Use as='a' (or your router's Link) for navigation."
      >
        <Button
          as="a"
          href="/pricing"
          variant="soft"
          rightIcon={<IconArrowRight stroke={stroke} />}
          iconMotion="arrow"
        >
          View pricing
        </Button>
        <Button
          as="a"
          href="/back"
          variant="ghost"
          leftIcon={<IconArrowLeft stroke={stroke} />}
          iconMotion="back"
        >
          Back
        </Button>
        <Button
          as="a"
          href="https://example.com"
          target="_blank"
          rel="noreferrer"
          variant="link"
          rightIcon={<IconExternalLink stroke={stroke} />}
          iconMotion="external"
        >
          Read the docs
        </Button>
      </Block>

      {/* 10. Auth */}
      <Block title="Social / auth" note="White variant gives an elevated surface in light mode.">
        <Button variant="white" size="lg" leftIcon={<IconBrandGoogle stroke={stroke} />}>
          Continue with Google
        </Button>
        <Button variant="white" size="lg" leftIcon={<IconMail stroke={stroke} />} iconMotion="mail">
          Continue with email
        </Button>
      </Block>

      {/* 11. Full width (mobile / cards / modals) */}
      <Block title="Full width" note="Stacked CTAs for mobile sheets and pricing cards.">
        <div className="w-full max-w-sm space-y-2">
          <Button fullWidth size="lg">
            Start free trial
          </Button>
          <Button fullWidth size="lg" variant="outline">
            Contact sales
          </Button>
        </div>
      </Block>

      {/* 12. Disabled */}
      <Block title="Disabled" note="Use when an action is unavailable (e.g. incomplete form).">
        <Button disabled>Default</Button>
        <Button variant="outline" disabled>
          Outline
        </Button>
        <Button variant="destructive" disabled>
          Destructive
        </Button>
        <Button as="a" href="/x" variant="secondary" disabled>
          Disabled link
        </Button>
      </Block>
    </div>
  );
}
