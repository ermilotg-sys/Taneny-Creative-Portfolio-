import React, { useState } from 'react';
import { Trash2, Upload, X } from 'lucide-react';
import { ProjectCategory, ProjectItem } from '../types/portfolio';
import { processImageUpload } from '../utils/imageUpload';
import { SpecimenArtwork } from './SpecimenArtwork';

interface ProjectEditorModalProps {
  project: ProjectItem | null; // null means creating a new project
  defaultCategoryId: string;
  categories: ProjectCategory[];
  accentColor: string;
  secondaryAccent: string;
  onSave: (item: ProjectItem) => void;
  onDelete?: (id: string) => void;
  onClose: () => void;
}

export const ProjectEditorModal: React.FC<ProjectEditorModalProps> = ({
  project,
  defaultCategoryId,
  categories,
  accentColor,
  secondaryAccent,
  onSave,
  onDelete,
  onClose,
}) => {
  const isNew = !project;
  const [form, setForm] = useState<ProjectItem>(
    project ?? {
      id: `proj-${Date.now()}`,
      categoryId: defaultCategoryId,
      title: 'New Project Showcase',
      client: 'Client Name',
      industry: 'Brand Identity',
      year: '2026',
      description: 'Describe the creative strategy, visual mark, and final deliverables.',
      surface: 'dark',
      specimenKey: 'default',
      palette: [accentColor, secondaryAccent, '#18181B'],
    }
  );

  const [uploadError, setUploadError] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  const handleFileChange = async (file: File) => {
    setUploadError(null);
    setIsUploading(true);
    try {
      const dataUrl = await processImageUpload(file, 1200, 0.86);
      setForm((prev) => ({ ...prev, imageUrl: dataUrl }));
    } catch (err) {
      setUploadError(err instanceof Error ? err.message : 'Upload failed.');
    } finally {
      setIsUploading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(form);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-[#111114] border border-white/12 rounded-2xl shadow-2xl overflow-hidden my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
          <h3 className="font-display text-lg font-semibold text-zinc-100">
            {isNew ? 'Add Project or Logo' : 'Edit Project Details'}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close editor"
            className="w-9 h-9 rounded-lg flex items-center justify-center text-zinc-400 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5 max-h-[82vh] overflow-y-auto">
          {/* Preview + Image Upload */}
          <div className="grid grid-cols-1 sm:grid-cols-5 gap-5 items-center">
            <div className="sm:col-span-2 aspect-square rounded-xl overflow-hidden border border-white/10 bg-[#09090B]">
              <SpecimenArtwork
                project={form}
                accentColor={accentColor}
                secondaryAccent={secondaryAccent}
              />
            </div>

            <div className="sm:col-span-3 space-y-3">
              <label className="block text-xs font-medium text-zinc-300">
                Upload Logo, Flyer, or Project Artwork
              </label>

              <label className="flex items-center justify-center gap-2 w-full px-4 py-3 rounded-xl border border-dashed border-white/20 hover:border-white/40 bg-white/[0.03] hover:bg-white/[0.06] text-sm text-zinc-200 cursor-pointer transition-colors">
                <Upload className="w-4 h-4" />
                <span>{isUploading ? 'Processing image...' : 'Choose PNG, SVG, JPG, or WebP'}</span>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) handleFileChange(file);
                  }}
                />
              </label>

              {uploadError && <p className="text-xs text-red-400">{uploadError}</p>}

              <div className="flex items-center gap-2">
                <input
                  type="url"
                  value={form.imageUrl && !form.imageUrl.startsWith('data:') ? form.imageUrl : ''}
                  onChange={(e) => setForm((prev) => ({ ...prev, imageUrl: e.target.value || undefined }))}
                  placeholder="Or paste an image URL..."
                  className="flex-1 bg-zinc-900 border border-white/10 rounded-lg px-3 py-2 text-xs text-zinc-200 placeholder:text-zinc-500 focus:outline-none focus:border-white/30"
                />
                {form.imageUrl && (
                  <button
                    type="button"
                    onClick={() => setForm((prev) => ({ ...prev, imageUrl: undefined }))}
                    className="px-3 py-2 rounded-lg text-xs text-zinc-300 bg-white/5 hover:bg-white/10 border border-white/10 whitespace-nowrap shrink-0"
                  >
                    Clear Image
                  </button>
                )}
              </div>

              {/* Surface toggle (especially helpful for white vs black logo tiles) */}
              <div className="flex items-center gap-2 pt-1">
                <span className="text-xs text-zinc-400">Tile Background:</span>
                <button
                  type="button"
                  onClick={() => setForm((prev) => ({ ...prev, surface: 'dark' }))}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                    form.surface === 'dark'
                      ? 'bg-zinc-800 border-white/30 text-white'
                      : 'border-white/10 text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  Matte Black
                </button>
                <button
                  type="button"
                  onClick={() => setForm((prev) => ({ ...prev, surface: 'light' }))}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                    form.surface === 'light'
                      ? 'bg-white border-white text-zinc-900'
                      : 'border-white/10 text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  Crisp White
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-zinc-400 mb-1.5">Project Title</label>
              <input
                type="text"
                required
                value={form.title}
                onChange={(e) => setForm((prev) => ({ ...prev, title: e.target.value }))}
                className="w-full bg-zinc-900 border border-white/10 rounded-lg px-3.5 py-2 text-sm text-zinc-100 focus:outline-none focus:border-white/30"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-400 mb-1.5">Category</label>
              <select
                value={form.categoryId}
                onChange={(e) => setForm((prev) => ({ ...prev, categoryId: e.target.value }))}
                className="w-full bg-zinc-900 border border-white/10 rounded-lg px-3.5 py-2 text-sm text-zinc-100 focus:outline-none focus:border-white/30"
              >
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-400 mb-1.5">
                Client / Campaign Name
              </label>
              <input
                type="text"
                value={form.client}
                onChange={(e) => setForm((prev) => ({ ...prev, client: e.target.value }))}
                className="w-full bg-zinc-900 border border-white/10 rounded-lg px-3.5 py-2 text-sm text-zinc-100 focus:outline-none focus:border-white/30"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-zinc-400 mb-1.5">Industry</label>
                <input
                  type="text"
                  value={form.industry}
                  onChange={(e) => setForm((prev) => ({ ...prev, industry: e.target.value }))}
                  className="w-full bg-zinc-900 border border-white/10 rounded-lg px-3.5 py-2 text-sm text-zinc-100 focus:outline-none focus:border-white/30"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-zinc-400 mb-1.5">Year</label>
                <input
                  type="text"
                  value={form.year}
                  onChange={(e) => setForm((prev) => ({ ...prev, year: e.target.value }))}
                  className="w-full bg-zinc-900 border border-white/10 rounded-lg px-3.5 py-2 text-sm text-zinc-100 font-mono-tabular focus:outline-none focus:border-white/30"
                />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-zinc-400 mb-1.5">Description</label>
            <textarea
              rows={3}
              value={form.description}
              onChange={(e) => setForm((prev) => ({ ...prev, description: e.target.value }))}
              className="w-full bg-zinc-900 border border-white/10 rounded-lg px-3.5 py-2 text-sm text-zinc-100 focus:outline-none focus:border-white/30 resize-y"
            />
          </div>

          <div className="flex items-center justify-between pt-3 border-t border-white/10">
            {!isNew && onDelete ? (
              <button
                type="button"
                onClick={() => onDelete(form.id)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium text-red-400 hover:bg-red-500/10 transition-colors"
              >
                <Trash2 className="w-4 h-4" />
                <span>Delete Item</span>
              </button>
            ) : (
              <div />
            )}

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-lg text-xs font-medium text-zinc-300 hover:bg-white/5 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-lg text-xs font-semibold text-white transition-opacity hover:opacity-90"
                style={{ backgroundColor: accentColor }}
              >
                {isNew ? 'Add to Portfolio' : 'Save Changes'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
