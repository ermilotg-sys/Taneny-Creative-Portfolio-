import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowDownRight,
  ArrowUpRight,
  BehanceIcon,
  Check,
  Copy,
  Globe,
  Instagram,
  Mail,
  Pencil,
  Phone,
  Plus,
  Trash2,
  Upload,
} from './components/Icons';
import { DEFAULT_PORTFOLIO_DATA } from './data/defaultPortfolio';
import {
  ContactChannel,
  DesignTool,
  PortfolioData,
  ProjectCategory,
  ProjectItem,
} from './types/portfolio';
import { processImageUpload } from './utils/imageUpload';
import { Header } from './components/Header';
import { HeroFolder } from './components/HeroFolder';
import { EditableText } from './components/EditableText';
import { DesignToolRing } from './components/DesignToolRing';
import { SpecimenArtwork } from './components/SpecimenArtwork';
import { ProjectLightbox } from './components/ProjectLightbox';
import { ProjectEditorModal } from './components/ProjectEditorModal';
import { EditorToolbar } from './components/EditorToolbar';

const STORAGE_KEY = 'taneny_creatives_portfolio_v2';

function loadSavedPortfolio(): PortfolioData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PORTFOLIO_DATA;
    const parsed = JSON.parse(raw) as Partial<PortfolioData>;
    return {
      ...DEFAULT_PORTFOLIO_DATA,
      ...parsed,
      brand: { ...DEFAULT_PORTFOLIO_DATA.brand, ...parsed.brand },
      navigation: { ...DEFAULT_PORTFOLIO_DATA.navigation, ...parsed.navigation },
      hero: { ...DEFAULT_PORTFOLIO_DATA.hero, ...parsed.hero },
      about: { ...DEFAULT_PORTFOLIO_DATA.about, ...parsed.about },
      whyMe: { ...DEFAULT_PORTFOLIO_DATA.whyMe, ...parsed.whyMe },
      projectsSection: {
        ...DEFAULT_PORTFOLIO_DATA.projectsSection,
        ...parsed.projectsSection,
      },
      contact: { ...DEFAULT_PORTFOLIO_DATA.contact, ...parsed.contact },
    };
  } catch {
    return DEFAULT_PORTFOLIO_DATA;
  }
}

