import Dexie, { type Table } from 'dexie';
import type { Page } from '@/lib/types';

export class NoteFlowDB extends Dexie {
  pages!: Table<Page, string>;

  constructor() {
    super('NoteFlowDB');

    this.version(1).stores({
      pages: '&id, parentId, isDeleted, isFavorite, createdAt, updatedAt, order',
    });
  }
}

export const db = new NoteFlowDB();

export const pageTable = db.table('pages');
