import { useCallback, useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  FileText,
  GitMerge,
  LayoutGrid,
  Maximize2,
  Minimize2,
  Printer,
  Rows3,
} from 'lucide-react';
import { GridOverview } from './components/GridOverview';
import { ReconciliationModal } from './components/ReconciliationModal';
import { SlideCanvas } from './components/SlideCanvas';
import {
  CHAPTERS,
  DEFAULT_DECK_METADATA,
  DeckMetadata,
  SLIDES,
} from './data/slides';

const META_STORAGE_KEY = 'ai_advantage_deck_metadata_v1';
const GATES_STORAGE_KEY = 'ai_advantage_founder_gates_v1';

export default function App() {
  const [currentSlideId, setCurrentSlideId] = useState<number>(1);
  const [viewMode, setViewMode] = useState<'slide' | 'grid'>('slide');
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [showReconciliation, setShowReconciliation] = useState<boolean>(false);
  const [showNotes, setShowNotes] = useState<boolean>(true);

  const [metadata, setMetadata] = useState<DeckMetadata>(() => {
    try {
      const saved = localStorage.getItem(META_STORAGE_KEY);
      if (saved) {
        return { ...DEFAULT_DECK_METADATA, ...JSON.parse(saved) };
      }
    } catch {
      // Ignore storage read errors
    }
    return DEFAULT_DECK_METADATA;
  });

  const [approvedGates, setApprovedGates] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem(GATES_STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch {
      // Ignore storage read errors
    }
    return {};
  });

  const updateMetadata = (next: DeckMetadata) => {
    setMetadata(next);
    try {
      localStorage.setItem(META_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage write errors
    }
  };

  const toggleGate = (id: string) => {
    setApprovedGates((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      try {
        localStorage.setItem(GATES_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage write errors
      }
      return next;
    });
  };

  const currentSlide =
    SLIDES.find((s) => s.id === currentSlideId) ?? SLIDES[0];

  const goPrev = useCallback(() => {
    setCurrentSlideId((prev) => (prev > 1 ? prev - 1 : prev));
  }, []);

  const goNext = useCallback(() => {
    setCurrentSlideId((prev) => (prev < SLIDES.length ? prev + 1 : prev));
  }, []);

  const handleSelectSlide = (id: number) => {
    setCurrentSlideId(id);
    setViewMode('slide');
  };

  // Keyboard navigation for slide presentation
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        return;
      }

      if (e.key === 'ArrowRight' || (isFullscreen && e.key === ' ')) {
        e.preventDefault();
        goNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goPrev();
      } else if (e.key === 'Escape') {
        if (showReconciliation) {
          setShowReconciliation(false);
        } else if (isFullscreen) {
          setIsFullscreen(false);
        }
      } else if ((e.key === 'g' || e.key === 'G') && !isFullscreen) {
        setViewMode((prev) => (prev === 'slide' ? 'grid' : 'slide'));
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [goNext, goPrev, isFullscreen, showReconciliation]);

  const handlePrintPdf = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-[#060f1c] text-slate-100 flex flex-col">
      {/* Screen Workspace (hidden during print) */}
      <div className="no-print flex flex-col min-h-screen">
        {/* Strict 3-Zone Top Bar Contract */}
        {!isFullscreen && (
          <header className="sticky top-0 z-30 border-b border-white/10 bg-[#060f1c]/95 backdrop-blur-md">
            <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-8 px-4 sm:px-6 py-3.5">
              {/* Zone 1: Single-line Brand Wordmark */}
              <button
                type="button"
                onClick={() => handleSelectSlide(1)}
                className="font-display text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0 hover:text-teal-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 rounded"
              >
                The AI Advantage
              </button>

              {/* Zone 2: 4 concise single-line chapter links */}
              <nav
                aria-label="Deck chapters"
                className="hidden md:flex items-center gap-7 text-sm font-medium"
              >
                {CHAPTERS.map((chapter) => {
                  const isActive = currentSlide.chapter === chapter.id;
                  return (
                    <button
                      key={chapter.id}
                      type="button"
                      onClick={() => handleSelectSlide(chapter.firstSlide)}
                      className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 rounded-t ${
                        isActive
                          ? 'border-teal-400 text-white'
                          : 'border-transparent text-slate-400 hover:text-white'
                      }`}
                    >
                      {chapter.label}
                    </button>
                  );
                })}
              </nav>

              {/* Zone 3: Single Primary Action */}
              <div className="flex items-center shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    setViewMode('slide');
                    setIsFullscreen(true);
                  }}
                  className="inline-flex items-center gap-2 rounded-lg bg-teal-400 px-4 py-2 text-xs font-semibold text-[#06101c] transition-colors hover:bg-teal-300 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-300"
                >
                  <Maximize2 className="h-3.5 w-3.5" />
                  Present
                </button>
              </div>
            </div>
          </header>
        )}

        {/* Fullscreen Presentation Mode */}
        {isFullscreen ? (
          <main className="flex-1 flex flex-col justify-center bg-[#040a14] p-4 sm:p-8 min-h-screen">
            <SlideCanvas
              slide={currentSlide}
              metadata={metadata}
              onUpdateMetadata={updateMetadata}
              approvedGates={approvedGates}
              onToggleGate={toggleGate}
              isFullscreen
            />

            <div className="mx-auto mt-5 flex w-full max-w-6xl items-center justify-between gap-4 px-2">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={goPrev}
                  disabled={currentSlideId === 1}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-[#0b192c] px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-teal-400/50 hover:text-white disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap shrink-0"
                >
                  <ChevronLeft className="h-4 w-4" />
                  Previous
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  disabled={currentSlideId === SLIDES.length}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-[#0b192c] px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-teal-400/50 hover:text-white disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap shrink-0"
                >
                  Next
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>

              <span className="font-mono-tabular text-xs text-slate-300">
                Slide {currentSlide.numberLabel} / 15 · Use ← → keys
              </span>

              <button
                type="button"
                onClick={() => setIsFullscreen(false)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-[#0b192c] px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-teal-400/50 hover:text-white whitespace-nowrap shrink-0"
              >
                <Minimize2 className="h-3.5 w-3.5" />
                Exit Present
              </button>
            </div>
          </main>
        ) : (
          /* Standard Executive Workspace */
          <div className="mx-auto flex w-full max-w-[1440px] flex-1 gap-6 px-4 sm:px-6 py-6">
            {/* Left Slide Rail */}
            <aside
              aria-label="Slide index"
              className="hidden lg:flex w-[264px] shrink-0 flex-col rounded-xl border border-white/10 bg-[#0b192c] overflow-hidden self-start sticky top-[76px] max-h-[calc(100vh-100px)]"
            >
              <div className="border-b border-white/10 px-4 py-3 flex items-center justify-between">
                <span className="font-display text-xs font-semibold tracking-wide text-teal-400">
                  Slide Outline
                </span>
                <span className="font-mono-tabular text-xs text-slate-400">
                  15 Slides
                </span>
              </div>

              <nav className="overflow-y-auto divide-y divide-white/5 p-2 space-y-0.5">
                {SLIDES.map((s) => {
                  const isActive = s.id === currentSlideId && viewMode === 'slide';
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => handleSelectSlide(s.id)}
                      className={`w-full text-left rounded-lg px-3 py-2.5 transition-colors flex items-start gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 ${
                        isActive
                          ? 'bg-teal-400/12 text-white'
                          : 'text-slate-300 hover:bg-white/5 hover:text-white'
                      }`}
                    >
                      <span
                        className={`font-mono-tabular text-xs font-semibold pt-0.5 shrink-0 ${
                          isActive ? 'text-teal-400' : 'text-slate-500'
                        }`}
                      >
                        {s.numberLabel}
                      </span>
                      <span className="text-xs font-medium leading-snug line-clamp-2">
                        {s.title}
                      </span>
                    </button>
                  );
                })}
              </nav>
            </aside>

            {/* Main Content Stage */}
            <main className="flex-1 min-w-0 space-y-5">
              {/* Workspace Toolbar */}
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#0b192c] px-4 py-2.5">
                <div className="flex items-center gap-2">
                  {/* View Mode Segmented Control */}
                  <div className="flex items-center gap-1 rounded-lg bg-[#060f1c] p-1 border border-white/10">
                    <button
                      type="button"
                      onClick={() => setViewMode('slide')}
                      className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                        viewMode === 'slide'
                          ? 'bg-[#13263e] text-white'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      <Rows3 className="h-3.5 w-3.5 text-teal-400" />
                      Slide View
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewMode('grid')}
                      className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                        viewMode === 'grid'
                          ? 'bg-[#13263e] text-white'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      <LayoutGrid className="h-3.5 w-3.5 text-teal-400" />
                      Grid Overview
                    </button>
                  </div>

                  {/* Mobile Slide Selector */}
                  <label className="lg:hidden block">
                    <span className="sr-only">Jump to slide</span>
                    <select
                      value={currentSlideId}
                      onChange={(e) => handleSelectSlide(Number(e.target.value))}
                      className="rounded-lg border border-white/15 bg-[#060f1c] px-2.5 py-1.5 text-xs text-white focus:border-teal-400 focus:outline-none"
                    >
                      {SLIDES.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.numberLabel}. {s.title}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setShowReconciliation(true)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-teal-400/50 hover:text-white whitespace-nowrap shrink-0"
                  >
                    <GitMerge className="h-3.5 w-3.5 text-teal-400" />
                    Merge Notes
                  </button>

                  <button
                    type="button"
                    onClick={handlePrintPdf}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-teal-400/50 hover:text-white whitespace-nowrap shrink-0"
                  >
                    <Printer className="h-3.5 w-3.5 text-teal-400" />
                    Export PDF
                  </button>

                  {viewMode === 'slide' && (
                    <div className="flex items-center gap-1.5 pl-2 border-l border-white/10">
                      <button
                        type="button"
                        onClick={goPrev}
                        disabled={currentSlideId === 1}
                        aria-label="Previous slide"
                        className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 text-slate-200 transition-colors hover:border-teal-400/50 hover:text-white disabled:opacity-40 disabled:cursor-not-allowed"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </button>
                      <span className="font-mono-tabular px-1.5 text-xs font-medium text-slate-300 whitespace-nowrap">
                        {currentSlide.numberLabel} / 15
                      </span>
                      <button
                        type="button"
                        onClick={goNext}
                        disabled={currentSlideId === SLIDES.length}
                        aria-label="Next slide"
                        className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 text-slate-200 transition-colors hover:border-teal-400/50 hover:text-white disabled:opacity-40 disabled:cursor-not-allowed"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Active Stage */}
              {viewMode === 'slide' ? (
                <div className="space-y-4">
                  <SlideCanvas
                    slide={currentSlide}
                    metadata={metadata}
                    onUpdateMetadata={updateMetadata}
                    approvedGates={approvedGates}
                    onToggleGate={toggleGate}
                  />

                  {/* Presenter Guidance Strip */}
                  <div className="rounded-xl border border-white/10 bg-[#0b192c] px-5 py-4">
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-2 text-xs font-semibold text-teal-400">
                        <FileText className="h-3.5 w-3.5" />
                        <span>Presenter Notes · Slide {currentSlide.numberLabel}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setShowNotes((prev) => !prev)}
                        className="text-xs font-medium text-slate-400 hover:text-white transition-colors whitespace-nowrap shrink-0"
                      >
                        {showNotes ? 'Hide Notes' : 'Show Notes'}
                      </button>
                    </div>
                    {showNotes && (
                      <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                        {currentSlide.speakerNotes}
                      </p>
                    )}
                  </div>
                </div>
              ) : (
                <GridOverview
                  currentSlideId={currentSlideId}
                  onSelectSlide={handleSelectSlide}
                />
              )}
            </main>
          </div>
        )}

        <ReconciliationModal
          open={showReconciliation}
          onClose={() => setShowReconciliation(false)}
        />
      </div>

      {/* Landscape Print-All Container (only visible during Print / Export PDF) */}
      <div className="hidden print-only-deck">
        {SLIDES.map((s) => (
          <div key={s.id} className="print-slide-page">
            <SlideCanvas
              slide={s}
              metadata={metadata}
              onUpdateMetadata={updateMetadata}
              approvedGates={approvedGates}
              onToggleGate={toggleGate}
              isPrintMode
            />
          </div>
        ))}
      </div>
    </div>
  );
}
