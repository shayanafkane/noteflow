import { getTranslations } from 'next-intl/server';

export default async function SettingsPage() {
  const t = await getTranslations('settings');

  return (
    <main className="p-8">
      <h1 className="text-2xl font-semibold">{t('title')}</h1>
      <div className="mt-6 max-w-xl rounded-2xl border border-border p-5">
        <p className="mb-2 font-medium">{t('profile')}</p>
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-full bg-slate-200 dark:bg-slate-700" />
          <div className="text-sm">{t('displayName')}</div>
        </div>
      </div>
    </main>
  );
}
