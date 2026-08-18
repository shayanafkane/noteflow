import type { ReactNode } from 'react';

export default function WorkspaceLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen">
      <aside className="w-80 border-e border-border bg-slate-50 p-4 dark:bg-slate-950">
        <div className="mb-6 flex items-center justify-between">
          <div className="text-lg font-semibold">NoteFlow</div>
          <button className="rounded-lg border border-border px-2 py-1 text-xs">+ </button>
        </div>
        <div className="space-y-2 text-sm text-slate-600 dark:text-slate-300">
          <div className="rounded-lg bg-slate-100 px-3 py-2 dark:bg-slate-800">Workspace</div>
          <div className="rounded-lg px-3 py-2">Favorites</div>
          <div className="rounded-lg px-3 py-2">Trash</div>
        </div>
      </aside>
      <main className="flex-1">{children}</main>
    </div>
  );
}
