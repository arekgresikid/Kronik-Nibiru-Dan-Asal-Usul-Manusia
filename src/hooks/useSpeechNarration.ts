import {useCallback, useEffect, useRef, useState} from 'react';
import type {IndexedChapter} from '../types/reader';

interface UseSpeechNarrationReturn {
  isSpeaking: boolean;
  isPaused: boolean;
  activeParagraphIndex: number | null;
  statusText: string;
  play: (chapter: IndexedChapter) => void;
  pause: () => void;
  stop: () => void;
}

export function useSpeechNarration(
  onNotify: (message: string) => void,
): UseSpeechNarrationReturn {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [activeParagraphIndex, setActiveParagraphIndex] = useState<number | null>(
    null,
  );
  const [unsupported, setUnsupported] = useState(false);

  const isSpeakingRef = useRef(false);
  const isPausedRef = useRef(false);
  const sessionIdRef = useRef(0);

  const stop = useCallback(() => {
    sessionIdRef.current += 1;
    isSpeakingRef.current = false;
    isPausedRef.current = false;
    setIsSpeaking(false);
    setIsPaused(false);
    setActiveParagraphIndex(null);

    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore speech synthesis errors
      }
    }
  }, []);

  const speakStep = useCallback(
    (chapter: IndexedChapter, pIdx: number, sessionId: number) => {
      if (
        !isSpeakingRef.current ||
        sessionId !== sessionIdRef.current ||
        pIdx >= chapter.paragraphs.length
      ) {
        if (sessionId === sessionIdRef.current) {
          isSpeakingRef.current = false;
          isPausedRef.current = false;
          setIsSpeaking(false);
          setIsPaused(false);
          setActiveParagraphIndex(null);
        }
        return;
      }

      setActiveParagraphIndex(pIdx);
      const paraEl = document.getElementById(`story-para-${pIdx}`);
      if (paraEl) {
        paraEl.scrollIntoView({behavior: 'smooth', block: 'center'});
      }

      const prefix =
        pIdx === 0 ? `Bab ${chapter.id}. ${chapter.title}. ` : '';
      const utterance = new SpeechSynthesisUtterance(
        prefix + chapter.paragraphs[pIdx],
      );
      utterance.lang = 'id-ID';
      utterance.rate = 0.98;

      try {
        const voices = window.speechSynthesis.getVoices();
        const idVoice = voices.find(
          (v) => v.lang && v.lang.toLowerCase().includes('id'),
        );
        if (idVoice) {
          utterance.voice = idVoice;
        }
      } catch {
        // Ignore voice lookup failures
      }

      utterance.onend = () => {
        if (
          sessionId === sessionIdRef.current &&
          isSpeakingRef.current &&
          !isPausedRef.current
        ) {
          speakStep(chapter, pIdx + 1, sessionId);
        }
      };

      utterance.onerror = () => {
        if (sessionId === sessionIdRef.current) {
          isSpeakingRef.current = false;
          isPausedRef.current = false;
          setIsSpeaking(false);
          setIsPaused(false);
          setActiveParagraphIndex(null);
        }
      };

      window.speechSynthesis.speak(utterance);
    },
    [],
  );

  const play = useCallback(
    (chapter: IndexedChapter) => {
      if (
        typeof window === 'undefined' ||
        !('speechSynthesis' in window) ||
        typeof SpeechSynthesisUtterance === 'undefined'
      ) {
        setUnsupported(true);
        onNotify('Peramban Anda tidak mendukung fitur narasi suara');
        return;
      }

      if (isSpeakingRef.current && isPausedRef.current) {
        window.speechSynthesis.resume();
        isPausedRef.current = false;
        setIsPaused(false);
        return;
      }

      window.speechSynthesis.cancel();
      const nextSession = sessionIdRef.current + 1;
      sessionIdRef.current = nextSession;
      isSpeakingRef.current = true;
      isPausedRef.current = false;
      setUnsupported(false);
      setIsSpeaking(true);
      setIsPaused(false);
      speakStep(chapter, 0, nextSession);
    },
    [onNotify, speakStep],
  );

  const pause = useCallback(() => {
    if (
      typeof window !== 'undefined' &&
      'speechSynthesis' in window &&
      isSpeakingRef.current &&
      !isPausedRef.current
    ) {
      window.speechSynthesis.pause();
      isPausedRef.current = true;
      setIsPaused(true);
    }
  }, []);

  useEffect(() => {
    const handleBeforeUnload = () => stop();
    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
      stop();
    };
  }, [stop]);

  let statusText = 'Siap membacakan bab ini (id-ID)';
  if (unsupported) {
    statusText = 'Fitur suara tidak didukung di peramban ini';
  } else if (isSpeaking && isPaused) {
    statusText = 'Narasi dijeda sementara';
  } else if (isSpeaking && activeParagraphIndex !== null) {
    statusText = `Membacakan paragraf ke-${activeParagraphIndex + 1}...`;
  }

  return {
    isSpeaking,
    isPaused,
    activeParagraphIndex,
    statusText,
    play,
    pause,
    stop,
  };
}
