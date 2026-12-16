import {memo, useDeferredValue, useMemo, useRef} from 'react';
import {Bookmark, Feather, Moon, Search, Sun, X} from 'lucide-react';
import type {BookmarkPosition, IndexedChapter, ThemeMode} from '../types/reader';

interface ChapterSidebarProps {
  chapters: readonly IndexedChapter[];
  currentChapterIndex: number;
  completedChapters: readonly number[];
  bookmark: BookmarkPosition | null;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onSelectChapter: (index: number) => void;
  onResetProgress: () => void;
  theme: ThemeMode;
  onChangeTheme: (theme: ThemeMode) => void;
  isOpen: boolean;
  onClose: () => void;
}

export const ChapterSidebar = memo(function ChapterSidebar({
  chapters,
  currentChapterIndex,
  completedChapters,
  bookmark,
  searchQuery,
  onSearchChange,
  onSelectChapter,
  onResetProgress,
  theme,
  onChangeTheme,
  isOpen,
  onClose,
}: ChapterSidebarProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const deferredQuery = useDeferredValue(searchQuery);

  const completedSet = useMemo(
    () => new Set(completedChapters),
    [completedChapters],
  );

  const eraGroups = useMemo(() => {
    const q = deferredQuery.trim().toLowerCase();
    const filtered = q
      ? chapters.filter((ch) => ch.searchText.includes(q))
      : chapters;

    const groups: Array<{era: string; items: IndexedChapter[]}> = [];
    const map = new Map<string, IndexedChapter[]>();

    for (const ch of filtered) {
      let arr = map.get(ch.era);
      if (!arr) {
        arr = [];
        map.set(ch.era, arr);
        groups.push({era: ch.era, items: arr});
      }
      arr.push(ch);
    }

    return groups;
  }, [chapters, deferredQuery]);

  const pct = Math.round((completedChapters.length / chapters.length) * 100);

  return (
    <>
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/60 lg:hidden"
          aria-hidden="true"
        />
      )}

      <aside
        aria-label="Navigasi Daftar Bab & Pengaturan"
        className={`fixed top-0 bottom-0 left-0 z-50 flex w-[300px] max-w-[86vw] flex-col transition-transform duration-200 ease-out lg:sticky lg:top-14 lg:z-20 lg:h-[calc(100vh-56px)] lg:w-[310px] lg:max-w-none lg:shrink-0 lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-[105%]'
        }`}
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderRight: '1px solid var(--border-subtle)',
        }}
      >
        <div
          className="flex items-center justify-between px-3.5 py-3 lg:hidden"
          style={{borderBottom: '1px solid var(--border-subtle)'}}
        >
          <span className="text-sm font-extrabold">
            Daftar {chapters.length} Bab Kronik
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup Menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full"
            style={{
              backgroundColor: 'var(--bg-card)',
              border: '1px solid var(--border-subtle)',
              color: 'var(--text-main)',
            }}
          >
            <X size={16} strokeWidth={2.2} />
          </button>
        </div>

        <div
          className="px-3.5 py-3"
          style={{borderBottom: '1px solid var(--border-subtle)'}}
        >
          <div className="relative flex items-center">
            <Search
              size={15}
              className="pointer-events-none absolute left-3"
              style={{color: 'var(--text-muted)'}}
            />
            <input
              ref={inputRef}
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Cari bab atau tokoh (Enki, Ninurta, Igigi)..."
              className="w-full rounded-xl py-2 pr-8 pl-8.5 text-xs outline-none transition-colors"
              style={{
                backgroundColor: 'var(--bg-card)',
                border: '1px solid var(--border-subtle)',
                color: 'var(--text-main)',
              }}
            />
            {searchQuery.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  onSearchChange('');
                  inputRef.current?.focus();
                }}
                aria-label="Hapus pencarian"
                className="absolute right-2 inline-flex h-5 w-5 items-center justify-center rounded-full text-xs font-bold"
                style={{color: 'var(--text-muted)'}}
              >
                ✕
              </button>
            )}
          </div>

          <div
            className="mt-2.5 flex items-center justify-between text-[0.72rem]"
            style={{color: 'var(--text-muted)'}}
          >
            <span>Progres Selesai</span>
            <span
              className="font-extrabold tabular-nums"
              style={{color: 'var(--accent)'}}
            >
              {completedChapters.length} / {chapters.length} Bab ({pct}%)
            </span>
          </div>
          <div
            className="mt-1.5 h-[5px] w-full overflow-hidden rounded-full"
            style={{backgroundColor: 'var(--border-subtle)'}}
          >
            <div
              className="h-full w-full origin-left transition-transform duration-200"
              style={{
                backgroundColor: 'var(--accent)',
                transform: `scaleX(${pct / 100})`,
              }}
            />
          </div>
        </div>

        <nav
          aria-label="Daftar Bab per Era"
          className="flex flex-1 flex-col gap-4.5 overflow-y-auto p-3"
        >
          {eraGroups.length === 0 ? (
            <div
              className="px-3 py-7 text-center text-xs"
              style={{color: 'var(--text-muted)'}}
            >
              Tidak ada bab yang cocok dengan &ldquo;
              <strong style={{color: 'var(--accent)'}}>
                {deferredQuery}
              </strong>
              &rdquo;.
            </div>
          ) : (
            eraGroups.map((group) => (
              <div key={group.era}>
                <div
                  className="mb-1.5 px-2 text-[0.72rem] font-bold tracking-wide"
                  style={{color: 'var(--accent)'}}
                >
                  {group.era}
                </div>
                <div className="flex flex-col gap-1">
                  {group.items.map((ch) => {
                    const isActive = ch.index === currentChapterIndex;
                    const isDone = completedSet.has(ch.id);
                    const hasBm =
                      bookmark !== null && bookmark.chapterIndex === ch.index;

                    return (
                      <button
                        key={ch.id}
                        type="button"
                        onClick={() => {
                          onSelectChapter(ch.index);
                          onClose();
                        }}
                        className="flex w-full items-start gap-2.5 rounded-[13px] px-2.5 py-2.5 text-left transition-colors duration-150 focus-visible:outline-2"
                        style={{
                          backgroundColor: isActive
                            ? 'var(--accent-soft)'
                            : 'transparent',
                          border: `1px solid ${
                            isActive ? 'var(--accent)' : 'transparent'
                          }`,
                          color: isActive ? 'var(--accent)' : 'var(--text-main)',
                          fontWeight: isActive ? 700 : 500,
                          outlineColor: 'var(--accent)',
                        }}
                      >
                        <span
                          className="mt-0.5 inline-flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-full text-[0.68rem] font-extrabold tabular-nums"
                          style={{
                            backgroundColor: isDone
                              ? 'var(--success-soft)'
                              : 'transparent',
                            border: `1px solid ${
                              isDone
                                ? 'var(--success)'
                                : isActive
                                  ? 'var(--accent)'
                                  : 'var(--border-subtle)'
                            }`,
                            color: isDone
                              ? 'var(--success)'
                              : isActive
                                ? 'var(--accent)'
                                : 'var(--text-muted)',
                          }}
                        >
                          {isDone ? '✓' : ch.id}
                        </span>

                        <span className="min-w-0 flex-1 text-[0.79rem] leading-snug">
                          {ch.title}
                        </span>

                        {hasBm && (
                          <span
                            className="mt-0.5 shrink-0"
                            title="Batas bacaan tersimpan"
                            style={{color: 'var(--accent)'}}
                          >
                            <Bookmark size={13} fill="currentColor" />
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))
          )}
        </nav>

        {/* Pengaturan Tema Bacaan di dalam Menu / Sidebar */}
        <div
          className="px-3.5 py-2.5"
          style={{borderTop: '1px solid var(--border-subtle)'}}
        >
          <span
            className="mb-1.5 block text-[0.68rem] font-bold"
            style={{color: 'var(--text-muted)'}}
          >
            Tema Tampilan
          </span>
          <div
            className="grid grid-cols-3 gap-1 rounded-xl p-1"
            role="group"
            aria-label="Pilihan Tema Tampilan"
            style={{
              backgroundColor: 'var(--bg-card)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            {(
              [
                {id: 'light', label: 'Terang', Icon: Sun},
                {id: 'sepia', label: 'Sepia', Icon: Feather},
                {id: 'dark', label: 'Gelap', Icon: Moon},
              ] as const
            ).map(({id, label, Icon}) => {
              const active = theme === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => onChangeTheme(id)}
                  aria-pressed={active}
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg py-1.5 text-[0.72rem] font-bold whitespace-nowrap transition-colors duration-150 focus-visible:outline-2"
                  style={{
                    backgroundColor: active ? 'var(--accent)' : 'transparent',
                    color: active
                      ? 'var(--accent-contrast)'
                      : 'var(--text-muted)',
                    outlineColor: 'var(--accent)',
                  }}
                >
                  <Icon size={13} strokeWidth={2} />
                  <span>{label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div
          className="flex items-center justify-between px-3.5 py-2.5 text-[0.72rem]"
          style={{
            borderTop: '1px solid var(--border-subtle)',
            color: 'var(--text-muted)',
          }}
        >
          <span>4 Era · {chapters.length} Bab Utuh</span>
          <button
            type="button"
            onClick={onResetProgress}
            className="font-semibold underline underline-offset-2 transition-colors hover:text-[var(--accent)]"
          >
            Reset Progres
          </button>
        </div>
      </aside>
    </>
  );
});
