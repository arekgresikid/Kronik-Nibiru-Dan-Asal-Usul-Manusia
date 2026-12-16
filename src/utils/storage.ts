import type {BookmarkPosition, FontSizeOption, ReaderState} from '../types/reader';

export const STORAGE_KEY = 'kronik_nibiru_vanilla_v1';

export const FONT_SIZES: readonly FontSizeOption[] = [
  {label: 'Kecil', cls: 'size-sm'},
  {label: 'Normal', cls: 'size-md'},
  {label: 'Besar', cls: 'size-lg'},
  {label: 'Ekstra', cls: 'size-xl'},
] as const;

const memoryStorage: Record<string, string> = {};

export function safeGetStorage(key: string): string | null {
  try {
    const val = window.localStorage.getItem(key);
    if (val !== null) {
      memoryStorage[key] = val;
      return val;
    }
  } catch {
    // Sandbox / privacy mode fallback
  }
  return Object.prototype.hasOwnProperty.call(memoryStorage, key)
    ? memoryStorage[key]
    : null;
}

export function safeSetStorage(key: string, value: string): void {
  memoryStorage[key] = value;
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Sandbox / privacy mode fallback
  }
}

export function syncBookmarkToHash(bookmark: BookmarkPosition | null): void {
  try {
    if (!bookmark) {
      if (window.location.hash && window.location.hash.startsWith('#bm=')) {
        window.history.replaceState(
          null,
          '',
          window.location.pathname + window.location.search,
        );
      }
      return;
    }
    const encoded = encodeURIComponent(
      JSON.stringify({
        c: bookmark.chapterIndex,
        p: bookmark.paragraphIndex,
        s: bookmark.snippet,
      }),
    );
    window.history.replaceState(null, '', '#bm=' + encoded);
  } catch {
    // Ignore history API restrictions in embedded contexts
  }
}

export function readBookmarkFromHash(): BookmarkPosition | null {
  try {
    const hash = window.location.hash || '';
    if (!hash.startsWith('#bm=')) return null;
    const parsed = JSON.parse(decodeURIComponent(hash.slice(4)));
    if (
      parsed &&
      typeof parsed.c === 'number' &&
      typeof parsed.p === 'number'
    ) {
      return {
        chapterIndex: parsed.c,
        paragraphIndex: parsed.p,
        snippet: typeof parsed.s === 'string' ? parsed.s : '',
      };
    }
  } catch {
    // Ignore malformed hash
  }
  return null;
}

export function loadInitialReaderState(totalChapters: number): ReaderState {
  const defaultState: ReaderState = {
    currentChapterIndex: 0,
    completedChapters: [],
    theme: 'dark',
    fontSizeIndex: 1,
    fontFamily: 'serif',
    bookmark: null,
  };

  let merged: ReaderState = defaultState;
  const raw = safeGetStorage(STORAGE_KEY);
  if (raw) {
    try {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        merged = {...defaultState, ...parsed};
      }
    } catch {
      // Ignore corrupt JSON
    }
  }

  const hashBm = readBookmarkFromHash();
  if (!merged.bookmark && hashBm) {
    merged.bookmark = hashBm;
  }

  if (
    typeof merged.currentChapterIndex !== 'number' ||
    merged.currentChapterIndex < 0 ||
    merged.currentChapterIndex >= totalChapters
  ) {
    merged.currentChapterIndex = 0;
  }

  if (!Array.isArray(merged.completedChapters)) {
    merged.completedChapters = [];
  }

  if (
    merged.theme !== 'dark' &&
    merged.theme !== 'light' &&
    merged.theme !== 'sepia'
  ) {
    merged.theme = 'dark';
  }

  if (
    typeof merged.fontSizeIndex !== 'number' ||
    merged.fontSizeIndex < 0 ||
    merged.fontSizeIndex >= FONT_SIZES.length
  ) {
    merged.fontSizeIndex = 1;
  }

  if (merged.fontFamily !== 'serif' && merged.fontFamily !== 'sans') {
    merged.fontFamily = 'serif';
  }

  return merged;
}

export function persistReaderState(state: ReaderState): void {
  safeSetStorage(STORAGE_KEY, JSON.stringify(state));
  syncBookmarkToHash(state.bookmark);
}
