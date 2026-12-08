import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/Button';
import { IconArrowLeft } from '@tabler/icons-react';

export default function NotFound() {
  const t = useTranslations('NotFound');

  return (
    <div className="content-container section-padding mx-auto flex w-full flex-col items-center justify-center text-center">
      <h1 className="text-8xl font-bold text-primary md:text-9xl">{t('code')}</h1>
      <div className="my-5 h-1 w-16 rounded bg-primary md:my-7" />
      <p className="text-2xl font-bold text-foreground md:text-3xl">{t('title')}</p>
      <p className="mt-4 max-w-md text-sm text-muted-foreground md:text-base">{t('body')}</p>
      <div className="mt-6 flex items-center gap-4">
        <Button as="a" href="/">
          {t('home')}
        </Button>

        <Button
          as="a"
          href="/"
          variant="ghost"
          leftIcon={<IconArrowLeft stroke={2} />}
          iconMotion="back"
        >
          {t('back')}
        </Button>
      </div>
    </div>
  );
}
