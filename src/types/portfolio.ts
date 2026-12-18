export interface DesignTool {
  id: string;
  name: string;
  proficiency: number; // 0-100
  iconKey: string; // built-in vector glyph key or 'custom'
  customIconUrl?: string;
}

export interface WhyMePillar {
  id: string;
  title: string;
  description: string;
}

export interface HeroMetric {
  id: string;
  value: string;
  label: string;
}

export interface ProjectItem {
  id: string;
  categoryId: string;
  title: string;
  client: string;
  industry: string;
  year: string;
  description: string;
  surface: 'dark' | 'light';
  /** Custom uploaded image data URL or external URL; if absent, renders bespoke vector specimen */
  imageUrl?: string;
  /** Built-in vector specimen identifier when imageUrl is not set */
  specimenKey: string;
  /** Optional palette swatches for Brand Identity showcases */
  palette?: string[];
  featured?: boolean;
}

export interface ProjectCategory {
  id: string;
  name: string;
  subtitle: string;
  layout: 'logo-grid' | 'editorial-grid' | 'identity-board';
}

export interface ContactChannel {
  id: string;
  type: 'email' | 'phone' | 'instagram' | 'behance' | 'website' | 'linkedin' | 'x';
  label: string;
  value: string;
  href: string;
}

export interface PortfolioData {
  brand: {
    studioName: string;
    ownerName: string;
    logoUrl: string;
    accentColor: string;
    secondaryAccent: string;
  };
  navigation: {
    home: string;
    about: string;
    whyMe: string;
    projects: string;
    contact: string;
  };
  hero: {
    disciplines: string;
    folderTitle: string;
    year: string;
    headline: string;
    leadCopy: string;
    primaryCta: string;
    secondaryCta: string;
    folderCustomImageUrl?: string;
    showRedEmblemOnFolder: boolean;
    metrics: HeroMetric[];
  };
  marqueeText: string;
  about: {
    heading: string;
    paragraphs: string[];
    toolsHeading: string;
    toolsNote: string;
    tools: DesignTool[];
  };
  whyMe: {
    heading: string;
    pillars: WhyMePillar[];
  };
  projectsSection: {
    heading: string;
    subheading: string;
    categories: ProjectCategory[];
    items: ProjectItem[];
  };
  contact: {
    heading: string;
    introParagraphs: string[];
    portraitUrl?: string;
    portraitMonochrome: boolean;
    channels: ContactChannel[];
  };
}
