import React, { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { ProjectItem } from '../types/portfolio';
import { SpecimenArtwork } from './SpecimenArtwork';

interface ProjectLightboxProps {
  project: ProjectItem | null;
  categoryName?: string;
  accentColor: string;
  secondaryAccent: string;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  hasMultiple: boolean;
}

export const ProjectLightbox: React.FC<ProjectLightboxProps> = ({
  project,
  categoryName,
  accentColor,
  secondaryAccent,
  onClose,
  onPrev,
  onNext,
  hasMultiple,
}) => {
  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && hasMultiple) onPrev();
      if (e.key === 'ArrowRight' && hasMultiple) onNext();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [project, onClose, onPrev, onNext, hasMultiple]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-4 sm:p-8"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close preview"
        className="fixed top-5 right-5 z-50 w-11 h-11 rounded-full bg-zinc-900/90 border border-white/15 text-zinc-200 hover:text-white hover:border-white/35 flex items-center justify-center transition-colors"
      >
        <X className="w-5 h-5" />
      </button>

      {hasMultiple && (
        <>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onPrev();
            }}
            aria-label="Previous project"
            className="fixed left-3 sm:left-6 top-1/2 -translate-y-1/2 z-50 w-11 h-11 rounded-full bg-zinc-900/90 border border-white/15 text-zinc-200 hover:text-white flex items-center justify-center transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onNext();
            }}
            aria-label="Next project"
            className="fixed right-3 sm:right-6 top-1/2 -translate-y-1/2 z-50 w-11 h-11 rounded-full bg-zinc-900/90 border border-white/15 text-zinc-200 hover:text-white flex items-center justify-center transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </>
      )}

      <div
        className="w-full max-w-4xl bg-[#111114] border border-white/12 rounded-2xl overflow-hidden shadow-2xl grid grid-cols-1 md:grid-cols-12"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="md:col-span-7 aspect-square md:aspect-auto md:min-h-[440px] bg-[#09090B]">
          <SpecimenArtwork
            project={project}
            accentColor={accentColor}
            secondaryAccent={secondaryAccent}
          />
        </div>

        <div className="md:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6 border-t md:border-t-0 md:border-l border-white/10">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">
              {categoryName && <span>{categoryName}</span>}
              {categoryName && <span aria-hidden="true">·</span>}
              <span>{project.industry}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono-tabular">{project.year}</span>
            </div>

            <h3 className="mt-3 font-display text-2xl font-bold text-zinc-100 tracking-tight">
              {project.title}
            </h3>

            <p className="mt-1 text-sm font-medium text-zinc-300">{project.client}</p>

            <p className="mt-4 text-sm text-zinc-400 leading-relaxed">{project.description}</p>
          </div>

          {project.palette && project.palette.length > 0 && (
            <div className="pt-5 border-t border-white/10">
              <p className="text-xs text-zinc-400 mb-2.5">Color Architecture</p>
              <div className="flex items-center gap-2.5">
                {project.palette.map((hex, idx) => (
                  <div key={idx} className="flex items-center gap-1.5">
                    <span
                      className="w-5 h-5 rounded-md border border-white/15"
                      style={{ backgroundColor: hex }}
                    />
                    <span className="text-[11px] font-mono-tabular text-zinc-400">{hex}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
