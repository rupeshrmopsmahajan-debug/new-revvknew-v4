import { Section_1 } from '../../../src/components/about/Section_1';
import { Section_2 } from '../../../src/components/about/Section_2';
import { Section_3 } from '../../../src/components/about/Section_3';
import { Section_4 } from '../../../src/components/about/Section_4';
import { CtaBanner } from '../../../src/components/home/CtaBanner';

import { getTranslations } from 'next-intl/server';

export default async function OurStudio() {
  const t = await getTranslations('About');
  return (
    <>
      <Section_4 data={t.raw('section_4')} />
      <Section_3 data={t.raw('section_3')} />
      <Section_1 data={t.raw('section_1')} />
      <Section_2 data={t.raw('section_2')} />
      <CtaBanner />
    </>
  );
}
