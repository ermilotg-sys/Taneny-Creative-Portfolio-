import React, { useState } from 'react';
import { Check, Menu, Pencil, Upload, X } from 'lucide-react';
import { PortfolioData } from '../types/portfolio';
import { EditableText } from './EditableText';

interface HeaderProps {
  data: PortfolioData;
  activeSection: string;
  editMode: boolean;
  onToggleEditMode: () => void;
  onUpdateBrand: (patch: Partial<PortfolioData['brand']>) => void;
  onUpdateNav: (patch: Partial<PortfolioData['navigation']>) => void;
  onUploadBrandLogo: (file: File) => void;
}

export const Header: React.FC<HeaderProps> = ({
  data,
  activeSection,
  editMode,
  onToggleEditMode,
  onUpdateBrand,
  onUpdateNav,
  onUploadBrandLogo,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: Array<{ id: string; key: keyof PortfolioData['navigation']; label: string }> = [
    { id: 'home', key: 'home', label: data.navigation.home },
    { id: 'about', key: 'about', label: data.navigation.about },
    { id: 'why-me', key: 'whyMe', label: data.navigation.whyMe },
    { id: 'projects', key: 'projects', label: data.navigation.projects },
    { id: 'contact', key: 'contact', label: data.navigation.contact },
  ];

  const isDefaultRedLogo = data.brand.logoUrl.includes('IMG_20261211_155010_903_430f28c1');

  return (
    <header className="sticky top-0 z-40 w-full bg-[#050506]/90 backdrop-blur-md border-b border-white/[0.08]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Top-Left Red Logo + Single-line Wordmark */}
        <div className="flex items-center gap-3 min-w-0 shrink-0">
          <div className="relative group shrink-0">
            <a
              href="#home"
              aria-label={data.brand.studioName}
              className="flex items-center justify-center w-10 h-10 rounded-lg overflow-hidden bg-black border border-white/15"
            >
              <img
                src={data.brand.logoUrl}
                alt={`${data.brand.studioName} logo`}
                referrerPolicy="no-referrer"
                className={`w-8 h-8 object-contain ${isDefaultRedLogo ? 'mix-blend-lighten scale-110' : ''}`}
              />
            </a>
            {editMode && (
              <label
                title="Change top-left logo"
                className="absolute inset-0 rounded-lg bg-black/80 opacity-0 group-hover:opacity-100 flex items-center justify-center cursor-pointer transition-opacity"
              >
                <Upload className="w-4 h-4 text-white" />
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) onUploadBrandLogo(file);
                  }}
                />
              </label>
            )}
          </div>

          {editMode ? (
            <EditableText
              value={data.brand.studioName}
              onChange={(val) => onUpdateBrand({ studioName: val })}
              editMode={editMode}
              as="span"
              className="font-display font-bold text-base tracking-tight text-zinc-100 whitespace-nowrap shrink-0"
              placeholder="STUDIO NAME"
            />
          ) : (
            <a
              href="#home"
              className="font-display font-bold text-base tracking-tight text-zinc-100 hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              {data.brand.studioName}
            </a>
          )}
        </div>

        {/* Zone 2: Clean Single-Line Navigation Links */}
        <nav className="hidden md:flex items-center gap-7" aria-label="Primary navigation">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return editMode ? (
              <EditableText
                key={item.id}
                value={item.label}
                onChange={(val) => onUpdateNav({ [item.key]: val })}
                editMode={editMode}
                as="span"
                className="text-sm font-medium text-zinc-300 whitespace-nowrap shrink-0"
              />
            ) : (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`relative py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                  isActive ? 'text-white' : 'text-zinc-400 hover:text-zinc-100'
                }`}
              >
                {item.label}
                <span
                  className={`absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full transition-opacity duration-200 ${
                    isActive ? 'opacity-100' : 'opacity-0'
                  }`}
                  style={{ backgroundColor: data.brand.accentColor }}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleEditMode}
            style={!editMode ? { borderColor: `${data.brand.accentColor}80` } : undefined}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
              editMode
                ? 'bg-emerald-600 hover:bg-emerald-500 text-white'
                : 'bg-[#0C0C0E] hover:bg-[#16161A] text-zinc-100 border'
            }`}
          >
            {editMode ? (
              <>
                <Check className="w-3.5 h-3.5" />
                <span>Done Editing</span>
              </>
            ) : (
              <>
                <Pencil className="w-3.5 h-3.5" />
                <span>Edit Portfolio</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="md:hidden w-10 h-10 rounded-lg flex items-center justify-center text-zinc-300 hover:text-white hover:bg-white/10 transition-colors"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-white/10 bg-[#0B0B0E] px-6 py-4 flex flex-col gap-3">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={() => setMobileMenuOpen(false)}
              className={`py-2 text-sm font-medium transition-colors ${
                activeSection === item.id ? 'text-white' : 'text-zinc-400'
              }`}
            >
              {item.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
};
