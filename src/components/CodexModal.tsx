import {
  Suspense,
  lazy,
  memo,
  useDeferredValue,
  useMemo,
  useState,
} from 'react';
import {Image as ImageIcon, Orbit, X} from 'lucide-react';
import {CODEX_ENTRIES} from '../data/codex';
import type {CodexCategory} from '../types/reader';

const OrbitMapPanel = lazy(() => import('./OrbitMapPanel'));
const OgCardPreview = lazy(() => import('./OgCardPreview'));

type CodexTab = CodexCategory | 'orbit' | 'og';

interface CodexModalProps {
  onClose: () => void;
}

const TOTAL_COUNT = CODEX_ENTRIES.length;
const TOKOH_COUNT = CODEX_ENTRIES.filter((e) => e.category === 'tokoh').length;
const PERADABAN_COUNT = CODEX_ENTRIES.filter(
  (e) => e.category === 'peradaban',
).length;

export const CodexModal = memo(function CodexModal({onClose}: CodexModalProps) {
  const [activeTab, setActiveTab] = useState<CodexTab>('all');
  const [query, setQuery] = useState('');
  const deferredQuery = useDeferredValue(query);

  const isSpecialTab = activeTab === 'orbit' || activeTab === 'og';

  const filteredEntries = useMemo(() => {
    if (isSpecialTab) return [];
    const q = deferredQuery.trim().toLowerCase();
    return CODEX_ENTRIES.filter((entry) => {
      const matchTab = activeTab === 'all' || entry.category === activeTab;
      const matchQuery =
        !q ||
        entry.name.toLowerCase().includes(q) ||
        entry.role.toLowerCase().includes(q) ||
        entry.desc.toLowerCase().includes(q);
      return matchTab && matchQuery;
    });
  }, [activeTab, deferredQuery, isSpecialTab]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="codex-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-70 flex items-center justify-center bg-black/72 p-3.5"
    >
      <div
        className={`flex max-h-[90vh] w-full flex-col overflow-hidden rounded-3xl transition-[max-width] duration-200 ${
          activeTab === 'orbit' ? 'max-w-[980px]' : 'max-w-[880px]'
        }`}
        style={{
          backgroundColor: 'var(--bg-surface)',
          border: '1px solid var(--border-subtle)',
          boxShadow: 'var(--shadow-elevated)',
        }}
      >
        <div
          className="flex items-center justify-between gap-3 px-5 py-4"
          style={{borderBottom: '1px solid var(--border-subtle)'}}
        >
          <div>
            <span
              className="block text-[0.72rem] font-bold tracking-wide"
              style={{color: 'var(--accent)'}}
            >
              Arsip &amp; Basis Data Kosmik
            </span>
            <h3
              id="codex-modal-title"
              className="m-0 mt-0.5 text-lg font-extrabold"
            >
              Ensiklopedia Tokoh, Peradaban &amp; Peta Orbit
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup Ensiklopedia"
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

        <div
          className="flex flex-wrap items-center justify-between gap-2.5 px-5 py-3"
          style={{borderBottom: '1px solid var(--border-subtle)'}}
        >
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                {id: 'all', label: `Semua (${TOTAL_COUNT})`},
                {id: 'tokoh', label: `Tokoh & Ciptaan (${TOKOH_COUNT})`},
                {
                  id: 'peradaban',
                  label: `Peradaban & Artefak (${PERADABAN_COUNT})`,
                },
                {id: 'orbit', label: 'Peta Orbit & Galaksi'},
                {id: 'og', label: 'Kartu OG (CSS)'},
              ] as const
            ).map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className="inline-flex items-center gap-1.5 rounded-[10px] px-3 py-1.5 text-xs font-bold whitespace-nowrap transition-colors duration-150"
                  style={{
                    backgroundColor: active
                      ? 'var(--accent-soft)'
                      : 'transparent',
                    border: `1px solid ${
                      active ? 'var(--accent)' : 'transparent'
                    }`,
                    color: active ? 'var(--accent)' : 'var(--text-muted)',
                  }}
                >
                  {tab.id === 'orbit' && <Orbit size={13} />}
                  {tab.id === 'og' && <ImageIcon size={13} />}
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {!isSpecialTab && (
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari tokoh atau bangsa..."
              className="min-w-[200px] rounded-[10px] px-3 py-1.5 text-xs outline-none"
              style={{
                backgroundColor: 'var(--bg-card)',
                border: '1px solid var(--border-subtle)',
                color: 'var(--text-main)',
              }}
            />
          )}
        </div>

        {activeTab === 'orbit' ? (
          <Suspense
            fallback={
              <div
                className="flex min-h-[340px] items-center justify-center p-8 text-xs font-semibold"
                style={{color: 'var(--text-muted)'}}
              >
                Memuat peta orbit dan galaksi interaktif...
              </div>
            }
          >
            <OrbitMapPanel />
          </Suspense>
        ) : activeTab === 'og' ? (
          <Suspense
            fallback={
              <div
                className="flex min-h-[340px] items-center justify-center p-8 text-xs font-semibold"
                style={{color: 'var(--text-muted)'}}
              >
                Memuat pratinjau kartu OG...
              </div>
            }
          >
            <OgCardPreview />
          </Suspense>
        ) : (
          <div className="grid grid-cols-1 gap-3.5 overflow-y-auto px-5 py-4.5 sm:grid-cols-2">
            {filteredEntries.length === 0 ? (
              <div
                className="col-span-full px-3 py-8 text-center text-xs"
                style={{color: 'var(--text-muted)'}}
              >
                Tidak ditemukan data ensiklopedia untuk pencarian tersebut.
              </div>
            ) : (
              filteredEntries.map((item) => (
                <div
                  key={item.name}
                  className="rounded-[18px] p-4"
                  style={{
                    backgroundColor: 'var(--bg-card)',
                    border: '1px solid var(--border-subtle)',
                  }}
                >
                  <div
                    className="mb-2 flex items-center justify-between gap-2 text-[0.72rem]"
                    style={{color: 'var(--text-muted)'}}
                  >
                    <span
                      className="font-bold"
                      style={{color: 'var(--accent)'}}
                    >
                      {item.category === 'tokoh'
                        ? 'Tokoh & Ciptaan'
                        : 'Peradaban & Artefak'}
                    </span>
                    <span className="font-semibold tabular-nums">
                      {item.chapters}
                    </span>
                  </div>
                  <h4 className="m-0 mb-0.5 text-[0.98rem] font-extrabold">
                    {item.name}
                  </h4>
                  <p
                    className="m-0 mb-2 text-xs font-bold"
                    style={{color: 'var(--accent)'}}
                  >
                    {item.role}
                  </p>
                  <p
                    className="m-0 text-xs leading-relaxed"
                    style={{color: 'var(--text-muted)'}}
                  >
                    {item.desc}
                  </p>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
});

export default CodexModal;
