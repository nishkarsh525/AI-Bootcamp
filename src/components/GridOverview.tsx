import { SLIDES, SlideDefinition } from '../data/slides';

interface GridOverviewProps {
  currentSlideId: number;
  onSelectSlide: (id: number) => void;
}

export function GridOverview({
  currentSlideId,
  onSelectSlide,
}: GridOverviewProps) {
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-xl font-bold text-white">
            All 15 Slides · Storyboard Overview
          </h2>
          <p className="text-sm text-slate-300 mt-0.5">
            Select any slide to inspect or present in detail.
          </p>
        </div>
        <span className="font-mono-tabular text-xs text-teal-400">
          15 Slides · 4 Chapters
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {SLIDES.map((slide: SlideDefinition) => {
          const isActive = slide.id === currentSlideId;
          return (
            <button
              key={slide.id}
              type="button"
              onClick={() => onSelectSlide(slide.id)}
              className={`group text-left rounded-xl border p-5 transition-colors flex flex-col justify-between min-h-[156px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 ${
                isActive
                  ? 'border-teal-400 bg-[#0f243d]'
                  : 'border-white/10 bg-[#0b192c] hover:border-teal-400/50 hover:bg-[#0d2038]'
              }`}
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-mono-tabular font-semibold text-teal-400">
                    {slide.numberLabel} · {slide.chapterLabel}
                  </span>
                  {isActive && (
                    <span className="text-[11px] font-medium text-teal-300">
                      Current
                    </span>
                  )}
                </div>
                <h3 className="font-display text-base font-bold text-white group-hover:text-teal-200 transition-colors">
                  {slide.title}
                </h3>
                <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed">
                  {slide.subhead}
                </p>
              </div>

              <div className="pt-3 mt-3 border-t border-white/10 flex items-center justify-between text-[11px] font-mono-tabular text-slate-400">
                <span>THE AI ADVANTAGE</span>
                <span>{slide.numberLabel} / 15</span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
