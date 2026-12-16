import {memo} from 'react';
import {Bookmark, Clock, Share2, Volume2} from 'lucide-react';
import type {
  BookmarkPosition,
  FontFamilyMode,
  IndexedChapter,
} from '../types/reader';
import {FONT_SIZES} from '../utils/storage';

const CREATED_YEAR = 2026;

interface ParagraphBlockProps {
  text: string;
  index: number;
  isBookmarked: boolean;
  isSpeaking: boolean;
  isFlashing: boolean;
  onToggleBookmark: (paragraphIndex: number) => void;
  onShareQuote: (paragraphIndex: number) => void;
}

const ParagraphBlock = memo(function ParagraphBlock({
  text,
  index,
  isBookmarked,
  isSpeaking,
  isFlashing,
  onToggleBookmark,
  onShareQuote,
}: ParagraphBlockProps) {
  const trimmed = text.trim();
  const isQuote = trimmed.startsWith('“') && trimmed.endsWith('”');

  return (
    <div
      id={`story-para-${index}`}
      className={`group relative mb-5 scroll-mt-20 rounded-[15px] pr-20 pl-3.5 transition-colors duration-200 ${
        isBookmarked ? 'pt-8 pb-3.5' : 'py-2.5'
      } ${isFlashing ? 'bookmark-flash' : ''}`}
      style={{
        backgroundColor:
          isBookmarked || isSpeaking ? 'var(--accent-soft)' : 'transparent',
        border: `1px solid ${
          isBookmarked || isSpeaking ? 'var(--accent)' : 'transparent'
        }`,
      }}
    >
      {isBookmarked && (
        <div
          className="absolute top-0 left-3.5 inline-flex -translate-y-1/2 items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[0.68rem] font-extrabold shadow-md"
          style={{
            fontFamily: 'var(--font-sans)',
            backgroundColor: 'var(--accent)',
            color: 'var(--accent-contrast)',
          }}
        >
          <Bookmark size={11} fill="currentColor" />
          <span>Batas Bacaan Tersimpan</span>
        </div>
      )}

      <div className="absolute top-2 right-2 flex items-center gap-1">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onShareQuote(index);
          }}
          aria-label="Bagikan atau salin kartu kutipan paragraf ini"
          title="Bagikan sebagai kartu kutipan"
          className="inline-flex h-8 w-8 items-center justify-center rounded-[10px] opacity-60 transition-opacity duration-150 group-hover:opacity-100 hover:bg-[var(--accent-soft)] hover:text-[var(--accent)] focus-visible:opacity-100 focus-visible:outline-2"
          style={{
            color: 'var(--text-muted)',
            outlineColor: 'var(--accent)',
          }}
        >
          <Share2 size={14} strokeWidth={2} />
        </button>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleBookmark(index);
          }}
          aria-label="Tandai baris ini"
          title={
            isBookmarked
              ? 'Hapus batas bacaan di baris ini'
              : 'Tandai baris ini'
          }
          className={`inline-flex h-8 w-8 items-center justify-center rounded-[10px] transition-opacity duration-150 focus-visible:opacity-100 focus-visible:outline-2 ${
            isBookmarked
              ? 'opacity-100'
              : 'opacity-60 group-hover:opacity-100'
          }`}
          style={{
            backgroundColor: isBookmarked ? 'var(--bg-surface)' : 'transparent',
            border: isBookmarked
              ? '1px solid var(--accent)'
              : '1px solid transparent',
            color: isBookmarked ? 'var(--accent)' : 'var(--text-muted)',
            outlineColor: 'var(--accent)',
          }}
        >
          <Bookmark
            size={15}
            fill={isBookmarked ? 'currentColor' : 'none'}
            strokeWidth={2}
          />
        </button>
      </div>

      <p
        className={`m-0 leading-[1.9] ${
          isQuote ? 'rounded-xl px-4 py-3 italic' : ''
        }`}
        style={{
          color: 'var(--text-main)',
          backgroundColor: isQuote ? 'var(--accent-soft)' : undefined,
          border: isQuote ? '1px solid var(--border-subtle)' : undefined,
        }}
      >
        {trimmed}
      </p>
    </div>
  );
});

