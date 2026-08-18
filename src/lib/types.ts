import type { JSONContent } from '@tiptap/core';

export type Locale = 'fa' | 'en';

export interface Page {
  id: string;
  title: string;
  icon?: string;
  content: JSONContent;
  parentId: string | null;
  children: string[];
  isFavorite: boolean;
  isDeleted: boolean;
  deletedAt?: number;
  createdAt: number;
  updatedAt: number;
  order: number;
}

export interface PageDraft {
  title: string;
  parentId: string | null;
  icon?: string;
}

export interface UIState {
  sidebarOpen: boolean;
  locale: Locale;
  theme: 'light' | 'dark' | 'system';
}
