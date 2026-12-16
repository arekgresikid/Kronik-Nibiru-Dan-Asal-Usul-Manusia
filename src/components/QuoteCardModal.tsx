import {memo, useCallback, useEffect, useRef, useState} from 'react';
import {Check, Copy, Download, Share2, X} from 'lucide-react';
import type {IndexedChapter, ThemeMode} from '../types/reader';
import {
  QUOTE_CARD_PALETTES,
  canvasToPngBlob,
  renderQuoteCardToCanvas,
  type QuoteCardTheme,
} from '../utils/quoteCardRenderer';

interface QuoteCardModalProps {
  chapter: IndexedChapter;
  paragraphIndex: number;
  appTheme: ThemeMode;
  onNotify: (message: string) => void;
  onClose: () => void;
}

function mapAppThemeToCardTheme(theme: ThemeMode): QuoteCardTheme {
  if (theme === 'sepia') return 'sepia';
  if (theme === 'light') return 'ivory';
  return 'obsidian';
}

export const QuoteCardModal = memo(function QuoteCardModal({
  chapter,
  paragraphIndex,
  appTheme,
  onNotify,
  onClose,
}: QuoteCardModalProps) {
  const [cardTheme, setCardTheme] = useState<QuoteCardTheme>(() =>
    mapAppThemeToCardTheme(appTheme),
  );
  const [copiedText, setCopiedText] = useState(false);
  const [copiedImage, setCopiedImage] = useState(false);
  const [isBusy, setIsBusy] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const paragraphText = chapter.paragraphs[paragraphIndex] ?? '';

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !paragraphText) return;
    let cancelled = false;

    renderQuoteCardToCanvas(canvas, {
      text: paragraphText,
      chapterId: chapter.id,
      chapterTitle: chapter.title,
      era: chapter.era,
      paragraphIndex,
      theme: cardTheme,
    }).then(() => {
      if (cancelled) return;
    });

    return () => {
      cancelled = true;
    };
  }, [cardTheme, chapter.era, chapter.id, chapter.title, paragraphIndex, paragraphText]);

  const handleCopyText = useCallback(async () => {
    const formatted = `“${paragraphText.trim()}”\n\n— Kronik Nibiru & Asal-Usul Manusia (Bab ${chapter.id}: ${chapter.title}, Paragraf ${paragraphIndex + 1}) · Ditulis oleh Arif Tirtana (https://ariftirtana.my.id)`;
    try {
      await navigator.clipboard.writeText(formatted);
      setCopiedText(true);
      onNotify('Teks kutipan berhasil disalin');
      window.setTimeout(() => setCopiedText(false), 1800);
    } catch {
      onNotify('Gagal menyalin teks ke papan klip');
    }
  }, [chapter.id, chapter.title, onNotify, paragraphIndex, paragraphText]);

  const handleDownloadImage = useCallback(async () => {
    const canvas = canvasRef.current;
    if (!canvas || isBusy) return;
    setIsBusy(true);
    try {
      const blob = await canvasToPngBlob(canvas);
      if (!blob) {
        onNotify('Gagal membuat gambar kartu');
        return;
      }
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `kronik-nibiru-bab-${chapter.id}-p${paragraphIndex + 1}.png`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      onNotify('Kartu kutipan berhasil diunduh');
    } finally {
      setIsBusy(false);
    }
  }, [chapter.id, isBusy, onNotify, paragraphIndex]);

  const handleCopyImage = useCallback(async () => {
    const canvas = canvasRef.current;
    if (!canvas || isBusy) return;
    setIsBusy(true);
    try {
      const blob = await canvasToPngBlob(canvas);
      if (!blob) {
        onNotify('Gagal membuat gambar kartu');
        return;
      }
      if (
        typeof ClipboardItem !== 'undefined' &&
        navigator.clipboard &&
        typeof navigator.clipboard.write === 'function'
      ) {
        await navigator.clipboard.write([
          new ClipboardItem({'image/png': blob}),
        ]);
        setCopiedImage(true);
        onNotify('Kartu gambar disalin ke papan klip');
        window.setTimeout(() => setCopiedImage(false), 1800);
      } else {
        onNotify('Browser tidak mendukung salin gambar; gunakan Unduh PNG');
      }
    } catch {
      onNotify('Izin salin gambar dibatasi; silakan gunakan Unduh PNG');
    } finally {
      setIsBusy(false);
    }
  }, [isBusy, onNotify]);

  const handleShare = useCallback(async () => {
    const canvas = canvasRef.current;
    if (!canvas || isBusy) return;
    setIsBusy(true);
    try {
      const shareText = `“${paragraphText.trim()}” — Kronik Nibiru (Bab ${chapter.id}) oleh Arif Tirtana (https://ariftirtana.my.id)`;
      const blob = await canvasToPngBlob(canvas);

      if (typeof navigator.share === 'function') {
        if (blob) {
          const file = new File(
            [blob],
            `kronik-nibiru-bab-${chapter.id}-p${paragraphIndex + 1}.png`,
            {type: 'image/png'},
          );
          if (
            typeof navigator.canShare === 'function' &&
            navigator.canShare({files: [file]})
          ) {
            await navigator.share({
              title: `Kronik Nibiru — Bab ${chapter.id}`,
              text: shareText,
              files: [file],
            });
            onNotify('Kartu kutipan berhasil dibagikan');
            return;
          }
        }

        await navigator.share({
          title: `Kronik Nibiru — Bab ${chapter.id}`,
          text: shareText,
          url: 'https://ariftirtana.my.id',
        });
        onNotify('Kutipan berhasil dibagikan');
      } else {
        await navigator.clipboard.writeText(shareText);
        onNotify('Web Share tidak tersedia; teks kutipan disalin');
      }
    } catch (err) {
      if (err instanceof Error && err.name === 'AbortError') {
        return;
      }
      onNotify('Gagal membagikan kartu; silakan salin atau unduh PNG');
    } finally {
      setIsBusy(false);
    }
  }, [chapter.id, isBusy, onNotify, paragraphIndex, paragraphText]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="quote-card-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-70 flex items-center justify-center bg-black/72 p-3.5"
    >
      <div
        className="flex max-h-[92vh] w-full max-w-[680px] flex-col overflow-hidden rounded-3xl"
        style={{
          backgroundColor: 'var(--bg-surface)',
          border: '1px solid var(--border-subtle)',
          boxShadow: 'var(--shadow-elevated)',
        }}
      >
        {/* Header */}
        <div
          className="flex items-center justify-between gap-3 px-5 py-4"
          style={{borderBottom: '1px solid var(--border-subtle)'}}
        >
          <div>
            <span
              className="block text-[0.72rem] font-bold tracking-wide"
              style={{color: 'var(--accent)'}}
            >
              Bagikan Kutipan Pilihan
            </span>
            <h3
              id="quote-card-modal-title"
              className="m-0 mt-0.5 text-base font-extrabold sm:text-lg"
            >
              Kartu Gambar · Bab {chapter.id}, Paragraf {paragraphIndex + 1}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup Kartu Kutipan"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full"
            style={{
              backgroundColor: 'var(--bg-card)',
              border: '1px solid var(--border-subtle)',
              color: 'var(--text-main)',
            }}
          >
            <X size={16} strokeWidth={2.2} />
          </button>
        </div>

        {/* Theme Selector */}
        <div
          className="flex flex-wrap items-center justify-between gap-2.5 px-5 py-3"
          style={{borderBottom: '1px solid var(--border-subtle)'}}
        >
          <span
            className="text-xs font-bold"
            style={{color: 'var(--text-muted)'}}
          >
            Gaya Kartu
          </span>
          <div className="flex flex-wrap gap-1.5">
            {(Object.keys(QUOTE_CARD_PALETTES) as QuoteCardTheme[]).map(
              (key) => {
                const palette = QUOTE_CARD_PALETTES[key];
                const active = cardTheme === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setCardTheme(key)}
                    className="inline-flex items-center gap-1.5 rounded-[10px] px-3 py-1.5 text-xs font-bold whitespace-nowrap transition-colors duration-150"
                    style={{
                      backgroundColor: active
                        ? 'var(--accent-soft)'
                        : 'var(--bg-card)',
                      border: `1px solid ${
                        active ? 'var(--accent)' : 'var(--border-subtle)'
                      }`,
                      color: active ? 'var(--accent)' : 'var(--text-main)',
                    }}
                  >
                    <span
                      aria-hidden="true"
                      className="inline-block h-2.5 w-2.5 rounded-full"
                      style={{
                        backgroundColor: palette.bgStart,
                        border: `1.5px solid ${palette.accent}`,
                      }}
                    />
                    <span>{palette.label}</span>
                  </button>
                );
              },
            )}
          </div>
        </div>

        {/* Live Canvas Preview */}
        <div
          className="flex flex-1 items-center justify-center overflow-y-auto p-4 sm:p-5"
          style={{backgroundColor: 'var(--bg-main)'}}
        >
          <canvas
            ref={canvasRef}
            className="max-h-[48vh] w-auto max-w-full rounded-2xl shadow-lg"
            style={{border: '1px solid var(--border-subtle)'}}
          />
        </div>

        {/* Action Bar */}
        <div
          className="flex flex-wrap items-center justify-between gap-2 px-5 py-3.5"
          style={{borderTop: '1px solid var(--border-subtle)'}}
        >
          <button
            type="button"
            onClick={handleCopyText}
            className="inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold whitespace-nowrap transition-transform duration-150 active:scale-95"
            style={{
              backgroundColor: 'var(--bg-card)',
              border: '1px solid var(--border-subtle)',
              color: 'var(--text-main)',
            }}
          >
            {copiedText ? <Check size={14} /> : <Copy size={14} />}
            <span>{copiedText ? 'Teks Disalin' : 'Salin Teks'}</span>
          </button>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleCopyImage}
              disabled={isBusy}
              className="inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold whitespace-nowrap transition-transform duration-150 active:scale-95 disabled:opacity-50"
              style={{
                backgroundColor: 'var(--bg-card)',
                border: '1px solid var(--border-subtle)',
                color: 'var(--text-main)',
              }}
            >
              {copiedImage ? <Check size={14} /> : <Copy size={14} />}
              <span>{copiedImage ? 'Gambar Disalin' : 'Salin Gambar'}</span>
            </button>

            <button
              type="button"
              onClick={handleShare}
              disabled={isBusy}
              className="inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold whitespace-nowrap transition-transform duration-150 active:scale-95 disabled:opacity-50"
              style={{
                backgroundColor: 'var(--accent-soft)',
                border: '1px solid var(--accent)',
                color: 'var(--accent)',
              }}
            >
              <Share2 size={14} />
              <span>Bagikan</span>
            </button>

            <button
              type="button"
              onClick={handleDownloadImage}
              disabled={isBusy}
              className="inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold whitespace-nowrap transition-transform duration-150 active:scale-95 disabled:opacity-50"
              style={{
                backgroundColor: 'var(--accent)',
                color: 'var(--accent-contrast)',
              }}
            >
              <Download size={14} />
              <span>Unduh PNG</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
});

export default QuoteCardModal;
