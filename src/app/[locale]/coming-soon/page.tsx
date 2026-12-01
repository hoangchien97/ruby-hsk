import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Button } from '@/components/ui/button';
import { Link } from '@/i18n/navigation';
import { LogoIcon } from '@/components/logo/logo-icon';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'ComingSoon' });
  return {
    title: t('title'),
    robots: { index: false, follow: false },
  };
}

export default async function ComingSoonPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('ComingSoon');
  const tCommon = await getTranslations('Common');
  return (
    <div className="page-shell">
      <section className="app-section min-h-[65vh] flex items-center justify-center">
        <div className="app-container flex justify-center">
          <div className="max-w-xl w-full rounded-[var(--radius-3xl)] border border-[var(--color-surface-variant)] bg-[var(--color-surface-container-lowest)] p-6 md:p-10 text-center shadow-[var(--shadow-coral)]">
            <LogoIcon className="mx-auto h-20 w-20" />
            <h1 className="mt-6 text-headline-lg-mobile md:text-display-sm font-bold text-[var(--color-on-surface)]">
              {t('title')}
            </h1>
            <p className="mt-4 text-body-md text-[var(--color-on-surface-variant)] leading-relaxed">
              {t('sub')}
            </p>
            <div className="mt-6">
              <Link href="/">
                <Button size="lg">{tCommon('backHome')}</Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
