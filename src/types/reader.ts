export type ThemeMode = 'dark' | 'light' | 'sepia';
export type FontFamilyMode = 'serif' | 'sans';
export type CodexCategory = 'all' | 'tokoh' | 'peradaban';

export interface ChapterData {
  id: number;
  era: string;
  title: string;
  paragraphs: readonly string[];
}

export interface IndexedChapter extends ChapterData {
  index: number;
  wordCount: number;
  readMinutes: number;
  searchText: string;
}

export interface CodexEntry {
  category: 'tokoh' | 'peradaban';
  name: string;
  role: string;
  chapters: string;
  desc: string;
}

export interface BookmarkPosition {
  chapterIndex: number;
  paragraphIndex: number;
  snippet: string;
}

export interface ReaderState {
  currentChapterIndex: number;
  completedChapters: number[];
  theme: ThemeMode;
  fontSizeIndex: number;
  fontFamily: FontFamilyMode;
  bookmark: BookmarkPosition | null;
}

export interface FontSizeOption {
  label: string;
  cls: string;
}
