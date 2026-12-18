import React, { useState } from 'react';
import { Download, Plus, RotateCcw, Upload, Image as ImageIcon } from 'lucide-react';
import { PortfolioData } from '../types/portfolio';
import { RED_LOGO_ASSET } from '../data/defaultPortfolio';

interface EditorToolbarProps {
  data: PortfolioData;
  onUpdateBrand: (patch: Partial<PortfolioData['brand']>) => void;
  onUploadBrandLogo: (file: File) => void;
  onAddProject: () => void;
  onExportJson: () => void;
  onImportJson: (file: File) => void;
  onResetDefaults: () => void;
}

export const EditorToolbar: React.FC<EditorToolbarProps> = ({
  data,
  onUpdateBrand,
  onUploadBrandLogo,
  onAddProject,
  onExportJson,
  onImportJson,
  onResetDefaults,
}) => {
  const [confirmReset, setConfirmReset] = useState(false);

  return (
    <div className="fixed bottom-4 inset-x-4 z-40 flex justify-center pointer-events-none">
      <div className="pointer-events-auto flex flex-wrap items-center justify-center gap-2 sm:gap-3 px-4 py-2.5 rounded-2xl bg-[#131317]/95 backdrop-blur-lg border border-white/15 shadow-[0_20px_50px_rgba(0,0,0,0.8)] max-w-full">
        <span className="text-xs font-medium text-amber-300 px-1.5 whitespace-nowrap">
          Edit Mode: Click any text, logo, or card
        </span>

        <div className="h-4 w-px bg-white/15 hidden sm:block" />

        {/* Accent Color Pickers */}
        <label className="flex items-center gap-1.5 text-xs text-zinc-300 cursor-pointer whitespace-nowrap">
          <span>Wine Red</span>
          <input
            type="color"
            value={data.brand.accentColor}
            onChange={(e) => onUpdateBrand({ accentColor: e.target.value })}
            className="w-6 h-6 rounded border border-white/20 bg-transparent cursor-pointer"
            aria-label="Primary wine red brand color"
          />
        </label>

        <label className="flex items-center gap-1.5 text-xs text-zinc-300 cursor-pointer whitespace-nowrap">
          <span>Highlight</span>
          <input
            type="color"
            value={data.brand.secondaryAccent}
            onChange={(e) => onUpdateBrand({ secondaryAccent: e.target.value })}
            className="w-6 h-6 rounded border border-white/20 bg-transparent cursor-pointer"
            aria-label="Secondary highlight color"
          />
        </label>

        <div className="h-4 w-px bg-white/15 hidden sm:block" />

        {/* Upload Top-Left Logo */}
        <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/15 text-xs font-medium text-zinc-100 cursor-pointer transition-colors whitespace-nowrap">
          <ImageIcon className="w-3.5 h-3.5" />
          <span>Swap Logo</span>
          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) onUploadBrandLogo(f);
            }}
          />
        </label>

        {data.brand.logoUrl !== RED_LOGO_ASSET && (
          <button
            type="button"
            onClick={() => onUpdateBrand({ logoUrl: RED_LOGO_ASSET })}
            className="px-2.5 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-xs text-zinc-300 whitespace-nowrap"
          >
            Use Red Logo
          </button>
        )}

        {/* Quick Add Project */}
        <button
          type="button"
          onClick={onAddProject}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-white transition-opacity hover:opacity-90 whitespace-nowrap"
          style={{ backgroundColor: data.brand.accentColor }}
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add Logo / Work</span>
        </button>

        {/* Export / Import */}
        <button
          type="button"
          onClick={onExportJson}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-xs text-zinc-200 transition-colors whitespace-nowrap"
          title="Download backup of your edited portfolio"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Export</span>
        </button>

        <label
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-xs text-zinc-200 cursor-pointer transition-colors whitespace-nowrap"
          title="Restore a saved portfolio JSON file"
        >
          <Upload className="w-3.5 h-3.5" />
          <span>Import</span>
          <input
            type="file"
            accept="application/json"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) onImportJson(f);
            }}
          />
        </label>

        {/* Two-click safe reset */}
        {confirmReset ? (
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => {
                onResetDefaults();
                setConfirmReset(false);
              }}
              className="px-2.5 py-1.5 rounded-lg bg-red-600 hover:bg-red-500 text-xs font-semibold text-white whitespace-nowrap"
            >
              Confirm Reset
            </button>
            <button
              type="button"
              onClick={() => setConfirmReset(false)}
              className="px-2 py-1.5 rounded-lg bg-white/10 text-xs text-zinc-300 whitespace-nowrap"
            >
              Cancel
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs text-zinc-400 hover:text-zinc-200 hover:bg-white/5 transition-colors whitespace-nowrap"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>
        )}
      </div>
    </div>
  );
};