interface ReaderContentProps {
  chapter: IndexedChapter;
  totalChapters: number;
  prevChapter: IndexedChapter | null;
  nextChapter: IndexedChapter | null;
  isCompleted: boolean;
  onToggleComplete: () => void;
  fontSizeIndex: number;
  fontFamily: FontFamilyMode;
  bookmark: BookmarkPosition | null;
  bookmarkChapterId: number | null;
  flashingParagraphIndex: number | null;
  onToggleParagraphBookmark: (paragraphIndex: number) => void;
  onShareQuote: (paragraphIndex: number) => void;
  onJumpToBookmark: () => void;
  onClearBookmark: () => void;
  onSelectChapter: (index: number) => void;
  ttsIsSpeaking: boolean;
  ttsIsPaused: boolean;
  ttsActiveParagraphIndex: number | null;
  ttsStatusText: string;
  onPlaySpeech: () => void;
  onPauseSpeech: () => void;
  onStopSpeech: () => void;
}

export const ReaderContent = memo(function ReaderContent({
  chapter,
  totalChapters,
  prevChapter,
  nextChapter,
  isCompleted,
  onToggleComplete,
  fontSizeIndex,
  fontFamily,
  bookmark,
  bookmarkChapterId,
  flashingParagraphIndex,
  onToggleParagraphBookmark,
  onShareQuote,
  onJumpToBookmark,
  onClearBookmark,
  onSelectChapter,
  ttsIsSpeaking,
  ttsIsPaused,
  ttsActiveParagraphIndex,
  ttsStatusText,
  onPlaySpeech,
  onPauseSpeech,
  onStopSpeech,
}: ReaderContentProps) {
  const sizeClass =
    fontSizeIndex === 0
      ? 'story-size-sm'
      : fontSizeIndex === 2
        ? 'story-size-lg'
        : fontSizeIndex === 3
          ? 'story-size-xl'
          : 'story-size-md';

  const fontClass =
    fontFamily === 'sans' ? 'font-sans-reader' : 'font-serif-reader';

  const currentYear = new Date().getFullYear();
  const yearRange =
    currentYear > CREATED_YEAR
      ? `${CREATED_YEAR} – ${currentYear}`
      : `${CREATED_YEAR}`;

  void FONT_SIZES;

  return (
    <main className="min-w-0 flex-1 px-4 pt-6 pb-16 sm:px-8 sm:pt-9 sm:pb-20 lg:px-13 lg:pt-11 lg:pb-20">
      <article className="mx-auto max-w-[740px]">
        {/* Metadata Bar */}
        <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2.5">
          <div
            className="flex flex-wrap items-center gap-2 text-xs font-medium"
            style={{color: 'var(--text-muted)'}}
          >
            <span className="font-bold" style={{color: 'var(--accent)'}}>
              {chapter.era}
            </span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">
              Bab {chapter.id} dari {totalChapters}
            </span>
          </div>

          <div
            className="flex flex-wrap items-center gap-2.5 text-xs"
            style={{color: 'var(--text-muted)'}}
          >
            <span className="inline-flex items-center gap-1.5 tabular-nums">
              <Clock size={14} style={{color: 'var(--accent)'}} />
              <span>
                ~{chapter.readMinutes} menit baca ({chapter.wordCount} kata)
              </span>
            </span>

            <button
              type="button"
              onClick={onToggleComplete}
              className="inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold whitespace-nowrap transition-colors duration-150"
              style={{
                backgroundColor: isCompleted
                  ? 'var(--success-soft)'
                  : 'var(--bg-card)',
                border: `1px solid ${
                  isCompleted ? 'var(--success)' : 'var(--border-subtle)'
                }`,
                color: isCompleted ? 'var(--success)' : 'var(--text-main)',
              }}
            >
              <span>{isCompleted ? '✓' : '○'}</span>
              <span>{isCompleted ? 'Selesai Dibaca' : 'Tandai Selesai'}</span>
            </button>
          </div>
        </div>

        {/* Judul Bab */}
        <h2
          className="headline-balance mt-0 mb-4.5 text-[1.65rem] font-bold leading-tight tracking-tight sm:text-[2.25rem]"
          style={{fontFamily: 'var(--font-serif)'}}
        >
          Bab {chapter.id} — {chapter.title}
        </h2>

        {/* Bilah Kontrol Pembaca: Audio Narasi & Lompat Cepat Batas Baca */}
        <div
          className="mb-4.5 flex flex-wrap items-center justify-between gap-2.5 rounded-[18px] px-3.5 py-3"
          style={{
            backgroundColor: 'var(--bg-surface)',
            border: '1px solid var(--border-subtle)',
          }}
        >
          <div className="flex min-w-0 items-center gap-2.5">
            <div
              className="inline-flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-[11px]"
              style={{
                backgroundColor: 'var(--accent-soft)',
                border: '1px solid var(--accent)',
                color: 'var(--accent)',
              }}
            >
              <Volume2 size={16} />
            </div>
            <div>
              <p className="m-0 text-xs font-extrabold">
                Narasi Suara Indonesia
              </p>
              <p
                className="m-0 mt-0.5 text-[0.7rem]"
                style={{color: 'var(--text-muted)'}}
              >
                {ttsStatusText}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {bookmark && bookmarkChapterId !== null && (
              <button
                type="button"
                onClick={onJumpToBookmark}
                title="Lompat ke batas bacaan tersimpan"
                className="inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold whitespace-nowrap transition-transform duration-150 active:scale-95"
                style={{
                  backgroundColor: 'var(--accent-soft)',
                  border: '1px solid var(--accent)',
                  color: 'var(--accent)',
                }}
              >
                <Bookmark size={13} fill="currentColor" />
                <span className="tabular-nums">
                  Lanjut Batas Baca: Bab {bookmarkChapterId} · P.
                  {bookmark.paragraphIndex + 1}
                </span>
              </button>
            )}

            {(!ttsIsSpeaking || ttsIsPaused) && (
              <button
                type="button"
                onClick={onPlaySpeech}
                className="inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold whitespace-nowrap transition-transform duration-150 active:scale-95"
                style={{
                  backgroundColor: 'var(--accent)',
                  color: 'var(--accent-contrast)',
                }}
              >
                <span>▶</span>
                <span>{ttsIsPaused ? 'Lanjut' : 'Dengarkan'}</span>
              </button>
            )}

            {ttsIsSpeaking && !ttsIsPaused && (
              <button
                type="button"
                onClick={onPauseSpeech}
                className="inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold whitespace-nowrap transition-transform duration-150 active:scale-95"
                style={{
                  backgroundColor: 'var(--bg-card)',
                  border: '1px solid var(--border-subtle)',
                  color: 'var(--text-main)',
                }}
              >
                ⏸ Jeda
              </button>
            )}

            {ttsIsSpeaking && (
              <button
                type="button"
                onClick={onStopSpeech}
                className="inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold whitespace-nowrap transition-transform duration-150 active:scale-95"
                style={{
                  backgroundColor: 'var(--bg-card)',
                  border: '1px solid var(--border-subtle)',
                  color: '#f43f5e',
                }}
              >
                ⏹ Hentikan
              </button>
            )}
          </div>
        </div>

        {/* Banner Ringkas Resume Penanda Batas Baca */}
        {bookmark && bookmarkChapterId !== null && (
          <div
            className="mb-4.5 flex flex-wrap items-center justify-between gap-2.5 rounded-2xl px-3.5 py-3"
            style={{
              backgroundColor: 'var(--accent-soft)',
              border: '1px solid var(--accent)',
            }}
          >
            <div className="min-w-0 flex-1 basis-[220px]">
              <div
                className="mb-0.5 flex items-center gap-1.5 text-xs font-extrabold tabular-nums"
                style={{color: 'var(--accent)'}}
              >
                <Bookmark size={13} fill="currentColor" />
                <span>
                  Terakhir dibaca: Bab {bookmarkChapterId} · Paragraf{' '}
                  {bookmark.paragraphIndex + 1}
                </span>
              </div>
              <p
                className="m-0 truncate text-xs italic"
                style={{color: 'var(--text-muted)'}}
              >
                “{bookmark.snippet}”
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-1.5">
              <button
                type="button"
                onClick={onJumpToBookmark}
                className="rounded-xl px-3 py-1.5 text-xs font-bold whitespace-nowrap transition-transform duration-150 active:scale-95"
                style={{
                  backgroundColor: 'var(--accent)',
                  color: 'var(--accent-contrast)',
                }}
              >
                Lompat ke Baris
              </button>
              <button
                type="button"
                onClick={onClearBookmark}
                className="rounded-xl px-3 py-1.5 text-xs font-bold whitespace-nowrap transition-transform duration-150 active:scale-95"
                style={{
                  backgroundColor: 'var(--bg-card)',
                  border: '1px solid var(--border-subtle)',
                  color: 'var(--text-main)',
                }}
              >
                Hapus Tanda
              </button>
            </div>
          </div>
        )}

        {/* Petunjuk Penanda Baris & Kartu Kutipan */}
        <div
          className="mb-4.5 flex items-center gap-2 text-xs"
          style={{color: 'var(--text-muted)'}}
        >
          <Bookmark
            size={14}
            className="shrink-0"
            style={{color: 'var(--accent)'}}
          />
          <span>
            Klik ikon pita untuk menandai batas bacaan, atau ikon bagikan untuk
            membuat kartu kutipan gambar.
          </span>
        </div>

        {/* Isi Paragraf Cerita */}
        <div className={`${fontClass} ${sizeClass}`}>
          {chapter.paragraphs.map((paragraph, idx) => {
            const isBookmarked =
              bookmark !== null &&
              bookmark.chapterIndex === chapter.index &&
              bookmark.paragraphIndex === idx;
            const isSpeaking = ttsActiveParagraphIndex === idx;
            const isFlashing = flashingParagraphIndex === idx;

            return (
              <ParagraphBlock
                key={`${chapter.id}-${idx}`}
                text={paragraph}
                index={idx}
                isBookmarked={isBookmarked}
                isSpeaking={isSpeaking}
                isFlashing={isFlashing}
                onToggleBookmark={onToggleParagraphBookmark}
                onShareQuote={onShareQuote}
              />
            );
          })}
        </div>

        {/* Ornamen Akhir Bab */}
        <div
          aria-hidden="true"
          className="my-9 flex items-center gap-3.5 text-xs tracking-[0.35em] opacity-65"
          style={{color: 'var(--accent)'}}
        >
          <span
            className="h-px flex-1"
            style={{backgroundColor: 'var(--border-subtle)'}}
          />
          <span>✦ ✦ ✦</span>
          <span
            className="h-px flex-1"
            style={{backgroundColor: 'var(--border-subtle)'}}
          />
        </div>

        {/* Navigasi Bab Sebelumnya & Selanjutnya */}
        <nav
          aria-label="Navigasi Antar Bab"
          className="grid grid-cols-1 gap-3 sm:grid-cols-2"
        >
          <button
            type="button"
            disabled={!prevChapter}
            onClick={() => prevChapter && onSelectChapter(prevChapter.index)}
            className="rounded-[18px] p-4 text-left transition-colors duration-150 disabled:pointer-events-none disabled:opacity-40"
            style={{
              backgroundColor: 'var(--bg-surface)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            <span
              className="mb-1 block text-[0.7rem] font-bold tracking-wide"
              style={{color: 'var(--text-muted)'}}
            >
              ← Bab Sebelumnya
            </span>
            <span className="block truncate text-sm font-bold">
              {prevChapter
                ? `Bab ${prevChapter.id}: ${prevChapter.title}`
                : 'Awal Kronik'}
            </span>
          </button>

          <button
            type="button"
            disabled={!nextChapter}
            onClick={() => nextChapter && onSelectChapter(nextChapter.index)}
            className="rounded-[18px] p-4 text-left transition-colors duration-150 disabled:pointer-events-none disabled:opacity-40 sm:text-right"
            style={{
              backgroundColor: 'var(--bg-surface)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            <span
              className="mb-1 block text-[0.7rem] font-bold tracking-wide"
              style={{color: 'var(--text-muted)'}}
            >
              Bab Selanjutnya →
            </span>
            <span className="block truncate text-sm font-bold">
              {nextChapter
                ? `Bab ${nextChapter.id}: ${nextChapter.title}`
                : 'Akhir Kronik'}
            </span>
          </button>
        </nav>

        {/* Footer Dinamis & Kredit Penulis */}
        <footer
          className="mt-10 flex flex-col items-center justify-between gap-2 pt-6 text-center text-xs sm:flex-row sm:text-left"
          style={{
            borderTop: '1px solid var(--border-subtle)',
            color: 'var(--text-muted)',
          }}
        >
          <span className="tabular-nums">
            © {yearRange} Kronik Nibiru &amp; Asal-Usul Manusia
          </span>
          <span>
            Ditulis oleh{' '}
            <a
              href="https://ariftirtana.my.id"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold underline decoration-transparent underline-offset-4 transition-colors hover:decoration-current"
              style={{color: 'var(--accent)'}}
            >
              Arif Tirtana
            </a>
          </span>
        </footer>
      </article>
    </main>
  );
});
