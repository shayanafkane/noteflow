import Link from 'next/link';
import { getTranslations } from 'next-intl/server';

export default async function LocaleHomePage() {
  const t = await getTranslations('landing');

  return (
    <main className="flex min-h-screen items-center justify-center px-6 py-10">
      <div className="w-full max-w-3xl rounded-2xl border border-border bg-white p-8 shadow-subtle dark:bg-slate-900">
        <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-slate-500">NoteFlow</p>
        <h1 className="text-4xl font-semibold leading-tight">{t('title')}</h1>
        <p className="mt-4 max-w-xl text-base text-slate-600 dark:text-slate-300">{t('subtitle')}</p>

        <div className="mt-8 flex gap-3">
          <Link
            href="/fa/workspace"
            className="rounded-xl bg-accent px-5 py-3 text-sm font-medium text-accent-foreground"
          >
            {t('cta')}
          </Link>
          <button className="rounded-xl border border-border px-5 py-3 text-sm font-medium">
            {t('secondary')}
          </button>
        </div>
      </div>
    </main>
  );
}
