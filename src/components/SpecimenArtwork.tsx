import React, { useState } from 'react';
import { ProjectItem } from '../types/portfolio';

interface SpecimenArtworkProps {
  project: ProjectItem;
  accentColor: string;
  secondaryAccent: string;
  className?: string;
}

export const SpecimenArtwork: React.FC<SpecimenArtworkProps> = ({
  project,
  accentColor,
  secondaryAccent,
  className = '',
}) => {
  const [imgError, setImgError] = useState(false);

  if (project.imageUrl && !imgError) {
    const isLogoCategory = project.categoryId === 'logo-design';
    const isDefaultRedLogo = project.imageUrl.includes('IMG_20261211_155010_903_430f28c1');

    return (
      <div
        className={`relative w-full h-full flex items-center justify-center overflow-hidden ${
          project.surface === 'light' ? 'bg-[#FAFAFA]' : 'bg-[#0D0D0F]'
        } ${className}`}
      >
        <img
          src={project.imageUrl}
          alt={`${project.title} — ${project.client}`}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className={
            isLogoCategory
              ? `max-w-[74%] max-h-[74%] object-contain transition-transform duration-300 group-hover:scale-105 ${
                  isDefaultRedLogo && project.surface === 'dark' ? 'mix-blend-lighten' : ''
                }`
              : 'w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]'
          }
        />
      </div>
    );
  }

  return (
    <div
      className={`relative w-full h-full flex items-center justify-center overflow-hidden ${
        project.surface === 'light' ? 'bg-[#FAFAFA] text-zinc-900' : 'bg-[#0E0E11] text-zinc-100'
      } ${className}`}
    >
      {renderVectorSpecimen(project, accentColor, secondaryAccent)}
    </div>
  );
};

