import { useCallback, useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  Shield,
} from 'lucide-react';
import { SLIDES } from './data/verumData';
import { ScreenPreviewModal } from './components/ScreenPreviewModal';
import {
  ArchitectureSlide,
  CommandSlide,
  IndexMatrixSlide,
  LedgerAuditSlide,
  OnboardingSlide,
  OverviewSlide,
  ProtocolsSlide,
  StewardAiSlide,
  ZeroizationSlide,
} from './components/SlideViews';

export default function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoplaying, setIsAutoplaying] = useState(false);
  const [activeScreenId, setActiveScreenId] = useState<string | null>(null);

  const goToSlide = useCallback((index: number) => {
    setCurrentSlide(((index % SLIDES.length) + SLIDES.length) % SLIDES.length);
  }, []);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  }, []);

  useEffect(() => {
    if (!isAutoplaying || activeScreenId) return;
    const timer = window.setInterval(nextSlide, 6500);
    return () => window.clearInterval(timer);
  }, [isAutoplaying, activeScreenId, nextSlide]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (activeScreenId) return;
      if (e.key === 'ArrowRight') nextSlide();
      if (e.key === 'ArrowLeft') prevSlide();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeScreenId, nextSlide, prevSlide]);

  const activeSlideMeta = SLIDES[currentSlide];

  return (
    <div className="cyber-grid flex flex-col h-screen w-screen overflow-hidden text-[#dfe2ef]">
      {/* Top Navigation Chrome */}
      <header className="h-14 shrink-0 px-4 sm:px-6 border-b border-[#232d42]/80 bg-[#0a0e17]/90 backdrop-blur-md flex items-center justify-between gap-4 z-30">
        {/* Brand Zone */}
        <button
          type="button"
          onClick={() => goToSlide(0)}
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00f2ff]/60 rounded-lg"
          aria-label="Go to overview slide"
        >
          <span className="w-8 h-8 rounded-lg bg-[#00f2ff]/12 border border-[#00f2ff]/40 flex items-center justify-center glow-cyan shrink-0">
            <Shield className="w-4 h-4 text-[#00f2ff]" />
          </span>
          <span className="font-bold tracking-tight text-sm text-white">
            VERUM PRIME
          </span>
        </button>

        {/* Chapter Navigation */}
        <nav
          className="hidden md:flex items-center gap-1 overflow-x-auto no-scrollbar max-w-[780px] px-1"
          aria-label="Presentation chapters"
        >
          {SLIDES.map((slide) => {
            const active = slide.index === currentSlide;
            return (
              <button
                key={slide.id}
                type="button"
                onClick={() => goToSlide(slide.index)}
                className={`px-2.5 py-1.5 rounded-md text-xs font-mono whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00f2ff]/60 tabular-nums ${
                  active
                    ? 'bg-[#00f2ff]/18 text-[#00f2ff] border border-[#00f2ff]/40 font-semibold'
                    : 'text-slate-400 hover:text-white border border-transparent'
                }`}
              >
                {slide.code} {slide.title}
              </button>
            );
          })}
        </nav>

        {/* Playback & Slide Counter */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setIsAutoplaying((v) => !v)}
            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-mono border transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00f2ff]/60 ${
              isAutoplaying
                ? 'border-[#00f2ff]/50 bg-[#00f2ff]/15 text-[#00f2ff]'
                : 'border-[#232d42] bg-[#0f131c] hover:border-[#00f2ff]/45 text-slate-300'
            }`}
            aria-label={isAutoplaying ? 'Pause autoplay' : 'Start autoplay'}
          >
            {isAutoplaying ? (
              <Pause className="w-3.5 h-3.5" />
            ) : (
              <Play className="w-3.5 h-3.5 text-[#00f2ff]" />
            )}
            <span>{isAutoplaying ? 'Playing' : 'Auto'}</span>
          </button>
          <div className="px-2.5 py-1.5 rounded-md bg-[#0f131c] border border-[#232d42] font-mono text-xs text-slate-300 tabular-nums whitespace-nowrap shrink-0">
            <span className="text-[#00f2ff] font-bold">
              {activeSlideMeta.code}
            </span>
            <span className="text-slate-500"> / 09</span>
          </div>
        </div>
      </header>

      {/* Main Slide Stage */}
      <main className="relative flex-1 min-h-0 overflow-hidden">
        {currentSlide === 0 && (
          <OverviewSlide onBegin={() => goToSlide(1)} />
        )}
        {currentSlide === 1 && <ArchitectureSlide />}
        {currentSlide === 2 && (
          <CommandSlide onOpenPreview={setActiveScreenId} />
        )}
        {currentSlide === 3 && (
          <StewardAiSlide onOpenPreview={setActiveScreenId} />
        )}
        {currentSlide === 4 && (
          <ProtocolsSlide onOpenPreview={setActiveScreenId} />
        )}
        {currentSlide === 5 && (
          <ZeroizationSlide onOpenPreview={setActiveScreenId} />
        )}
        {currentSlide === 6 && (
          <LedgerAuditSlide onOpenPreview={setActiveScreenId} />
        )}
        {currentSlide === 7 && (
          <OnboardingSlide onOpenPreview={setActiveScreenId} />
        )}
        {currentSlide === 8 && (
          <IndexMatrixSlide
            onOpenPreview={setActiveScreenId}
            onRestart={() => goToSlide(0)}
          />
        )}
      </main>

      {/* Bottom Control Bar */}
      <footer className="h-12 shrink-0 px-4 sm:px-6 border-t border-[#232d42]/80 bg-[#0a0e17]/90 backdrop-blur-md flex items-center justify-between gap-4 z-30">
        <div className="hidden sm:flex items-center gap-2 text-xs font-mono text-slate-400 truncate">
          <span>Verum Prime</span>
          <span className="text-slate-600" aria-hidden="true">
            ·
          </span>
          <span>Quantum-Resistant Infrastructure</span>
        </div>

        <div className="flex items-center justify-between sm:justify-end gap-3 w-full sm:w-auto">
          <button
            type="button"
            onClick={prevSlide}
            className="px-3 py-1.5 rounded-md bg-[#0f131c] hover:bg-[#1a2232] border border-[#232d42] text-xs font-mono text-slate-200 flex items-center gap-1 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00f2ff]/60"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
            <span>Prev</span>
          </button>

          <div
            className="flex items-center gap-1.5"
            role="group"
            aria-label="Slide progress"
          >
            {SLIDES.map((slide) => {
              const active = slide.index === currentSlide;
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => goToSlide(slide.index)}
                  aria-label={`Go to slide ${slide.code}: ${slide.title}`}
                  className={`h-1.5 rounded-full transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00f2ff]/60 ${
                    active
                      ? 'w-6 bg-[#00f2ff]'
                      : 'w-1.5 bg-slate-600 hover:bg-slate-400'
                  }`}
                />
              );
            })}
          </div>

          <button
            type="button"
            onClick={nextSlide}
            className="px-3 py-1.5 rounded-md bg-[#00f2ff] text-[#05080f] font-semibold text-xs font-mono flex items-center gap-1 hover:bg-[#74f5ff] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00f2ff]"
          >
            <span>Next</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </footer>

      {/* Live Interactive Screen Simulation Modal */}
      <ScreenPreviewModal
        screenId={activeScreenId}
        onClose={() => setActiveScreenId(null)}
        onSelectScreen={setActiveScreenId}
      />
    </div>
  );
}
