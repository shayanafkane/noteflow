import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { db } from '@/lib/db';
import type { Page, PageDraft } from '@/lib/types';

interface PageStore {
  pages: Page[];
  activePageId: string | null;
  loading: boolean;
  fetchPages: () => Promise<void>;
  createPage: (draft: PageDraft) => Promise<Page>;
  updatePage: (pageId: string, updates: Partial<Page>) => Promise<void>;
  setActivePage: (pageId: string | null) => void;
  deletePage: (pageId: string) => Promise<void>;
  restorePage: (pageId: string) => Promise<void>;
  clearAll: () => Promise<void>;
}

const emptyContent = {
  type: 'doc',
  content: [
    {
      type: 'paragraph',
      content: [{ type: 'text', text: '' }],
    },
  ],
};

export const usePageStore = create<PageStore>()(
  persist(
    (set, get) => ({
      pages: [],
      activePageId: null,
      loading: true,
      fetchPages: async () => {
        set({ loading: true });
        const pages = await db.pages.toArray();
        set({ pages, loading: false });
      },
      createPage: async (draft) => {
        const now = Date.now();
        const page: Page = {
          id: crypto.randomUUID(),
          title: draft.title || 'Untitled',
          icon: draft.icon,
          content: emptyContent,
          parentId: draft.parentId ?? null,
          children: [],
          isFavorite: false,
          isDeleted: false,
          createdAt: now,
          updatedAt: now,
          order: get().pages.filter((item) => item.parentId === (draft.parentId ?? null)).length,
        };

        await db.pages.add(page);
        set((state) => ({ pages: [...state.pages, page] }));

        return page;
      },
      updatePage: async (pageId, updates) => {
        const existing = get().pages.find((page) => page.id === pageId);
        if (!existing) return;

        const nextPage = {
          ...existing,
          ...updates,
          updatedAt: Date.now(),
        };

        await db.pages.put(nextPage);
        set((state) => ({
          pages: state.pages.map((page) => (page.id === pageId ? nextPage : page)),
        }));
      },
      setActivePage: (pageId) => set({ activePageId: pageId }),
      deletePage: async (pageId) => {
        const page = get().pages.find((item) => item.id === pageId);
        if (!page) return;

        await get().updatePage(pageId, {
          isDeleted: true,
          deletedAt: Date.now(),
        });
      },
      restorePage: async (pageId) => {
        await get().updatePage(pageId, {
          isDeleted: false,
          deletedAt: undefined,
        });
      },
      clearAll: async () => {
        await db.pages.clear();
        set({ pages: [], activePageId: null });
      },
    }),
    {
      name: 'noteflow-pages',
      partialize: (state) => ({
        pages: state.pages,
        activePageId: state.activePageId,
      }),
    },
  ),
);

export const usePageStoreHydrated = () => {
  return usePageStore((state) => state.loading);
};
