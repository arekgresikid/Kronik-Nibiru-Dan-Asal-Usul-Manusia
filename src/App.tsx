import {
  Suspense,
  lazy,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {ChapterSidebar} from './components/ChapterSidebar';
import {HeaderBar} from './components/HeaderBar';
import {ReaderContent} from './components/ReaderContent';
import {CHAPTERS} from './data/chronicles';
import {useSpeechNarration} from './hooks/useSpeechNarration';
import type {FontFamilyMode, ReaderState, ThemeMode} from './types/reader';
import {
  FONT_SIZES,
  loadInitialReaderState,
  persistReaderState,
} from './utils/storage';

const CodexModal = lazy(() => import('./components/CodexModal'));
const QuoteCardModal = lazy(() => import('./components/QuoteCardModal'));

export default function App() {
  const [state, setState] = useState<ReaderState>(() => {
    const initial = loadInitialReaderState(CHAPTERS.length);
    if (
      initial.bookmark &&
      initial.bookmark.chapterIndex >= 0 &&
      initial.bookmark.chapterIndex < CHAPTERS.length
    ) {
      return {
        ...initial,
        currentChapterIndex: initial.bookmark.chapterIndex,
      };
    }
    return initial;
  });

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isTypoOpen, setIsTypoOpen] = useState(false);
  const [isCodexOpen, setIsCodexOpen] = useState(false);
  const [quoteModalParaIndex, setQuoteModalParaIndex] = useState<number | null>(
    null,
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [flashingParagraphIndex, setFlashingParagraphIndex] = useState<
    number | null
  >(null);

  const progressBarRef = useRef<HTMLDivElement>(null);
  const toastTimerRef = useRef<number | null>(null);
  const flashTimerRef = useRef<number | null>(null);
  const currentChapterIdxRef = useRef(state.currentChapterIndex);
  const completedRef = useRef(state.completedChapters);
  const didInitialBookmarkJump = useRef(false);

  currentChapterIdxRef.current = state.currentChapterIndex;
  completedRef.current = state.completedChapters;

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 2400);
  }, []);

  const speech = useSpeechNarration(showToast);

  // Sync theme attribute to <html> whenever theme changes
  useEffect(() => {
    const root = document.documentElement;
    if (state.theme === 'dark') {
      root.removeAttribute('data-theme');
    } else {
      root.setAttribute('data-theme', state.theme);
    }
  }, [state.theme]);

  // Persist state changes
  useEffect(() => {
    persistReaderState(state);
  }, [state]);

  // Scroll to bookmarked paragraph on initial mount if a bookmark exists
  useEffect(() => {
    if (didInitialBookmarkJump.current) return;
    didInitialBookmarkJump.current = true;
    const bm = state.bookmark;
    if (bm && bm.chapterIndex >= 0 && bm.chapterIndex < CHAPTERS.length) {
      const ch = CHAPTERS[bm.chapterIndex];
      showToast(
        `Melanjutkan bacaan: Bab ${ch.id} · Paragraf ${bm.paragraphIndex + 1}`,
      );
      requestAnimationFrame(() => {
        const el = document.getElementById(`story-para-${bm.paragraphIndex}`);
        if (el) {
          el.scrollIntoView({behavior: 'auto', block: 'center'});
          setFlashingParagraphIndex(bm.paragraphIndex);
          if (flashTimerRef.current !== null) {
            window.clearTimeout(flashTimerRef.current);
          }
          flashTimerRef.current = window.setTimeout(() => {
            setFlashingParagraphIndex(null);
          }, 2300);
        }
      });
    }
  }, [showToast, state.bookmark]);

  // Zero-re-render GPU scroll progress bar + auto-complete at >=94% scroll
  useEffect(() => {
    let rafPending = false;

    const updateScroll = () => {
      rafPending = false;
      const scrollTop =
        window.scrollY || document.documentElement.scrollTop || 0;
      const docHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;
      const ratio =
        docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 1;

      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${ratio})`;
      }

      if (ratio >= 0.94) {
        const currentCh = CHAPTERS[currentChapterIdxRef.current];
        if (currentCh && !completedRef.current.includes(currentCh.id)) {
          setState((prev) => {
            if (prev.completedChapters.includes(currentCh.id)) return prev;
            return {
              ...prev,
              completedChapters: [...prev.completedChapters, currentCh.id],
            };
          });
        }
      }
    };

    const handleScroll = () => {
      if (!rafPending) {
        rafPending = true;
        requestAnimationFrame(updateScroll);
      }
    };

    updateScroll();
    window.addEventListener('scroll', handleScroll, {passive: true});
    return () => window.removeEventListener('scroll', handleScroll);
  }, [state.currentChapterIndex]);

  const scrollToParagraph = useCallback(
    (paragraphIndex: number, smooth: boolean) => {
      requestAnimationFrame(() => {
        const targetEl = document.getElementById(`story-para-${paragraphIndex}`);
        if (targetEl) {
          targetEl.scrollIntoView({
            behavior: smooth ? 'smooth' : 'auto',
            block: 'center',
          });
          setFlashingParagraphIndex(null);
          requestAnimationFrame(() => {
            setFlashingParagraphIndex(paragraphIndex);
            if (flashTimerRef.current !== null) {
              window.clearTimeout(flashTimerRef.current);
            }
            flashTimerRef.current = window.setTimeout(() => {
              setFlashingParagraphIndex(null);
            }, 2300);
          });
        }
      });
    },
    [],
  );

  const selectChapter = useCallback(
    (index: number) => {
      speech.stop();
      setQuoteModalParaIndex(null);
      const safeIdx = Math.max(0, Math.min(CHAPTERS.length - 1, index));
      setState((prev) => ({
        ...prev,
        currentChapterIndex: safeIdx,
      }));
      window.scrollTo({top: 0, behavior: 'smooth'});
    },
    [speech],
  );

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const activeTag = document.activeElement?.tagName;
      if (activeTag === 'INPUT' || activeTag === 'TEXTAREA') return;

      if (e.key === 'Escape') {
        setIsSidebarOpen(false);
        setIsTypoOpen(false);
        setIsCodexOpen(false);
        setQuoteModalParaIndex(null);
        return;
      }

      if (isCodexOpen || quoteModalParaIndex !== null) return;

      if (e.key === 'ArrowLeft' && currentChapterIdxRef.current > 0) {
        selectChapter(currentChapterIdxRef.current - 1);
      } else if (
        e.key === 'ArrowRight' &&
        currentChapterIdxRef.current < CHAPTERS.length - 1
      ) {
        selectChapter(currentChapterIdxRef.current + 1);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isCodexOpen, quoteModalParaIndex, selectChapter]);

  const handleToggleSidebar = useCallback(() => {
    setIsTypoOpen(false);
    setIsSidebarOpen((prev) => !prev);
  }, []);

  const handleCloseSidebar = useCallback(() => setIsSidebarOpen(false), []);

  const handleToggleTypo = useCallback(() => {
    setIsSidebarOpen(false);
    setIsTypoOpen((prev) => !prev);
  }, []);

  const handleCloseTypo = useCallback(() => setIsTypoOpen(false), []);

  const handleOpenCodex = useCallback(() => {
    setIsSidebarOpen(false);
    setIsTypoOpen(false);
    setQuoteModalParaIndex(null);
    setIsCodexOpen(true);
  }, []);

  const handleCloseCodex = useCallback(() => setIsCodexOpen(false), []);

  const handleOpenQuoteCard = useCallback((paragraphIndex: number) => {
    setIsSidebarOpen(false);
    setIsTypoOpen(false);
    setQuoteModalParaIndex(paragraphIndex);
  }, []);

  const handleCloseQuoteCard = useCallback(
    () => setQuoteModalParaIndex(null),
    [],
  );

  const handleChangeTheme = useCallback((theme: ThemeMode) => {
    setState((prev) => ({...prev, theme}));
  }, []);

  const handleDecFont = useCallback(() => {
    setState((prev) => ({
      ...prev,
      fontSizeIndex: Math.max(0, prev.fontSizeIndex - 1),
    }));
  }, []);

  const handleResetFont = useCallback(() => {
    setState((prev) => ({...prev, fontSizeIndex: 1}));
  }, []);

  const handleIncFont = useCallback(() => {
    setState((prev) => ({
      ...prev,
      fontSizeIndex: Math.min(FONT_SIZES.length - 1, prev.fontSizeIndex + 1),
    }));
  }, []);

  const handleChangeFontFamily = useCallback((fontFamily: FontFamilyMode) => {
    setState((prev) => ({...prev, fontFamily}));
  }, []);

  const handleToggleComplete = useCallback(() => {
    const ch = CHAPTERS[currentChapterIdxRef.current];
    if (!ch) return;
    setState((prev) => {
      const exists = prev.completedChapters.includes(ch.id);
      if (exists) {
        showToast(`Tanda selesai Bab ${ch.id} dibatalkan`);
        return {
          ...prev,
          completedChapters: prev.completedChapters.filter((id) => id !== ch.id),
        };
      }
      showToast(`Bab ${ch.id} ditandai selesai`);
      return {
        ...prev,
        completedChapters: [...prev.completedChapters, ch.id],
      };
    });
  }, [showToast]);

  const handleResetProgress = useCallback(() => {
    setState((prev) => ({...prev, completedChapters: []}));
    showToast('Progres bacaan telah diatur ulang');
  }, [showToast]);

  const handleToggleParagraphBookmark = useCallback(
    (paragraphIndex: number) => {
      const chapterIndex = currentChapterIdxRef.current;
      const ch = CHAPTERS[chapterIndex];
      if (!ch) return;

      setState((prev) => {
        const isSame =
          prev.bookmark !== null &&
          prev.bookmark.chapterIndex === chapterIndex &&
          prev.bookmark.paragraphIndex === paragraphIndex;

        if (isSame) {
          showToast('Penanda batas bacaan dihapus');
          return {...prev, bookmark: null};
        }

        const raw = (ch.paragraphs[paragraphIndex] || '').trim();
        const snippet = raw.length > 90 ? raw.slice(0, 90) + '...' : raw;
        showToast(`Tersimpan: Bab ${ch.id} · Paragraf ${paragraphIndex + 1}`);
        return {
          ...prev,
          bookmark: {chapterIndex, paragraphIndex, snippet},
        };
      });
    },
    [showToast],
  );

  const handleJumpToBookmark = useCallback(() => {
    const bm = state.bookmark;
    if (!bm) return;
    if (bm.chapterIndex !== currentChapterIdxRef.current) {
      speech.stop();
      setState((prev) => ({...prev, currentChapterIndex: bm.chapterIndex}));
    }
    scrollToParagraph(bm.paragraphIndex, true);
  }, [scrollToParagraph, speech, state.bookmark]);

  const handleClearBookmark = useCallback(() => {
    setState((prev) => ({...prev, bookmark: null}));
    showToast('Penanda batas bacaan dihapus');
  }, [showToast]);

  const currentChapter = CHAPTERS[state.currentChapterIndex];
  const prevChapter =
    state.currentChapterIndex > 0
      ? CHAPTERS[state.currentChapterIndex - 1]
      : null;
  const nextChapter =
    state.currentChapterIndex < CHAPTERS.length - 1
      ? CHAPTERS[state.currentChapterIndex + 1]
      : null;

  const isCompleted = useMemo(
    () => state.completedChapters.includes(currentChapter.id),
    [currentChapter.id, state.completedChapters],
  );

  const bookmarkChapterId =
    state.bookmark !== null &&
    state.bookmark.chapterIndex >= 0 &&
    state.bookmark.chapterIndex < CHAPTERS.length
      ? CHAPTERS[state.bookmark.chapterIndex].id
      : null;

  const handlePlaySpeech = useCallback(() => {
    speech.play(currentChapter);
  }, [currentChapter, speech]);

  return (
    <div className="min-h-screen w-full">
      <HeaderBar
        progressBarRef={progressBarRef}
        isSidebarOpen={isSidebarOpen}
        onToggleSidebar={handleToggleSidebar}
        isTypoOpen={isTypoOpen}
        onToggleTypo={handleToggleTypo}
        onCloseTypo={handleCloseTypo}
        fontSizeIndex={state.fontSizeIndex}
        onDecFont={handleDecFont}
        onResetFont={handleResetFont}
        onIncFont={handleIncFont}
        fontFamily={state.fontFamily}
        onChangeFontFamily={handleChangeFontFamily}
        onOpenCodex={handleOpenCodex}
      />

      <div className="mx-auto flex min-h-[calc(100vh-56px)] max-w-[1280px]">
        <ChapterSidebar
          chapters={CHAPTERS}
          currentChapterIndex={state.currentChapterIndex}
          completedChapters={state.completedChapters}
          bookmark={state.bookmark}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onSelectChapter={selectChapter}
          onResetProgress={handleResetProgress}
          theme={state.theme}
          onChangeTheme={handleChangeTheme}
          isOpen={isSidebarOpen}
          onClose={handleCloseSidebar}
        />

        <ReaderContent
          chapter={currentChapter}
          totalChapters={CHAPTERS.length}
          prevChapter={prevChapter}
          nextChapter={nextChapter}
          isCompleted={isCompleted}
          onToggleComplete={handleToggleComplete}
          fontSizeIndex={state.fontSizeIndex}
          fontFamily={state.fontFamily}
          bookmark={state.bookmark}
          bookmarkChapterId={bookmarkChapterId}
          flashingParagraphIndex={flashingParagraphIndex}
          onToggleParagraphBookmark={handleToggleParagraphBookmark}
          onShareQuote={handleOpenQuoteCard}
          onJumpToBookmark={handleJumpToBookmark}
          onClearBookmark={handleClearBookmark}
          onSelectChapter={selectChapter}
          ttsIsSpeaking={speech.isSpeaking}
          ttsIsPaused={speech.isPaused}
          ttsActiveParagraphIndex={speech.activeParagraphIndex}
          ttsStatusText={speech.statusText}
          onPlaySpeech={handlePlaySpeech}
          onPauseSpeech={speech.pause}
          onStopSpeech={speech.stop}
        />
      </div>

      {isCodexOpen && (
        <Suspense fallback={null}>
          <CodexModal onClose={handleCloseCodex} />
        </Suspense>
      )}

      {quoteModalParaIndex !== null && (
        <Suspense fallback={null}>
          <QuoteCardModal
            chapter={currentChapter}
            paragraphIndex={quoteModalParaIndex}
            appTheme={state.theme}
            onNotify={showToast}
            onClose={handleCloseQuoteCard}
          />
        </Suspense>
      )}

      <div
        role="status"
        aria-live="polite"
        className={`pointer-events-none fixed right-5 bottom-5 z-80 rounded-xl px-4 py-2.5 text-xs font-bold transition-[opacity,transform] duration-200 ${
          toastMessage
            ? 'translate-y-0 opacity-100'
            : 'translate-y-5 opacity-0'
        }`}
        style={{
          backgroundColor: 'var(--bg-card)',
          border: '1px solid var(--accent)',
          color: 'var(--text-main)',
          boxShadow: 'var(--shadow-elevated)',
        }}
      >
        {toastMessage ?? ''}
      </div>
    </div>
  );
}