function renderVectorSpecimen(
  project: ProjectItem,
  accentColor: string,
  secondaryAccent: string
) {
  const palette = project.palette ?? [accentColor, secondaryAccent, '#27272A'];

  switch (project.specimenKey) {
    case 'red-mark':
      return (
        <svg viewBox="0 0 120 120" className="w-28 h-28" aria-hidden="true">
          <path d="M26 28 H44 V46 A18 18 0 0 1 26 28 Z" fill={accentColor} />
          <path d="M62 28 C47 28 38 39 38 56 V66 C38 83 47 94 62 94 H64 V28 H62 Z" fill={accentColor} />
          <path d="M64 28 H88 V46 C74 46 66 38 64 28 Z" fill={accentColor} />
          <path d="M64 94 H88 V76 C74 76 66 84 64 94 Z" fill={accentColor} />
        </svg>
      );

    case 'novaire':
      return (
        <div className="flex flex-col items-center justify-center text-center px-4 select-none">
          <svg viewBox="0 0 80 64" className="w-16 h-14 mb-2" aria-hidden="true">
            <rect x="28" y="10" width="7" height="36" fill={secondaryAccent} />
            <polygon points="39,4 47,12 47,46 39,46" fill={secondaryAccent} opacity="0.85" />
            <path d="M20 48 L34 16 L46 48" stroke="#F4F4F5" strokeWidth="2.5" fill="none" />
          </svg>
          <span className="font-display tracking-[0.28em] text-sm font-semibold text-zinc-100">
            NOVAIRE
          </span>
          <span className="text-[9px] tracking-[0.3em] text-zinc-400 mt-1">REAL ESTATE</span>
        </div>
      );

    case 'adcruiz-box':
      return (
        <div className="w-28 h-28 border-[3.5px] border-zinc-900 p-2.5 flex flex-col justify-between select-none">
          <div className="flex justify-between font-display font-extrabold text-2xl leading-none tracking-tighter text-zinc-900">
            <span>A</span>
            <span>D</span>
            <span>C</span>
          </div>
          <div className="flex items-end justify-between font-display font-extrabold text-2xl leading-none tracking-tighter text-zinc-900">
            <span>R</span>
            <span>U</span>
            <span className="flex items-center gap-1">
              Z
              <span
                className="inline-block w-2.5 h-2.5 rounded-full"
                style={{ backgroundColor: accentColor }}
              />
            </span>
          </div>
        </div>
      );

    case 'apex-mark':
      return (
        <div className="relative w-full h-full flex items-center justify-center">
          <div
            className="absolute inset-4 opacity-20"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(255,255,255,0.18) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.18) 1px, transparent 1px)',
              backgroundSize: '20px 20px',
            }}
          />
          <svg viewBox="0 0 120 100" className="w-24 h-20 relative z-10" aria-hidden="true">
            <path d="M60 16 L96 80 H72 L56 50 L42 80 H24 Z" fill="#F4F4F5" />
            <circle cx="64" cy="70" r="6" fill={accentColor} />
          </svg>
        </div>
      );

    case 'studio-28':
      return (
        <div className="w-28 h-32 border-[2.5px] border-zinc-900 -skew-y-3 flex flex-col items-center justify-center px-3 select-none">
          <span className="font-display font-extrabold text-4xl tracking-tighter text-zinc-900 leading-none">
            28
          </span>
          <span className="text-xs italic font-medium text-zinc-700 mt-1 tracking-wide">
            Studio
          </span>
        </div>
      );

    case 'walfog':
      return (
        <div className="flex flex-col items-center justify-center select-none">
          <svg viewBox="0 0 120 72" className="w-28 h-16" aria-hidden="true">
            <path d="M16 40 L48 16 L80 40" stroke="#1E3A8A" strokeWidth="4" fill="none" />
            <rect x="26" y="38" width="44" height="24" stroke="#1E3A8A" strokeWidth="3.5" fill="none" />
            <polygon points="52,18 96,18 104,38 60,38" fill="#0284C7" />
            <line x1="66" y1="18" x2="72" y2="38" stroke="#FAFAFA" strokeWidth="1.5" />
            <line x1="80" y1="18" x2="86" y2="38" stroke="#FAFAFA" strokeWidth="1.5" />
            <line x1="56" y1="28" x2="100" y2="28" stroke="#FAFAFA" strokeWidth="1.5" />
          </svg>
          <span className="font-display font-extrabold text-lg tracking-tight text-[#1E3A8A]">
            Wal<span style={{ color: secondaryAccent }}>FOG</span>
          </span>
        </div>
      );

    case 'mk-slant':
      return (
        <svg viewBox="0 0 140 80" className="w-28 h-16" aria-hidden="true">
          <g transform="skewX(-16) translate(20, 12)">
            <rect x="8" y="8" width="12" height="44" fill="#F4F4F5" />
            <rect x="26" y="8" width="12" height="44" fill="#F4F4F5" />
            <path d="M48 8 H76 V20 H60 V40 H76 V52 H48 Z" fill="#F4F4F5" />
            <rect x="84" y="40" width="12" height="12" fill={accentColor} />
          </g>
        </svg>
      );

    case 'lb-beauty':
      return (
        <div className="flex flex-col items-center justify-center select-none">
          <svg viewBox="0 0 100 100" className="w-24 h-24" aria-hidden="true">
            <text
              x="22"
              y="66"
              fill="#F4F4F5"
              fontSize="44"
              fontFamily="Georgia, serif"
              fontWeight="400"
            >
              L
            </text>
            <text
              x="44"
              y="76"
              fill="#F4F4F5"
              fontSize="44"
              fontFamily="Georgia, serif"
              fontWeight="400"
            >
              B
            </text>
            <path d="M52 16 C64 26 66 44 54 58" stroke={secondaryAccent} strokeWidth="2.5" fill="none" />
            <ellipse cx="64" cy="24" rx="5" ry="2.5" transform="rotate(-35 64 24)" fill={secondaryAccent} />
          </svg>
        </div>
      );

    case 'necto':
      return (
        <div className="flex flex-col items-center justify-center select-none">
          <span className="font-display font-extrabold text-3xl tracking-tight text-[#65A30D]">
            Necto
          </span>
          <div className="w-16 h-1.5 rounded-full bg-[#EA580C]/80 mt-1" />
        </div>
      );

    case 'identity-novaire':
      return (
        <div className="w-full h-full p-5 bg-[#121316] flex flex-col justify-between gap-3">
          <div className="grid grid-cols-5 gap-3 flex-1">
            <div className="col-span-3 bg-[#1E3A2A] rounded-lg p-4 flex flex-col justify-between border border-white/10">
              <div className="flex items-center justify-between">
                <span className="font-display tracking-[0.22em] text-xs font-semibold text-zinc-100">
                  NOVAIRE
                </span>
                <span className="text-[10px] font-mono-tabular text-zinc-300">SIGNAGE</span>
              </div>
              <div className="my-auto">
                <p className="font-display text-lg font-semibold text-white leading-snug">
                  Modern Real Estate
                </p>
                <p className="text-xs text-zinc-300 mt-1">Architectural Wayfinding &amp; Print</p>
              </div>
              <div className="text-[11px] text-emerald-200/80">www.novairerealestate.com</div>
            </div>
            <div className="col-span-2 bg-[#1A1A1E] rounded-lg p-4 flex flex-col justify-between border border-white/10">
              <div className="w-9 h-9 rounded-md bg-[#284B36] flex items-center justify-center text-xs font-bold text-amber-200">
                N
              </div>
              <div>
                <p className="text-xs font-medium text-zinc-200">Dream Apartments</p>
                <p className="text-[11px] text-zinc-400 mt-0.5">Social &amp; Display Kit</p>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-4 gap-2 h-8">
            {palette.slice(0, 4).map((hex, i) => (
              <div
                key={i}
                className="rounded flex items-center justify-center text-[10px] font-mono-tabular border border-white/10"
                style={{
                  backgroundColor: hex,
                  color: i === 3 ? '#18181B' : '#F4F4F5',
                }}
              >
                {hex}
              </div>
            ))}
          </div>
        </div>
      );

    case 'identity-vespera':
      return (
        <div className="w-full h-full p-5 bg-[#121215] flex flex-col justify-between gap-3">
          <div className="flex-1 rounded-lg bg-gradient-to-br from-[#1C1C21] to-[#0D0D10] border border-white/10 p-5 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="font-display tracking-[0.3em] text-xs font-semibold text-zinc-200">
                VESPERA
              </span>
              <span
                className="w-2.5 h-2.5 rounded-full"
                style={{ backgroundColor: accentColor }}
              />
            </div>
            <div>
              <p className="font-display text-xl font-bold text-white tracking-tight">
                Editorial Packaging System
              </p>
              <p className="text-xs text-zinc-400 mt-1">
                Foil-stamped boxes · Monogram seal · Lookbook grid
              </p>
            </div>
          </div>
          <div className="grid grid-cols-4 gap-2 h-8">
            {palette.slice(0, 4).map((hex, i) => (
              <div
                key={i}
                className="rounded flex items-center justify-center text-[10px] font-mono-tabular border border-white/10"
                style={{
                  backgroundColor: hex,
                  color: i === 2 ? '#18181B' : '#F4F4F5',
                }}
              >
                {hex}
              </div>
            ))}
          </div>
        </div>
      );

    case 'flyer-burger':
      return (
        <div className="w-full h-full p-5 bg-gradient-to-br from-[#B91C1C] via-[#991B1B] to-[#450A0A] flex flex-col justify-between text-white">
          <div className="flex items-center justify-between text-[11px] font-mono-tabular uppercase tracking-wider opacity-85">
            <span>Campaign Series</span>
            <span>06 Flyers</span>
          </div>
          <div>
            <p className="font-display font-extrabold text-2xl leading-tight tracking-tight">
              PURE. FRESH. BOLD.
            </p>
            <p className="text-xs text-red-100/85 mt-1.5">
              Mega Combo &amp; Crispy Launch Social Grid
            </p>
          </div>
          <div className="flex items-center justify-between pt-3 border-t border-white/20 text-xs">
            <span className="font-semibold">Yummy Burger</span>
            <span className="font-mono-tabular text-amber-300">2026</span>
          </div>
        </div>
      );

    case 'flyer-estate':
      return (
        <div className="w-full h-full p-5 bg-gradient-to-br from-[#14532D] via-[#0F3D21] to-[#091E12] flex flex-col justify-between text-white">
          <div className="flex items-center justify-between text-[11px] font-mono-tabular uppercase tracking-wider text-emerald-200/80">
            <span>Real Estate</span>
            <span>Now Selling</span>
          </div>
          <div>
            <p className="font-display font-extrabold text-2xl leading-tight tracking-tight">
              PRIME ESTATE
            </p>
            <p className="text-xs text-emerald-100/80 mt-1.5">
              Luxury apartment pricing &amp; launch flyer grid
            </p>
          </div>
          <div className="flex items-center justify-between pt-3 border-t border-white/15 text-xs">
            <span className="font-semibold">Cruiz Estate</span>
            <span className="font-mono-tabular text-emerald-300">9 Variants</span>
          </div>
        </div>
      );

    case 'flyer-gas':
      return (
        <div className="w-full h-full p-5 bg-gradient-to-br from-[#1D4ED8] via-[#1E40AF] to-[#0F172A] flex flex-col justify-between text-white">
          <div className="flex items-center justify-between text-[11px] font-mono-tabular uppercase tracking-wider text-blue-200/85">
            <span>Utilities</span>
            <span>Delivery Grid</span>
          </div>
          <div>
            <p className="font-display font-extrabold text-2xl leading-tight tracking-tight">
              RELIABLE ENERGY
            </p>
            <p className="text-xs text-blue-100/85 mt-1.5">
              Multi-format retail awareness &amp; dispatch campaign
            </p>
          </div>
          <div className="flex items-center justify-between pt-3 border-t border-white/20 text-xs">
            <span className="font-semibold">ARB Gas</span>
            <span className="font-mono-tabular text-orange-300">2025</span>
          </div>
        </div>
      );

    case 'flyer-shawarma':
      return (
        <div className="w-full h-full p-5 bg-gradient-to-br from-[#EA580C] via-[#C2410C] to-[#431407] flex flex-col justify-between text-white">
          <div className="flex items-center justify-between text-[11px] font-mono-tabular uppercase tracking-wider text-orange-100/85">
            <span>Fast Casual</span>
            <span>Order Campaign</span>
          </div>
          <div>
            <p className="font-display font-extrabold text-2xl leading-tight tracking-tight">
              HOT. FRESH. IRRESISTIBLE.
            </p>
            <p className="text-xs text-orange-100/85 mt-1.5">
              9-tile social food promotion architecture
            </p>
          </div>
          <div className="flex items-center justify-between pt-3 border-t border-white/20 text-xs">
            <span className="font-semibold">Sony Shawarma</span>
            <span className="font-mono-tabular text-amber-200">2025</span>
          </div>
        </div>
      );

    case 'album-fire':
      return (
        <div className="w-full h-full p-5 bg-gradient-to-b from-[#450A0A] via-[#7F1D1D] to-[#09090B] flex flex-col items-center justify-between text-center text-white">
          <span className="text-[10px] font-mono-tabular tracking-[0.25em] text-red-200/70">
            SINGLE RELEASE
          </span>
          <div className="my-auto">
            <p className="font-display font-extrabold text-4xl tracking-widest text-red-100">
              FIRE
            </p>
            <div className="w-10 h-0.5 bg-red-400/70 mx-auto my-2" />
            <p className="text-xs tracking-widest text-red-200/90">SHINO BOY</p>
          </div>
          <span className="text-[10px] text-zinc-400">3000 × 3000 Cover Master</span>
        </div>
      );

    case 'album-dawn':
      return (
        <div className="w-full h-full p-5 bg-gradient-to-br from-[#4C1D95] via-[#6D28D9] to-[#F59E0B] flex flex-col justify-between text-white">
          <span className="text-[10px] font-mono-tabular tracking-[0.22em] text-amber-200">
            EP ARTWORK
          </span>
          <div>
            <p className="font-display font-extrabold text-2xl leading-tight">GOLDEN DAWN</p>
            <p className="text-xs text-purple-100/85 mt-1">Dfinity2k · Illustrated Cover</p>
          </div>
          <div className="text-[10px] font-mono-tabular text-white/75">Streaming Edition</div>
        </div>
      );

    case 'album-flex':
      return (
        <div className="w-full h-full p-5 bg-gradient-to-br from-[#1E3A8A] via-[#09090B] to-[#18181B] flex flex-col justify-between text-white">
          <span className="text-[10px] font-mono-tabular tracking-[0.22em] text-amber-400">
            COVER DIRECTION
          </span>
          <div>
            <p className="font-display font-extrabold text-2xl leading-tight">
              EVIDENCE + FLEX
            </p>
            <p className="text-xs text-zinc-300 mt-1">Morano × Kabanger</p>
          </div>
          <div className="text-[10px] font-mono-tabular text-zinc-400">Editorial Cover</div>
        </div>
      );

    case 'illust-believe':
      return (
        <div className="w-full h-full p-5 bg-gradient-to-br from-[#991B1B] via-[#7F1D1D] to-[#18181B] flex flex-col justify-between text-white">
          <span className="text-[10px] font-mono-tabular tracking-[0.22em] text-red-200/80">
            DIGITAL ART
          </span>
          <div>
            <p className="font-display font-extrabold text-3xl tracking-tight">BELIEVE</p>
            <p className="text-xs text-red-100/80 mt-1">Editorial Portrait &amp; Poster Layout</p>
          </div>
          <span className="text-[10px] text-red-200/70">Custom Commission</span>
        </div>
      );

    case 'illust-mascot':
      return (
        <div className="w-full h-full p-5 bg-[#FAFAFA] text-zinc-900 flex flex-col justify-between">
          <span className="text-[10px] font-mono-tabular tracking-[0.22em] text-zinc-500">
            CHARACTER IP
          </span>
          <div>
            <p className="font-display font-extrabold text-3xl tracking-tight text-red-600">
              GASTROS
            </p>
            <p className="text-xs text-zinc-600 mt-1">Streetwear Mascot Vector Illustration</p>
          </div>
          <span className="text-[10px] text-zinc-500">Apparel Print Ready</span>
        </div>
      );

    default:
      return (
        <div className="w-full h-full p-5 bg-gradient-to-br from-[#18181B] via-[#111114] to-[#09090B] flex flex-col justify-between text-zinc-100">
          <span className="text-[10px] font-mono-tabular tracking-[0.22em] text-zinc-400">
            {project.industry}
          </span>
          <div>
            <p className="font-display font-bold text-xl leading-snug">{project.title}</p>
            <p className="text-xs text-zinc-400 mt-1">{project.client}</p>
          </div>
          <span className="text-[10px] font-mono-tabular text-zinc-500">{project.year}</span>
        </div>
      );
  }
}
