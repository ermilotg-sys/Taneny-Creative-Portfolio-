import React from 'react';
import { Trash2, Upload } from 'lucide-react';
import { DesignTool } from '../types/portfolio';
import { EditableText } from './EditableText';

interface DesignToolRingProps {
  tool: DesignTool;
  accentColor: string;
  secondaryAccent: string;
  editMode: boolean;
  onUpdate: (patch: Partial<DesignTool>) => void;
  onDelete: () => void;
  onUploadIcon: (file: File) => void;
}

export const DesignToolRing: React.FC<DesignToolRingProps> = ({
  tool,
  accentColor,
  secondaryAccent,
  editMode,
  onUpdate,
  onDelete,
  onUploadIcon,
}) => {
  const radius = 42;
  const circumference = 2 * Math.PI * radius;
  const clamped = Math.max(0, Math.min(100, tool.proficiency));
  const strokeDashoffset = circumference - (clamped / 100) * circumference;
  const gradientId = `ring-grad-${tool.id}`;

  return (
    <div className="group relative flex flex-col items-center text-center">
      {editMode && (
        <button
          type="button"
          onClick={onDelete}
          aria-label={`Remove ${tool.name}`}
          className="absolute -top-2 -right-2 z-20 w-7 h-7 rounded-full bg-zinc-900 border border-white/15 text-zinc-400 hover:text-red-400 hover:border-red-400/50 flex items-center justify-center transition-colors"
        >
          <Trash2 className="w-3.5 h-3.5" />
        </button>
      )}

      <div className="relative w-24 h-24 sm:w-28 sm:h-28 flex items-center justify-center">
        <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
          <defs>
            <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={secondaryAccent} />
              <stop offset="100%" stopColor={accentColor} />
            </linearGradient>
          </defs>
          <circle
            cx="50"
            cy="50"
            r={radius}
            fill="none"
            stroke="rgba(255,255,255,0.08)"
            strokeWidth="6"
          />
          <circle
            cx="50"
            cy="50"
            r={radius}
            fill="none"
            stroke={`url(#${gradientId})`}
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            className="transition-all duration-500 ease-out"
          />
        </svg>

        {/* Center icon */}
        <div className="absolute inset-0 flex items-center justify-center">
          {tool.customIconUrl ? (
            <img
              src={tool.customIconUrl}
              alt={tool.name}
              referrerPolicy="no-referrer"
              className="w-9 h-9 object-contain rounded"
            />
          ) : (
            renderToolGlyph(tool.iconKey, tool.name)
          )}

          {editMode && (
            <label
              title="Upload tool icon"
              className="absolute inset-3 rounded-full bg-black/75 opacity-0 group-hover:opacity-100 flex items-center justify-center cursor-pointer transition-opacity text-xs text-white"
            >
              <Upload className="w-4 h-4" />
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) onUploadIcon(file);
                }}
              />
            </label>
          )}
        </div>
      </div>

      <EditableText
        value={tool.name}
        onChange={(val) => onUpdate({ name: val })}
        editMode={editMode}
        as="span"
        className="mt-3 text-sm font-medium text-zinc-200"
        placeholder="Tool name"
      />

      {editMode ? (
        <div className="mt-2 flex items-center gap-2 w-28">
          <input
            type="range"
            min={10}
            max={100}
            value={tool.proficiency}
            onChange={(e) => onUpdate({ proficiency: Number(e.target.value) })}
            style={{ accentColor }}
            className="w-full cursor-pointer"
            aria-label={`${tool.name} proficiency`}
          />
          <span className="font-mono-tabular text-xs text-zinc-400 w-8 text-right">
            {tool.proficiency}%
          </span>
        </div>
      ) : (
        <span className="mt-0.5 font-mono-tabular text-xs text-zinc-500">
          {tool.proficiency}%
        </span>
      )}
    </div>
  );
};

function renderToolGlyph(iconKey: string, name: string) {
  switch (iconKey) {
    case 'corel':
      return (
        <svg viewBox="0 0 24 24" className="w-7 h-7 text-zinc-100" fill="none" stroke="currentColor" strokeWidth="1.7">
          <path d="M12 3C7.5 7 7.5 13 12 18C16.5 13 16.5 7 12 3Z" />
          <path d="M12 18L10 21H14L12 18Z" fill="currentColor" />
        </svg>
      );
    case 'ps':
      return (
        <span className="font-display font-bold text-xl tracking-tight text-zinc-100">Ps</span>
      );
    case 'ai':
      return (
        <span className="font-display font-bold text-xl tracking-tight text-zinc-100">Ai</span>
      );
    case 'capcut':
      return (
        <svg viewBox="0 0 24 24" className="w-7 h-7 text-zinc-100" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M4 7L20 17M4 17L20 7" strokeLinecap="round" />
          <rect x="4" y="6" width="16" height="12" rx="2" strokeOpacity="0.4" />
        </svg>
      );
    case 'gpt':
      return (
        <svg viewBox="0 0 24 24" className="w-7 h-7 text-zinc-100" fill="none" stroke="currentColor" strokeWidth="1.6">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 3v5M12 16v5M4.2 7.5l4.3 2.5M15.5 14l4.3 2.5M19.8 7.5l-4.3 2.5M8.5 14l-4.3 2.5" />
        </svg>
      );
    default:
      return (
        <span className="font-display font-bold text-lg text-zinc-100">
          {name.slice(0, 2).toUpperCase()}
        </span>
      );
  }
}