export default function App() {
  const [data, setData] = useState<PortfolioData>(loadSavedPortfolio);
  const [editMode, setEditMode] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>('all');
  const [lightboxProject, setLightboxProject] = useState<ProjectItem | null>(null);
  const [editingProject, setEditingProject] = useState<ProjectItem | null | undefined>(undefined);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [newCategoryName, setNewCategoryName] = useState('');
  const [addingCategory, setAddingCategory] = useState(false);

  // Persist edits cleanly in localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      setToastMessage('Storage limit reached — export JSON backup to keep large images safe.');
    }
  }, [data]);

  // Sync CSS custom accent variables
  useEffect(() => {
    document.documentElement.style.setProperty('--accent-primary', data.brand.accentColor);
    document.documentElement.style.setProperty('--accent-secondary', data.brand.secondaryAccent);
  }, [data.brand.accentColor, data.brand.secondaryAccent]);

  // Active section scroll spy
  useEffect(() => {
    const sections = ['home', 'about', 'why-me', 'projects', 'contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-35% 0px -50% 0px' }
    );
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3200);
  };

  // Filtered projects for lightbox navigation & display
  const filteredProjects = useMemo(() => {
    if (selectedCategoryId === 'all') return data.projectsSection.items;
    return data.projectsSection.items.filter((item) => item.categoryId === selectedCategoryId);
  }, [data.projectsSection.items, selectedCategoryId]);

  const categoriesToRender = useMemo(() => {
    if (selectedCategoryId === 'all') return data.projectsSection.categories;
    return data.projectsSection.categories.filter((c) => c.id === selectedCategoryId);
  }, [data.projectsSection.categories, selectedCategoryId]);

  const handleUploadBrandLogo = async (file: File) => {
    try {
      const url = await processImageUpload(file, 512, 0.92);
      setData((prev) => ({ ...prev, brand: { ...prev.brand, logoUrl: url } }));
      showToast('Brand logo updated');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Logo upload failed');
    }
  };

  const handleUploadFolderImage = async (file: File) => {
    try {
      const url = await processImageUpload(file, 1400, 0.85);
      setData((prev) => ({
        ...prev,
        hero: { ...prev.hero, folderCustomImageUrl: url },
      }));
      showToast('Folder cover updated');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Upload failed');
    }
  };

  const handleUploadToolIcon = async (toolId: string, file: File) => {
    try {
      const url = await processImageUpload(file, 256, 0.9);
      setData((prev) => ({
        ...prev,
        about: {
          ...prev.about,
          tools: prev.about.tools.map((t) =>
            t.id === toolId ? { ...t, customIconUrl: url } : t
          ),
        },
      }));
      showToast('Tool icon updated');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Upload failed');
    }
  };

  const handleUploadPortrait = async (file: File) => {
    try {
      const url = await processImageUpload(file, 900, 0.88);
      setData((prev) => ({
        ...prev,
        contact: { ...prev.contact, portraitUrl: url },
      }));
      showToast('Portrait updated');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Upload failed');
    }
  };

  const handleSaveProject = (item: ProjectItem) => {
    setData((prev) => {
      const exists = prev.projectsSection.items.some((p) => p.id === item.id);
      const nextItems = exists
        ? prev.projectsSection.items.map((p) => (p.id === item.id ? item : p))
        : [item, ...prev.projectsSection.items];
      return {
        ...prev,
        projectsSection: { ...prev.projectsSection, items: nextItems },
      };
    });
    setEditingProject(undefined);
    showToast('Portfolio work saved');
  };

  const handleDeleteProject = (id: string) => {
    setData((prev) => ({
      ...prev,
      projectsSection: {
        ...prev.projectsSection,
        items: prev.projectsSection.items.filter((p) => p.id !== id),
      },
    }));
    setEditingProject(undefined);
    showToast('Project removed');
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${data.brand.studioName.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-portfolio.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Portfolio JSON exported');
  };

  const handleImportJson = async (file: File) => {
    try {
      const text = await file.text();
      const parsed = JSON.parse(text) as PortfolioData;
      if (!parsed.brand || !parsed.projectsSection) {
        throw new Error('Invalid portfolio JSON format.');
      }
      setData(parsed);
      showToast('Portfolio imported');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Import failed');
    }
  };

  const handleAddCategory = () => {
    const trimmed = newCategoryName.trim();
    if (!trimmed) return;
    const id = `cat-${Date.now()}`;
    const newCat: ProjectCategory = {
      id,
      name: trimmed,
      subtitle: 'Curated visual design showcase',
      layout: 'editorial-grid',
    };
    setData((prev) => ({
      ...prev,
      projectsSection: {
        ...prev.projectsSection,
        categories: [...prev.projectsSection.categories, newCat],
      },
    }));
    setNewCategoryName('');
    setAddingCategory(false);
    setSelectedCategoryId(id);
  };

  const copyContact = (channel: ContactChannel) => {
    navigator.clipboard?.writeText(channel.value);
    setCopiedId(channel.id);
    setTimeout(() => setCopiedId(null), 1800);
  };

  const lightboxIndex = lightboxProject
    ? filteredProjects.findIndex((p) => p.id === lightboxProject.id)
    : -1;

  return (
    <div className="min-h-screen bg-architectural-grid text-zinc-100 flex flex-col">
      {/* Sticky Single-Row Top Bar */}
      <Header
        data={data}
        activeSection={activeSection}
        editMode={editMode}
        onToggleEditMode={() => setEditMode((prev) => !prev)}
        onUpdateBrand={(patch) => setData((prev) => ({ ...prev, brand: { ...prev.brand, ...patch } }))}
        onUpdateNav={(patch) =>
          setData((prev) => ({ ...prev, navigation: { ...prev.navigation, ...patch } }))
        }
        onUploadBrandLogo={handleUploadBrandLogo}
      />

      {/* Toast Feedback */}
      {toastMessage && (
        <div className="fixed top-20 right-6 z-50 px-4 py-2.5 rounded-xl bg-zinc-900 border border-white/15 text-xs font-medium text-zinc-100 shadow-2xl">
          {toastMessage}
        </div>
      )}

      <main className="flex-1">
        {/* HERO SECTION */}
        <section id="home" className="relative pt-12 pb-16 sm:pt-20 sm:pb-24">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
              {/* Left Column: Editorial Headline & Studio Identity */}
              <div className="lg:col-span-6 space-y-6">
                <div className="flex items-center gap-3 text-xs tracking-widest text-zinc-400">
                  <EditableText
                    value={data.brand.studioName}
                    onChange={(val) =>
                      setData((prev) => ({ ...prev, brand: { ...prev.brand, studioName: val } }))
                    }
                    editMode={editMode}
                    className="font-semibold text-zinc-200"
                  />
                  <span aria-hidden="true">/</span>
                  <EditableText
                    value={data.brand.ownerName}
                    onChange={(val) =>
                      setData((prev) => ({ ...prev, brand: { ...prev.brand, ownerName: val } }))
                    }
                    editMode={editMode}
                    className="text-zinc-400"
                  />
                </div>

                <EditableText
                  value={data.hero.headline}
                  onChange={(val) =>
                    setData((prev) => ({ ...prev, hero: { ...prev.hero, headline: val } }))
                  }
                  editMode={editMode}
                  as="h1"
                  className="font-display font-extrabold text-4xl sm:text-5xl lg:text-[3.4rem] leading-[1.08] tracking-tight text-zinc-100 text-balance"
                  placeholder="Headline..."
                />

                <EditableText
                  value={data.hero.leadCopy}
                  onChange={(val) =>
                    setData((prev) => ({ ...prev, hero: { ...prev.hero, leadCopy: val } }))
                  }
                  editMode={editMode}
                  multiline
                  as="p"
                  className="text-base sm:text-lg text-zinc-400 leading-relaxed max-w-xl"
                  placeholder="Lead description..."
                />

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <a
                    href="#projects"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white transition-transform duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0"
                    style={{ backgroundColor: data.brand.accentColor }}
                  >
                    <EditableText
                      value={data.hero.primaryCta}
                      onChange={(val) =>
                        setData((prev) => ({ ...prev, hero: { ...prev.hero, primaryCta: val } }))
                      }
                      editMode={editMode}
                    />
                    <ArrowUpRight className="w-4 h-4" />
                  </a>

                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-medium text-zinc-200 bg-white/[0.04] hover:bg-white/[0.08] border border-white/12 transition-colors whitespace-nowrap shrink-0"
                  >
                    <EditableText
                      value={data.hero.secondaryCta}
                      onChange={(val) =>
                        setData((prev) => ({ ...prev, hero: { ...prev.hero, secondaryCta: val } }))
                      }
                      editMode={editMode}
                    />
                  </a>
                </div>
              </div>

              {/* Right Column: Tactile 3D Metallic Portfolio Folder */}
              <div className="lg:col-span-6">
                <HeroFolder
                  disciplines={data.hero.disciplines}
                  folderTitle={data.hero.folderTitle}
                  year={data.hero.year}
                  logoUrl={data.brand.logoUrl}
                  customFolderImageUrl={data.hero.folderCustomImageUrl}
                  showRedEmblemOnFolder={data.hero.showRedEmblemOnFolder}
                  accentColor={data.brand.accentColor}
                  editMode={editMode}
                  onUpdateHero={(patch) =>
                    setData((prev) => ({ ...prev, hero: { ...prev.hero, ...patch } }))
                  }
                  onUploadFolderImage={handleUploadFolderImage}
                />
              </div>
            </div>

            {/* Full-Width Quantitative Strip Below Hero Split */}
            <div className="mt-16 pt-8 border-t border-white/10 grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
              {data.hero.metrics.map((metric) => (
                <div key={metric.id} className="space-y-1">
                  <EditableText
                    value={metric.value}
                    onChange={(val) =>
                      setData((prev) => ({
                        ...prev,
                        hero: {
                          ...prev.hero,
                          metrics: prev.hero.metrics.map((m) =>
                            m.id === metric.id ? { ...m, value: val } : m
                          ),
                        },
                      }))
                    }
                    editMode={editMode}
                    as="div"
                    className="font-mono-tabular font-bold text-2xl sm:text-3xl text-zinc-100 tracking-tight"
                  />
                  <EditableText
                    value={metric.label}
                    onChange={(val) =>
                      setData((prev) => ({
                        ...prev,
                        hero: {
                          ...prev.hero,
                          metrics: prev.hero.metrics.map((m) =>
                            m.id === metric.id ? { ...m, label: val } : m
                          ),
                        },
                      }))
                    }
                    editMode={editMode}
                    as="div"
                    className="text-xs sm:text-sm text-zinc-400"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SUBTLE EDITORIAL MARQUEE DIVIDER */}
        <div className="border-y border-white/[0.07] bg-black/30 py-3.5 overflow-hidden select-none">
          {editMode ? (
            <div className="max-w-[1280px] mx-auto px-4 sm:px-8 flex items-center gap-3">
              <span className="text-xs text-zinc-500 shrink-0">Marquee Ribbon:</span>
              <EditableText
                value={data.marqueeText}
                onChange={(val) => setData((prev) => ({ ...prev, marqueeText: val }))}
                editMode={editMode}
                className="text-xs tracking-[0.2em] uppercase text-zinc-400 w-full"
              />
            </div>
          ) : (
            <div className="animate-marquee text-xs tracking-[0.22em] uppercase text-zinc-500 font-medium">
              <span className="px-6">{data.marqueeText}</span>
              <span className="px-6" aria-hidden="true">
                {data.marqueeText}
              </span>
              <span className="px-6" aria-hidden="true">
                {data.marqueeText}
              </span>
              <span className="px-6" aria-hidden="true">
                {data.marqueeText}
              </span>
            </div>
          )}
        </div>

        {/* ABOUT ME & DESIGN TOOLS */}
        <section id="about" className="py-20 sm:py-28">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-8 space-y-20">
            {/* About Narrative */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              <div className="lg:col-span-4 flex items-center gap-3">
                <EditableText
                  value={data.about.heading}
                  onChange={(val) =>
                    setData((prev) => ({ ...prev, about: { ...prev.about, heading: val } }))
                  }
                  editMode={editMode}
                  as="h2"
                  className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-zinc-100"
                />
                <ArrowDownRight
                  className="w-7 h-7 shrink-0"
                  style={{ color: data.brand.accentColor }}
                />
              </div>

              <div className="lg:col-span-8 space-y-5">
                {data.about.paragraphs.map((para, idx) => (
                  <div key={idx} className="group relative">
                    <EditableText
                      value={para}
                      onChange={(val) =>
                        setData((prev) => ({
                          ...prev,
                          about: {
                            ...prev.about,
                            paragraphs: prev.about.paragraphs.map((p, i) =>
                              i === idx ? val : p
                            ),
                          },
                        }))
                      }
                      editMode={editMode}
                      multiline
                      as="p"
                      className="text-base sm:text-lg text-zinc-300 leading-relaxed max-w-[68ch]"
                    />
                    {editMode && data.about.paragraphs.length > 1 && (
                      <button
                        type="button"
                        onClick={() =>
                          setData((prev) => ({
                            ...prev,
                            about: {
                              ...prev.about,
                              paragraphs: prev.about.paragraphs.filter((_, i) => i !== idx),
                            },
                          }))
                        }
                        className="mt-1 inline-flex items-center gap-1 text-xs text-red-400 hover:text-red-300"
                      >
                        <Trash2 className="w-3 h-3" />
                        <span>Remove paragraph</span>
                      </button>
                    )}
                  </div>
                ))}

                {editMode && (
                  <button
                    type="button"
                    onClick={() =>
                      setData((prev) => ({
                        ...prev,
                        about: {
                          ...prev.about,
                          paragraphs: [
                            ...prev.about.paragraphs,
                            'Add another paragraph highlighting your background, methodology, or creative focus.',
                          ],
                        },
                      }))
                    }
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-300 hover:text-amber-200"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Paragraph</span>
                  </button>
                )}
              </div>
            </div>

            {/* Design Tools Circular Ring Gauges */}
            <div className="pt-12 border-t border-white/10 space-y-10">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <EditableText
                    value={data.about.toolsHeading}
                    onChange={(val) =>
                      setData((prev) => ({ ...prev, about: { ...prev.about, toolsHeading: val } }))
                    }
                    editMode={editMode}
                    as="h3"
                    className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-zinc-100"
                  />
                  <ArrowDownRight
                    className="w-7 h-7 shrink-0"
                    style={{ color: data.brand.accentColor }}
                  />
                </div>

                {editMode && (
                  <button
                    type="button"
                    onClick={() => {
                      const newTool: DesignTool = {
                        id: `tool-${Date.now()}`,
                        name: 'Figma',
                        proficiency: 85,
                        iconKey: 'custom',
                      };
                      setData((prev) => ({
                        ...prev,
                        about: { ...prev.about, tools: [...prev.about.tools, newTool] },
                      }));
                    }}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium bg-white/10 hover:bg-white/15 text-zinc-100"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Design Tool</span>
                  </button>
                )}
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-8 sm:gap-10">
                {data.about.tools.map((tool) => (
                  <DesignToolRing
                    key={tool.id}
                    tool={tool}
                    accentColor={data.brand.accentColor}
                    secondaryAccent={data.brand.secondaryAccent}
                    editMode={editMode}
                    onUpdate={(patch) =>
                      setData((prev) => ({
                        ...prev,
                        about: {
                          ...prev.about,
                          tools: prev.about.tools.map((t) =>
                            t.id === tool.id ? { ...t, ...patch } : t
                          ),
                        },
                      }))
                    }
                    onDelete={() =>
                      setData((prev) => ({
                        ...prev,
                        about: {
                          ...prev.about,
                          tools: prev.about.tools.filter((t) => t.id !== tool.id),
                        },
                      }))
                    }
                    onUploadIcon={(file) => handleUploadToolIcon(tool.id, file)}
                  />
                ))}
              </div>

              <EditableText
                value={data.about.toolsNote}
                onChange={(val) =>
                  setData((prev) => ({ ...prev, about: { ...prev.about, toolsNote: val } }))
                }
                editMode={editMode}
                multiline
                as="p"
                className="text-sm sm:text-base text-zinc-400 max-w-2xl leading-relaxed"
              />
            </div>
          </div>
        </section>

        {/* WHY ME */}
        <section id="why-me" className="py-20 sm:py-28 border-t border-white/[0.07] bg-black/20">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-8 space-y-12">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <EditableText
                  value={data.whyMe.heading}
                  onChange={(val) =>
                    setData((prev) => ({ ...prev, whyMe: { ...prev.whyMe, heading: val } }))
                  }
                  editMode={editMode}
                  as="h2"
                  className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-zinc-100"
                />
                <ArrowDownRight
                  className="w-7 h-7 shrink-0"
                  style={{ color: data.brand.accentColor }}
                />
              </div>

              {editMode && (
                <button
                  type="button"
                  onClick={() =>
                    setData((prev) => ({
                      ...prev,
                      whyMe: {
                        ...prev.whyMe,
                        pillars: [
                          ...prev.whyMe.pillars,
                          {
                            id: `pillar-${Date.now()}`,
                            title: 'Consistent Delivery',
                            description:
                              'Fast turnaround with clear communication from concept sketches to print-ready assets.',
                          },
                        ],
                      },
                    }))
                  }
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium bg-white/10 hover:bg-white/15 text-zinc-100"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Pillar</span>
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
              {data.whyMe.pillars.map((pillar, index) => (
                <div
                  key={pillar.id}
                  className="relative p-6 sm:p-7 rounded-2xl bg-[#111114]/90 border border-white/[0.08] flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="font-mono-tabular text-xs text-zinc-500">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      {editMode && data.whyMe.pillars.length > 1 && (
                        <button
                          type="button"
                          onClick={() =>
                            setData((prev) => ({
                              ...prev,
                              whyMe: {
                                ...prev.whyMe,
                                pillars: prev.whyMe.pillars.filter((p) => p.id !== pillar.id),
                              },
                            }))
                          }
                          aria-label={`Delete ${pillar.title}`}
                          className="text-zinc-500 hover:text-red-400 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>

                    <EditableText
                      value={pillar.title}
                      onChange={(val) =>
                        setData((prev) => ({
                          ...prev,
                          whyMe: {
                            ...prev.whyMe,
                            pillars: prev.whyMe.pillars.map((p) =>
                              p.id === pillar.id ? { ...p, title: val } : p
                            ),
                          },
                        }))
                      }
                      editMode={editMode}
                      as="h3"
                      className="font-display font-semibold text-xl tracking-tight"
                    />
                    <div
                      className="w-8 h-0.5 mt-2.5 mb-4 rounded-full"
                      style={{ backgroundColor: data.brand.secondaryAccent }}
                    />

                    <EditableText
                      value={pillar.description}
                      onChange={(val) =>
                        setData((prev) => ({
                          ...prev,
                          whyMe: {
                            ...prev.whyMe,
                            pillars: prev.whyMe.pillars.map((p) =>
                              p.id === pillar.id ? { ...p, description: val } : p
                            ),
                          },
                        }))
                      }
                      editMode={editMode}
                      multiline
                      as="p"
                      className="text-sm sm:text-base text-zinc-300 leading-relaxed"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PROJECTS SHOWCASE */}
        <section id="projects" className="py-20 sm:py-28 border-t border-white/[0.07]">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-8 space-y-12">
            {/* Section Header + Segmented Filter Tabs */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="space-y-3 max-w-2xl">
                <div className="flex items-center gap-3">
                  <EditableText
                    value={data.projectsSection.heading}
                    onChange={(val) =>
                      setData((prev) => ({
                        ...prev,
                        projectsSection: { ...prev.projectsSection, heading: val },
                      }))
                    }
                    editMode={editMode}
                    as="h2"
                    className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-zinc-100"
                  />
                  <ArrowDownRight
                    className="w-7 h-7 shrink-0"
                    style={{ color: data.brand.accentColor }}
                  />
                </div>
                <EditableText
                  value={data.projectsSection.subheading}
                  onChange={(val) =>
                    setData((prev) => ({
                      ...prev,
                      projectsSection: { ...prev.projectsSection, subheading: val },
                    }))
                  }
                  editMode={editMode}
                  multiline
                  as="p"
                  className="text-sm sm:text-base text-zinc-400"
                />
              </div>

              {editMode && (
                <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                  {addingCategory ? (
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        value={newCategoryName}
                        onChange={(e) => setNewCategoryName(e.target.value)}
                        placeholder="Category name..."
                        className="bg-zinc-900 border border-white/20 rounded-lg px-3 py-1.5 text-xs text-zinc-100 focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={handleAddCategory}
                        className="px-3 py-1.5 rounded-lg text-xs font-semibold text-white"
                        style={{ backgroundColor: data.brand.accentColor }}
                      >
                        Create
                      </button>
                      <button
                        type="button"
                        onClick={() => setAddingCategory(false)}
                        className="px-2.5 py-1.5 rounded-lg text-xs text-zinc-400 hover:text-white"
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setAddingCategory(true)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium bg-white/10 hover:bg-white/15 text-zinc-200 whitespace-nowrap"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>New Category</span>
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => setEditingProject(null)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold text-white whitespace-nowrap"
                    style={{ backgroundColor: data.brand.accentColor }}
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Project / Logo</span>
                  </button>
                </div>
              )}
            </div>

            {/* Interactive Category Filter Controls */}
            <div className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-[#0B0B0D] border border-white/[0.08] w-fit max-w-full">
              <button
                type="button"
                onClick={() => setSelectedCategoryId('all')}
                style={
                  selectedCategoryId === 'all'
                    ? { backgroundColor: data.brand.accentColor }
                    : undefined
                }
                className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedCategoryId === 'all'
                    ? 'text-white'
                    : 'text-zinc-400 hover:text-zinc-100'
                }`}
              >
                All Work
              </button>
              {data.projectsSection.categories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategoryId(cat.id)}
                  style={
                    selectedCategoryId === cat.id
                      ? { backgroundColor: data.brand.accentColor }
                      : undefined
                  }
                  className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    selectedCategoryId === cat.id
                      ? 'text-white'
                      : 'text-zinc-400 hover:text-zinc-100'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>

            {/* Categorized Project Showcases */}
            <div className="space-y-16">
              {categoriesToRender.map((category) => {
                const items = data.projectsSection.items.filter(
                  (item) => item.categoryId === category.id
                );

                return (
                  <div key={category.id} className="space-y-6">
                    <div className="flex flex-wrap items-end justify-between gap-4 pb-4 border-b border-white/10">
                      <div className="space-y-1">
                        <EditableText
                          value={category.name}
                          onChange={(val) =>
                            setData((prev) => ({
                              ...prev,
                              projectsSection: {
                                ...prev.projectsSection,
                                categories: prev.projectsSection.categories.map((c) =>
                                  c.id === category.id ? { ...c, name: val } : c
                                ),
                              },
                            }))
                          }
                          editMode={editMode}
                          as="h3"
                          className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-zinc-100"
                        />
                        <EditableText
                          value={category.subtitle}
                          onChange={(val) =>
                            setData((prev) => ({
                              ...prev,
                              projectsSection: {
                                ...prev.projectsSection,
                                categories: prev.projectsSection.categories.map((c) =>
                                  c.id === category.id ? { ...c, subtitle: val } : c
                                ),
                              },
                            }))
                          }
                          editMode={editMode}
                          as="p"
                          className="text-sm text-zinc-400"
                        />
                      </div>

                      <div className="flex items-center gap-3">
                        <span className="font-mono-tabular text-xs text-zinc-500">
                          {items.length} {items.length === 1 ? 'Item' : 'Items'}
                        </span>
                        {editMode && (
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedCategoryId(category.id);
                              setEditingProject(null);
                            }}
                            className="inline-flex items-center gap-1 text-xs font-medium text-amber-300 hover:text-amber-200"
                          >
                            <Plus className="w-3.5 h-3.5" />
                            <span>Add to {category.name}</span>
                          </button>
                        )}
                      </div>
                    </div>

                    {items.length === 0 ? (
                      <div className="rounded-2xl border border-dashed border-white/15 p-10 text-center text-sm text-zinc-400">
                        No items in this category yet.{' '}
                        {editMode
                          ? 'Click "Add to ' + category.name + '" above to upload your work.'
                          : 'Switch to Edit Mode to add your own logos or designs.'}
                      </div>
                    ) : (
                      <div
                        className={
                          category.layout === 'identity-board'
                            ? 'grid grid-cols-1 lg:grid-cols-2 gap-6'
                            : 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'
                        }
                      >
                        {items.map((item) => (
                          <article
                            key={item.id}
                            className="group relative rounded-2xl bg-[#111114] border border-white/[0.08] overflow-hidden flex flex-col transition-colors hover:border-white/20"
                          >
                            {/* Visual Showcase Frame */}
                            <button
                              type="button"
                              onClick={() => {
                                if (editMode) {
                                  setEditingProject(item);
                                } else {
                                  setLightboxProject(item);
                                }
                              }}
                              className={`relative w-full overflow-hidden text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-white ${
                                category.layout === 'identity-board'
                                  ? 'aspect-[16/10]'
                                  : 'aspect-square'
                              }`}
                            >
                              <SpecimenArtwork
                                project={item}
                                accentColor={data.brand.accentColor}
                                secondaryAccent={data.brand.secondaryAccent}
                              />

                              {editMode && (
                                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                  <span className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-zinc-900 border border-white/25 text-xs font-semibold text-white">
                                    <Pencil className="w-3.5 h-3.5" />
                                    <span>Edit / Upload Image</span>
                                  </span>
                                </div>
                              )}
                            </button>

                            {/* Clean Unboxed Metadata Footer */}
                            <div className="p-5 flex items-start justify-between gap-4 border-t border-white/[0.06]">
                              <div className="min-w-0 space-y-1">
                                <h4 className="font-display font-semibold text-base text-zinc-100 truncate">
                                  {item.title}
                                </h4>
                                <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">
                                  <span>{item.client}</span>
                                  <span aria-hidden="true">·</span>
                                  <span>{item.industry}</span>
                                  <span aria-hidden="true">·</span>
                                  <span className="font-mono-tabular">{item.year}</span>
                                </div>
                              </div>

                              {editMode ? (
                                <button
                                  type="button"
                                  onClick={() => setEditingProject(item)}
                                  className="px-2.5 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-xs text-zinc-200 shrink-0"
                                >
                                  Edit
                                </button>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() => setLightboxProject(item)}
                                  aria-label={`Inspect ${item.title}`}
                                  className="w-8 h-8 rounded-lg flex items-center justify-center text-zinc-400 hover:text-white hover:bg-white/5 transition-colors shrink-0"
                                >
                                  <ArrowUpRight className="w-4 h-4" />
                                </button>
                              )}
                            </div>
                          </article>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section id="contact" className="py-20 sm:py-28 border-t border-white/[0.07] bg-black/25">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
              {/* Left Column: Headline, Copy, Channels */}
              <div className="lg:col-span-7 space-y-8">
                <div className="space-y-4">
                  <EditableText
                    value={data.contact.heading}
                    onChange={(val) =>
                      setData((prev) => ({
                        ...prev,
                        contact: { ...prev.contact, heading: val },
                      }))
                    }
                    editMode={editMode}
                    as="h2"
                    className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl tracking-tight text-zinc-100 leading-[1.05] text-balance"
                  />

                  <div className="space-y-3 pt-2">
                    {data.contact.introParagraphs.map((para, idx) => (
                      <EditableText
                        key={idx}
                        value={para}
                        onChange={(val) =>
                          setData((prev) => ({
                            ...prev,
                            contact: {
                              ...prev.contact,
                              introParagraphs: prev.contact.introParagraphs.map((p, i) =>
                                i === idx ? val : p
                              ),
                            },
                          }))
                        }
                        editMode={editMode}
                        multiline
                        as="p"
                        className="text-base sm:text-lg text-zinc-400 leading-relaxed max-w-xl"
                      />
                    ))}
                  </div>
                </div>

                <ArrowDownRight
                  className="w-8 h-8"
                  style={{ color: data.brand.accentColor }}
                />

                {/* Direct Channels */}
                <div className="space-y-3.5 max-w-xl">
                  {data.contact.channels.map((channel) => (
                    <div
                      key={channel.id}
                      className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-xl bg-[#111114] border border-white/[0.08]"
                    >
                      <div className="flex items-center gap-3.5 min-w-0 flex-1">
                        <div className="w-9 h-9 rounded-lg bg-white text-zinc-950 flex items-center justify-center shrink-0">
                          {renderChannelIcon(channel.type)}
                        </div>

                        <div className="min-w-0 flex-1">
                          {editMode ? (
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                              <input
                                type="text"
                                value={channel.value}
                                onChange={(e) =>
                                  setData((prev) => ({
                                    ...prev,
                                    contact: {
                                      ...prev.contact,
                                      channels: prev.contact.channels.map((c) =>
                                        c.id === channel.id ? { ...c, value: e.target.value } : c
                                      ),
                                    },
                                  }))
                                }
                                className="bg-zinc-900 border border-white/15 rounded px-2.5 py-1 text-sm text-zinc-100"
                                placeholder="Display text"
                              />
                              <input
                                type="text"
                                value={channel.href}
                                onChange={(e) =>
                                  setData((prev) => ({
                                    ...prev,
                                    contact: {
                                      ...prev.contact,
                                      channels: prev.contact.channels.map((c) =>
                                        c.id === channel.id ? { ...c, href: e.target.value } : c
                                      ),
                                    },
                                  }))
                                }
                                className="bg-zinc-900 border border-white/15 rounded px-2.5 py-1 text-xs text-zinc-400"
                                placeholder="Link URL (mailto:, https://...)"
                              />
                            </div>
                          ) : (
                            <a
                              href={channel.href}
                              target={channel.href.startsWith('http') ? '_blank' : undefined}
                              rel={
                                channel.href.startsWith('http') ? 'noopener noreferrer' : undefined
                              }
                              className="block text-sm sm:text-base font-medium text-zinc-100 hover:underline truncate"
                            >
                              {channel.value}
                            </a>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        {editMode ? (
                          <button
                            type="button"
                            onClick={() =>
                              setData((prev) => ({
                                ...prev,
                                contact: {
                                  ...prev.contact,
                                  channels: prev.contact.channels.filter(
                                    (c) => c.id !== channel.id
                                  ),
                                },
                              }))
                            }
                            aria-label="Remove channel"
                            className="p-1.5 text-zinc-400 hover:text-red-400"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => copyContact(channel)}
                            aria-label={`Copy ${channel.label}`}
                            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs text-zinc-400 hover:text-white hover:bg-white/5 transition-colors"
                          >
                            {copiedId === channel.id ? (
                              <>
                                <Check className="w-3.5 h-3.5 text-emerald-400" />
                                <span className="text-emerald-400">Copied</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5" />
                                <span>Copy</span>
                              </>
                            )}
                          </button>
                        )}
                      </div>
                    </div>
                  ))}

                  {editMode && (
                    <button
                      type="button"
                      onClick={() =>
                        setData((prev) => ({
                          ...prev,
                          contact: {
                            ...prev.contact,
                            channels: [
                              ...prev.contact.channels,
                              {
                                id: `ch-${Date.now()}`,
                                type: 'website',
                                label: 'Website',
                                value: 'yourwebsite.com',
                                href: 'https://yourwebsite.com',
                              },
                            ],
                          },
                        }))
                      }
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-300 hover:text-amber-200 pt-1"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add Contact Link</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Right Column: Framed Portrait Card */}
              <div className="lg:col-span-5 flex lg:justify-end">
                <div className="relative w-full max-w-[340px]">
                  <div className="relative aspect-[4/4.6] rounded-xl overflow-hidden bg-[#141418] border border-white/25 shadow-2xl">
                    {data.contact.portraitUrl ? (
                      <img
                        src={data.contact.portraitUrl}
                        alt={data.brand.ownerName}
                        referrerPolicy="no-referrer"
                        className={`w-full h-full object-cover ${
                          data.contact.portraitMonochrome ? 'grayscale contrast-115' : ''
                        }`}
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-b from-[#1D1D22] to-[#0D0D10]">
                        <img
                          src={data.brand.logoUrl}
                          alt={data.brand.studioName}
                          referrerPolicy="no-referrer"
                          className="w-24 h-24 object-contain mix-blend-lighten opacity-90 mb-5"
                        />
                        <p className="font-display font-semibold text-base text-zinc-200">
                          {data.brand.ownerName}
                        </p>
                        <p className="text-xs text-zinc-400 mt-1">{data.hero.disciplines}</p>
                      </div>
                    )}

                    {editMode && (
                      <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2">
                        <label className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-black/80 backdrop-blur border border-white/20 text-xs font-medium text-white cursor-pointer hover:bg-black">
                          <Upload className="w-3.5 h-3.5" />
                          <span>Upload Photo</span>
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={(e) => {
                              const f = e.target.files?.[0];
                              if (f) handleUploadPortrait(f);
                            }}
                          />
                        </label>
                        {data.contact.portraitUrl && (
                          <button
                            type="button"
                            onClick={() =>
                              setData((prev) => ({
                                ...prev,
                                contact: {
                                  ...prev.contact,
                                  portraitMonochrome: !prev.contact.portraitMonochrome,
                                },
                              }))
                            }
                            className="px-3 py-2 rounded-lg bg-black/80 backdrop-blur border border-white/20 text-xs font-medium text-zinc-200"
                          >
                            {data.contact.portraitMonochrome ? 'Color' : 'B&W'}
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Clean Minimal Footer */}
      <footer className="border-t border-white/[0.07] py-8">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <span>
            © {data.hero.year} {data.brand.studioName} · {data.brand.ownerName}
          </span>
          <div className="flex items-center gap-6">
            <a href="#home" className="hover:text-zinc-300 transition-colors">
              Top
            </a>
            <a href="#projects" className="hover:text-zinc-300 transition-colors">
              Projects
            </a>
            <a href="#contact" className="hover:text-zinc-300 transition-colors">
              Contact
            </a>
          </div>
        </div>
      </footer>

      {/* Lightbox Viewer */}
      <ProjectLightbox
        project={lightboxProject}
        categoryName={
          lightboxProject
            ? data.projectsSection.categories.find((c) => c.id === lightboxProject.categoryId)?.name
            : undefined
        }
        accentColor={data.brand.accentColor}
        secondaryAccent={data.brand.secondaryAccent}
        onClose={() => setLightboxProject(null)}
        hasMultiple={filteredProjects.length > 1}
        onPrev={() => {
          if (lightboxIndex < 0) return;
          const prevIdx = (lightboxIndex - 1 + filteredProjects.length) % filteredProjects.length;
          setLightboxProject(filteredProjects[prevIdx]);
        }}
        onNext={() => {
          if (lightboxIndex < 0) return;
          const nextIdx = (lightboxIndex + 1) % filteredProjects.length;
          setLightboxProject(filteredProjects[nextIdx]);
        }}
      />

      {/* Project Add/Edit Modal */}
      {editingProject !== undefined && (
        <ProjectEditorModal
          project={editingProject}
          defaultCategoryId={
            selectedCategoryId !== 'all'
              ? selectedCategoryId
              : data.projectsSection.categories[0]?.id ?? 'logo-design'
          }
          categories={data.projectsSection.categories}
          accentColor={data.brand.accentColor}
          secondaryAccent={data.brand.secondaryAccent}
          onSave={handleSaveProject}
          onDelete={handleDeleteProject}
          onClose={() => setEditingProject(undefined)}
        />
      )}

      {/* Floating Edit Mode Toolbar */}
      {editMode && (
        <EditorToolbar
          data={data}
          onUpdateBrand={(patch) =>
            setData((prev) => ({ ...prev, brand: { ...prev.brand, ...patch } }))
          }
          onUploadBrandLogo={handleUploadBrandLogo}
          onAddProject={() => setEditingProject(null)}
          onExportJson={handleExportJson}
          onImportJson={handleImportJson}
          onResetDefaults={() => {
            setData(DEFAULT_PORTFOLIO_DATA);
            localStorage.removeItem(STORAGE_KEY);
            showToast('Restored default portfolio');
          }}
        />
      )}
    </div>
  );
}

function renderChannelIcon(type: ContactChannel['type']) {
  switch (type) {
    case 'email':
      return <Mail className="w-4 h-4" />;
    case 'phone':
      return <Phone className="w-4 h-4" />;
    case 'instagram':
      return <Instagram className="w-4 h-4" />;
    case 'behance':
      return <BehanceIcon className="w-4 h-4" />;
    default:
      return <Globe className="w-4 h-4" />;
  }
}
