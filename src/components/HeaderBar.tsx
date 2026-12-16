import {memo, useEffect, useRef, type RefObject} from 'react';
import {Feather, Menu, Moon, Orbit, Sun} from 'lucide-react';
import type {FontFamilyMode, ThemeMode} from '../types/reader';
import {FONT_SIZES} from '../utils/storage';

interface HeaderBarProps {
  progressBarRef: RefObject<HTMLDivElement | null>;
  isSidebarOpen: boolean;
  onToggleSidebar: () => void;
  theme: ThemeMode;
  onChangeTheme: (theme: ThemeMode) => void;
  isTypoOpen: boolean;
  onToggleTypo: () => void;
  onCloseTypo: () => void;
  fontSizeIndex: number;
  onDecFont: () => void;
  onResetFont: () => void;
  onIncFont: () => void;
  fontFamily: FontFamilyMode;
  onChangeFontFamily: (family: FontFamilyMode) => void;
  onOpenCodex: () => void;
}

export const HeaderBar = memo(function HeaderBar({
  progressBarRef,
  isSidebarOpen,
  onToggleSidebar,
  theme,
  onChangeTheme,
  isTypoOpen,
  onToggleTypo,
  onCloseTypo,
  fontSizeIndex,
  onDecFont,
  onResetFont,
  onIncFont,
  fontFamily,
  onChangeFontFamily,
  onOpenCodex,
}: HeaderBarProps) {
  const typoRef = useRef<HTMLDivElement>(null);
  const typoBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isTypoOpen) return;
    const handleOutsideClick = (e: MouseEvent) => {
      const target = e.target as Node;
      if (
        typoRef.current &&
        !typoRef.current.contains(target) &&
        typoBtnRef.current &&
        !typoBtnRef.current.contains(target)
      ) {
        onCloseTypo();
      }
    };
    document.addEventListener('click', handleOutsideClick);
    return () => document.removeEventListener('click', handleOutsideClick);
  }, [isTypoOpen, onCloseTypo]);

  const currentSizeLabel = FONT_SIZES[fontSizeIndex]?.label ?? 'Normal';

  return (
    <>
      <div className="pointer-events-none fixed top-0 right-0 left-0 z-35 h-[3px]">
        <div
          ref={progressBarRef}
          className="h-full w-full origin-left will-change-transform"
          style={{
            backgroundColor: 'var(--accent)',
            transform: 'scaleX(0)',
          }}
        />
      </div>

      <header
        className="sticky top-0 z-30 flex h-14 w-full items-center justify-between gap-3 px-3 sm:px-6"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderBottom: '1px solid var(--border-subtle)',
        }}
      >
        <div className="flex min-w-0 flex-1 items-center gap-2.5">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleSidebar();
            }}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-transform duration-150 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 lg:hidden"
            style={{
              backgroundColor: 'var(--bg-card)',
              border: '1px solid var(--border-subtle)',
              color: 'var(--text-main)',
              outlineColor: 'var(--accent)',
            }}
            aria-label="Buka Daftar Bab"
            aria-expanded={isSidebarOpen}
          >
            <Menu size={18} strokeWidth={2.2} />
          </button>

          <h1 className="m-0 truncate text-[0.98rem] font-extrabold tracking-tight sm:text-[1.06rem]">
            Kronik Nibiru
          </h1>
        </div>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
          <div
            className="inline-flex shrink-0 items-center gap-1 rounded-full p-1"
            style={{
              backgroundColor: 'var(--bg-card)',
              border: '1px solid var(--border-subtle)',
            }}
            role="group"
            aria-label="Pilihan Tema Tampilan"
          >
            {(
              [
                {id: 'light', label: 'Mode Terang', Icon: Sun},
                {id: 'sepia', label: 'Mode Sepia', Icon: Feather},
                {id: 'dark', label: 'Mode Gelap', Icon: Moon},
              ] as const
            ).map(({id, label, Icon}) => {
              const active = theme === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => onChangeTheme(id)}
                  title={label}
                  aria-label={label}
                  aria-pressed={active}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full transition-transform duration-150 active:scale-90 focus-visible:outline-2"
                  style={{
                    backgroundColor: active ? 'var(--accent)' : 'transparent',
                    color: active
                      ? 'var(--accent-contrast)'
                      : 'var(--text-muted)',
                    boxShadow: active
                      ? '0 2px 8px rgba(0, 0, 0, 0.25)'
                      : 'none',
                    outlineColor: 'var(--accent)',
                  }}
                >
                  <Icon size={15} strokeWidth={2} />
                </button>
              );
            })}
          </div>

          <button
            ref={typoBtnRef}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleTypo();
            }}
            title="Ukuran & Jenis Huruf"
            aria-label="Ukuran dan Jenis Huruf"
            aria-expanded={isTypoOpen}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xs font-extrabold transition-transform duration-150 active:scale-95 focus-visible:outline-2"
            style={{
              backgroundColor: 'var(--bg-card)',
              border: `1px solid ${isTypoOpen ? 'var(--accent)' : 'var(--border-subtle)'}`,
              color: 'var(--accent)',
              outlineColor: 'var(--accent)',
            }}
          >
            Aa
          </button>

          <button
            type="button"
            onClick={onOpenCodex}
            title="Ensiklopedia Kosmik"
            aria-label="Buka Ensiklopedia Kosmik"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-transform duration-150 active:scale-95 focus-visible:outline-2"
            style={{
              backgroundColor: 'var(--bg-card)',
              border: '1px solid var(--border-subtle)',
              color: 'var(--accent)',
              outlineColor: 'var(--accent)',
            }}
          >
            <Orbit size={17} strokeWidth={2} />
          </button>
        </div>
      </header>

      {isTypoOpen && (
        <div
          ref={typoRef}
          role="dialog"
          aria-label="Pengaturan Tipografi"
          className="fixed top-[62px] right-4 z-60 w-[290px] max-w-[calc(100vw-32px)] rounded-[18px] p-4"
          style={{
            backgroundColor: 'var(--bg-surface)',
            border: '1px solid var(--border-subtle)',
            boxShadow: 'var(--shadow-elevated)',
          }}
        >
          <div className="mb-3.5">
            <span
              className="mb-2 block text-[0.72rem] font-bold"
              style={{color: 'var(--text-muted)'}}
            >
              Ukuran Huruf Bacaan
            </span>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={onDecFont}
                disabled={fontSizeIndex <= 0}
                className="flex-1 rounded-xl px-2.5 py-2 text-center text-xs font-bold transition-opacity disabled:pointer-events-none disabled:opacity-40"
                style={{
                  backgroundColor: 'var(--bg-card)',
                  border: '1px solid var(--border-subtle)',
                }}
              >
                A-
              </button>
              <button
                type="button"
                onClick={onResetFont}
                className="flex-1 rounded-xl px-2.5 py-2 text-center text-xs font-bold"
                style={{
                  backgroundColor: 'var(--bg-card)',
                  border: '1px solid var(--border-subtle)',
                }}
              >
                {currentSizeLabel}
              </button>
              <button
                type="button"
                onClick={onIncFont}
                disabled={fontSizeIndex >= FONT_SIZES.length - 1}
                className="flex-1 rounded-xl px-2.5 py-2 text-center text-xs font-bold transition-opacity disabled:pointer-events-none disabled:opacity-40"
                style={{
                  backgroundColor: 'var(--bg-card)',
                  border: '1px solid var(--border-subtle)',
                }}
              >
                A+
              </button>
            </div>
          </div>

          <div>
            <span
              className="mb-2 block text-[0.72rem] font-bold"
              style={{color: 'var(--text-muted)'}}
            >
              Gaya Tipografi
            </span>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => onChangeFontFamily('serif')}
                className="flex-1 rounded-xl px-2.5 py-2 text-center text-xs font-bold"
                style={{
                  fontFamily: 'var(--font-serif)',
                  backgroundColor:
                    fontFamily === 'serif'
                      ? 'var(--accent-soft)'
                      : 'var(--bg-card)',
                  border: `1px solid ${
                    fontFamily === 'serif'
                      ? 'var(--accent)'
                      : 'var(--border-subtle)'
                  }`,
                  color:
                    fontFamily === 'serif'
                      ? 'var(--accent)'
                      : 'var(--text-main)',
                }}
              >
                Serif Sastra
              </button>
              <button
                type="button"
                onClick={() => onChangeFontFamily('sans')}
                className="flex-1 rounded-xl px-2.5 py-2 text-center text-xs font-bold"
                style={{
                  fontFamily: 'var(--font-sans)',
                  backgroundColor:
                    fontFamily === 'sans'
                      ? 'var(--accent-soft)'
                      : 'var(--bg-card)',
                  border: `1px solid ${
                    fontFamily === 'sans'
                      ? 'var(--accent)'
                      : 'var(--border-subtle)'
                  }`,
                  color:
                    fontFamily === 'sans'
                      ? 'var(--accent)'
                      : 'var(--text-main)',
                }}
              >
                Sans Modern
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
});
