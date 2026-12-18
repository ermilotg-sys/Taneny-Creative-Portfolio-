import React, { useState } from 'react';
import { ArrowDownRight, ImagePlus, RotateCcw } from 'lucide-react';
import { EditableText } from './EditableText';

interface HeroFolderProps {
  disciplines: string;
  folderTitle: string;
  year: string;
  logoUrl: string;
  customFolderImageUrl?: string;
  showRedEmblemOnFolder: boolean;
  accentColor: string;
  editMode: boolean;
  onUpdateHero: (patch: {
    disciplines?: string;
    folderTitle?: string;
    year?: string;
    folderCustomImageUrl?: string;
    showRedEmblemOnFolder?: boolean;
  }) => void;
  onUploadFolderImage: (file: File) => void;
}

export const HeroFolder: React.FC<HeroFolderProps> = ({
  disciplines,
  folderTitle,
  year,
  logoUrl,
  customFolderImageUrl,
  showRedEmblemOnFolder,
  accentColor,
  editMode,
  onUpdateHero,
  onUploadFolderImage,
}) => {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (editMode) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -py * 7, y: px * 7 });
  };

  const resetTilt = () => setTilt({ x: 0, y: 0 });

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={resetTilt}
      className="relative w-full max-w-[540px] mx-auto select-none"
      style={{ perspective: '1200px' }}
    >
      {/* Subtle radial glow behind folder */}
      <div
        className="absolute -inset-6 rounded-3xl opacity-25 blur-3xl pointer-events-none"
        style={{
          background: `radial-gradient(circle at 60% 40%, ${accentColor}, transparent 70%)`,
        }}
      />

      <div
        className="relative transition-transform duration-200 ease-out"
        style={{
          transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        }}
      >
        {/* Back folder sheet + top-right angled folder tab */}
        <div className="relative flex justify-end pr-0">
          <div className="w-[38%] h-10 rounded-t-2xl bg-gradient-to-b from-[#3A3A40] to-[#232328] border-t border-x border-white/15 flex items-center justify-end px-4">
            {showRedEmblemOnFolder && logoUrl && (
              <img
                src={logoUrl}
                alt="Studio emblem"
                referrerPolicy="no-referrer"
                className="w-5 h-5 object-contain mix-blend-lighten opacity-90"
              />
            )}
          </div>
        </div>

        {/* Back folder body upper lip */}
        <div className="relative -mt-px rounded-tl-2xl rounded-tr-none bg-gradient-to-b from-[#2A2A2F] to-[#19191D] border-t border-x border-white/12 pt-4 pb-10 px-6 shadow-2xl">
          <div className="flex items-center justify-between">
            <ArrowDownRight className="w-5 h-5 text-zinc-400" strokeWidth={2} />
            {editMode && (
              <div className="flex items-center gap-2">
                <label className="cursor-pointer inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded bg-white/10 hover:bg-white/15 text-zinc-200 transition-colors">
                  <ImagePlus className="w-3.5 h-3.5" />
                  <span>Cover Image</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) onUploadFolderImage(f);
                    }}
                  />
                </label>
                {customFolderImageUrl && (
                  <button
                    type="button"
                    onClick={() => onUpdateHero({ folderCustomImageUrl: undefined })}
                    className="inline-flex items-center gap-1 text-xs px-2 py-1 rounded bg-white/10 hover:bg-white/15 text-zinc-300"
                    title="Restore metallic folder surface"
                  >
                    <RotateCcw className="w-3 h-3" />
                  </button>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Front folder pocket */}
        <div className="relative -mt-8">
          {/* Front folder pocket left-to-mid tab */}
          <div className="w-[62%] h-7 rounded-t-xl bg-gradient-to-b from-[#2C2C31] to-[#1F1F23] border-t border-x border-white/12" />

          {/* Main front pocket face */}
          <div className="relative -mt-px rounded-b-2xl rounded-tr-2xl bg-gradient-to-br from-[#232328] via-[#151518] to-[#0C0C0E] border border-white/12 shadow-[0_32px_70px_-15px_rgba(0,0,0,0.85)] overflow-hidden min-h-[250px] sm:min-h-[285px] flex flex-col justify-between p-7 sm:p-9">
            {customFolderImageUrl && (
              <>
                <img
                  src={customFolderImageUrl}
                  alt="Portfolio cover visual"
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover opacity-55"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/30" />
              </>
            )}

            {/* Subtle anodized sheen line */}
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent" />

            <div className="relative z-10 pt-2">
              <EditableText
                value={disciplines}
                onChange={(val) => onUpdateHero({ disciplines: val })}
                editMode={editMode}
                as="p"
                className="text-xs sm:text-sm text-zinc-300 tracking-wide font-medium"
                placeholder="Your Disciplines (e.g. Art Director · Brand Designer)"
              />

              <EditableText
                value={folderTitle}
                onChange={(val) => onUpdateHero({ folderTitle: val })}
                editMode={editMode}
                as="div"
                className="mt-2 font-display font-extrabold text-5xl sm:text-6xl tracking-tight text-zinc-100 leading-none"
                placeholder="Portfolio"
              />
            </div>

            <div className="relative z-10 flex items-end justify-between pt-10">
              <div className="flex items-center gap-2.5">
                <span
                  className="inline-block w-7 h-0.5 rounded-full"
                  style={{ backgroundColor: accentColor }}
                />
                <span className="text-xs text-zinc-400 font-medium">Selected Archive</span>
              </div>

              <EditableText
                value={year}
                onChange={(val) => onUpdateHero({ year: val })}
                editMode={editMode}
                as="span"
                className="font-mono-tabular text-xs sm:text-sm text-zinc-400 font-medium"
                placeholder="2026"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
