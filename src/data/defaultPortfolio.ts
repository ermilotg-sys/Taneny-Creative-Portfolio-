import { PortfolioData } from '../types/portfolio';

export const RED_LOGO_ASSET = '/assets/aistudio/IMG_20261211_155010_903_430f28c1.jpg';

export const DEFAULT_PORTFOLIO_DATA: PortfolioData = {
  brand: {
    studioName: 'Taneny Creatives',
    ownerName: 'Creative Director',
    logoUrl: RED_LOGO_ASSET,
    accentColor: '#8B0E22',
    secondaryAccent: '#C41E3A',
  },
  navigation: {
    home: 'Home',
    about: 'About Me',
    whyMe: 'Why Me',
    projects: 'Projects',
    contact: 'Contact',
  },
  hero: {
    disciplines: 'Art Director · Brand Designer · Illustrator',
    folderTitle: 'Portfolio',
    year: '2026',
    headline: 'Visual systems engineered for brands that refuse to blend in.',
    leadCopy:
      'Crafting high-impact brand identities, bespoke logo marks, campaign flyers, and visual direction tailored to elevate ambitious businesses.',
    primaryCta: 'Explore Work',
    secondaryCta: 'Start a Project',
    showRedEmblemOnFolder: true,
    metrics: [
      { id: 'm1', value: '5+ YRS', label: 'Creative Direction' },
      { id: 'm2', value: '90+', label: 'Brand Identities' },
      { id: 'm3', value: '240+', label: 'Campaigns Shipped' },
      { id: 'm4', value: 'GLOBAL', label: 'Remote & Studio' },
    ],
  },
  marqueeText:
    'Selected Works · Brand Identity · Logo Design · Creative Direction · Campaign Flyers · Music Cover Art',
  about: {
    heading: 'About Me',
    paragraphs: [
      'A creative brand designer specializing in strategic visual solutions that help businesses stand out, build trust, and connect deeply with their target audience.',
      'I create high-quality brand identities, social media content, marketing materials, flyers, and digital experiences that blend originality with strategy. Every design is crafted with precision and purpose to elevate your brand and support measurable business goals.',
    ],
    toolsHeading: 'Design Tools',
    toolsNote:
      'I also explore modern generative AI workflows and integrate them thoughtfully across art direction, concept development, and rapid visual exploration.',
    tools: [
      { id: 't1', name: 'CorelDRAW', proficiency: 92, iconKey: 'corel' },
      { id: 't2', name: 'Photoshop', proficiency: 95, iconKey: 'ps' },
      { id: 't3', name: 'Illustrator', proficiency: 90, iconKey: 'ai' },
      { id: 't4', name: 'CapCut', proficiency: 84, iconKey: 'capcut' },
      { id: 't5', name: 'ChatGPT', proficiency: 88, iconKey: 'gpt' },
    ],
  },
  whyMe: {
    heading: 'Why Me',
    pillars: [
      {
        id: 'w1',
        title: 'Experience',
        description:
          '5+ years of hands-on graphic and brand design experience delivering creative solutions across identity systems, print, digital campaigns, and marketing design.',
      },
      {
        id: 'w2',
        title: 'Strategic Design Thinking',
        description:
          'I do not just create visually striking artwork — I build visual systems that solve positioning challenges, sharpen recall, and drive real commercial outcomes.',
      },
      {
        id: 'w3',
        title: 'Attention to Detail',
        description:
          'Every project is executed with typographic precision, balanced grid geometry, and strict visual consistency from the primary logo mark down to social collateral.',
      },
    ],
  },
  projectsSection: {
    heading: 'Selected Projects',
    subheading:
      'Click any tile to inspect full presentation details. Switch to Edit Mode anytime to upload your own logos, campaign flyers, and case studies.',
    categories: [
      {
        id: 'logo-design',
        name: 'Logo Design',
        subtitle: 'Custom wordmarks, geometric emblems, and signature brand marks',
        layout: 'logo-grid',
      },
      {
        id: 'brand-identity',
        name: 'Brand Identity',
        subtitle: 'Comprehensive visual systems, architectural signage, and color architecture',
        layout: 'identity-board',
      },
      {
        id: 'brand-flyer',
        name: 'Brand Flyer',
        subtitle: 'High-converting commercial campaigns across real estate, food, and energy',
        layout: 'editorial-grid',
      },
      {
        id: 'album-art',
        name: 'Album / Music Arts',
        subtitle: 'Editorial cover art, visual storytelling, and single release artwork',
        layout: 'editorial-grid',
      },
      {
        id: 'illustrations',
        name: 'Illustrations & Others',
        subtitle: 'Digital character portraits, event posters, and custom illustration work',
        layout: 'editorial-grid',
      },
    ],
    items: [
      // Logo Design — Light & Dark Edition Showcase
      {
        id: 'logo-1',
        categoryId: 'logo-design',
        title: 'Taneny Creatives Mark',
        client: 'Taneny Creatives',
        industry: 'Creative Studio',
        year: '2026',
        description:
          'Primary studio monogram constructed from clean geometric quarter-circles in deep wine red on pure black, built to scale effortlessly from header favicons to print stationery.',
        surface: 'dark',
        imageUrl: RED_LOGO_ASSET,
        specimenKey: 'red-mark',
        featured: true,
      },
      {
        id: 'logo-2',
        categoryId: 'logo-design',
        title: 'Novaire Real Estate Crest',
        client: 'Novaire Properties',
        industry: 'Luxury Real Estate',
        year: '2026',
        description:
          'Architectural vertical tower monogram paired with refined serif typography to express trust, permanence, and upscale residential living.',
        surface: 'dark',
        specimenKey: 'novaire',
      },
      {
        id: 'logo-3',
        categoryId: 'logo-design',
        title: 'ADCRUIZ Grid Monogram',
        client: 'ADCRUIZ Collective',
        industry: 'Design & Culture',
        year: '2025',
        description:
          'Modular typographic square lockup featuring sharp geometric stroke weight and a signature focal accent dot.',
        surface: 'light',
        specimenKey: 'adcruiz-box',
      },
      {
        id: 'logo-4',
        categoryId: 'logo-design',
        title: 'Kinetik Apex Triangle',
        client: 'Apex Motion Lab',
        industry: 'Technology',
        year: '2026',
        description:
          'Precision-engineered negative space apex symbol constructed on a strict 1:1.618 modular grid.',
        surface: 'dark',
        specimenKey: 'apex-mark',
      },
      {
        id: 'logo-5',
        categoryId: 'logo-design',
        title: '28 Studio Frame',
        client: '28 Studio',
        industry: 'Photography & Film',
        year: '2025',
        description:
          'Dynamic angled frame housing interwoven numeral geometry and handwritten studio script.',
        surface: 'light',
        specimenKey: 'studio-28',
      },
      {
        id: 'logo-6',
        categoryId: 'logo-design',
        title: 'Walfog Solar Energy',
        client: 'Walfog Renewables',
        industry: 'Clean Energy',
        year: '2025',
        description:
          'Architectural roof silhouette integrated with a solar array and plug motif, communicating clean residential power.',
        surface: 'light',
        specimenKey: 'walfog',
      },
      {
        id: 'logo-7',
        categoryId: 'logo-design',
        title: 'MK Industrial Wordmark',
        client: 'MK Logistics',
        industry: 'Mobility & Freight',
        year: '2026',
        description:
          'Forward-slanting geometric ligature built for high-visibility fleet branding and bold signage.',
        surface: 'dark',
        specimenKey: 'mk-slant',
      },
      {
        id: 'logo-8',
        categoryId: 'logo-design',
        title: 'LB Botanical Beauty',
        client: 'Luxe Botanics',
        industry: 'Beauty & Skincare',
        year: '2025',
        description:
          'Elegant serif monogram intertwined with organic silhouette and botanical leaf accents.',
        surface: 'dark',
        specimenKey: 'lb-beauty',
      },
      {
        id: 'logo-9',
        categoryId: 'logo-design',
        title: 'Necto Fresh Organics',
        client: 'Necto Foods',
        industry: 'Food & Beverage',
        year: '2025',
        description:
          'Playful organic wordmark with fresh botanical leaf detail designed for retail packaging.',
        surface: 'light',
        specimenKey: 'necto',
      },

      // Brand Identity
      {
        id: 'bi-1',
        categoryId: 'brand-identity',
        title: 'Novaire Real Estate System',
        client: 'Novaire Real Estate',
        industry: 'Real Estate',
        year: '2026',
        description:
          'End-to-end architectural identity system spanning exterior blade signage, wayfinding boards, social media campaign templates, and an earthy forest-gold palette.',
        surface: 'dark',
        specimenKey: 'identity-novaire',
        palette: ['#284B36', '#B07B45', '#0D0E10', '#F4F4F0'],
        featured: true,
      },
      {
        id: 'bi-2',
        categoryId: 'brand-identity',
        title: 'Vespera Editorial Packaging',
        client: 'Vespera Atelier',
        industry: 'Luxury Retail',
        year: '2026',
        description:
          'Minimalist packaging hierarchy, foil-stamped stationery, and tonal grid guidelines tailored for boutique retail.',
        surface: 'dark',
        specimenKey: 'identity-vespera',
        palette: ['#991122', '#18181B', '#D4D4D8', '#D99B38'],
      },

      // Brand Flyers
      {
        id: 'bf-1',
        categoryId: 'brand-flyer',
        title: 'Yummy Burger Launch Series',
        client: 'Yummy Burger',
        industry: 'Food & Hospitality',
        year: '2026',
        description:
          'High-appetite crimson and cream promotional flyer suite designed for social ads, combo promotions, and outdoor digital displays.',
        surface: 'dark',
        specimenKey: 'flyer-burger',
        palette: ['#DC2626', '#FFFBEB', '#F59E0B'],
      },
      {
        id: 'bf-2',
        categoryId: 'brand-flyer',
        title: 'Cruiz Estate Property Drops',
        client: 'Cruiz Estate',
        industry: 'Real Estate',
        year: '2026',
        description:
          'Clean architectural listing flyers highlighting pricing tiers, residential amenities, and high-trust typography.',
        surface: 'dark',
        specimenKey: 'flyer-estate',
        palette: ['#15803D', '#F8FAFC', '#1E293B'],
      },
      {
        id: 'bf-3',
        categoryId: 'brand-flyer',
        title: 'ARB Gas Energy Campaign',
        client: 'ARB Gas',
        industry: 'Energy & Utilities',
        year: '2025',
        description:
          'Bold cobalt and safety-orange retail social campaign focused on home delivery speed and reliability.',
        surface: 'dark',
        specimenKey: 'flyer-gas',
        palette: ['#1D4ED8', '#EA580C', '#FFFFFF'],
      },
      {
        id: 'bf-4',
        categoryId: 'brand-flyer',
        title: 'Sony Shawarma Campaign',
        client: 'Sony Shawarma',
        industry: 'Fast Casual Dining',
        year: '2025',
        description:
          'Vibrant warm-orange culinary campaign engineered to stop social feeds and boost direct delivery orders.',
        surface: 'dark',
        specimenKey: 'flyer-shawarma',
        palette: ['#EA580C', '#FEF3C7', '#7C2D12'],
      },

      // Album / Music Arts
      {
        id: 'aa-1',
        categoryId: 'album-art',
        title: 'Fire — Single Cover Art',
        client: 'Shino Boy',
        industry: 'Music & Entertainment',
        year: '2026',
        description:
          'Moody crimson botanical illustration with custom serif display lettering crafted for streaming platform thumbnails.',
        surface: 'dark',
        specimenKey: 'album-fire',
        palette: ['#991B1B', '#180909', '#F59E0B'],
      },
      {
        id: 'aa-2',
        categoryId: 'album-art',
        title: 'Golden Dawn — EP Artwork',
        client: 'Dfinity2k',
        industry: 'Music & Entertainment',
        year: '2025',
        description:
          'Vibrant illustrated portrait composition balancing luminous gold sky gradients with expressive hand-lettered EP titling.',
        surface: 'dark',
        specimenKey: 'album-dawn',
        palette: ['#7C3AED', '#FACC15', '#0F172A'],
      },
      {
        id: 'aa-3',
        categoryId: 'album-art',
        title: 'No Evidence + Flex',
        client: 'Morano & Kabanger',
        industry: 'Music & Entertainment',
        year: '2025',
        description:
          'Stylized narrative cover illustration blending bold perspective framing with clean editorial track branding.',
        surface: 'dark',
        specimenKey: 'album-flex',
        palette: ['#2563EB', '#F59E0B', '#09090B'],
      },

      // Illustrations & Others
      {
        id: 'il-1',
        categoryId: 'illustrations',
        title: 'Believe Editorial Portrait',
        client: 'Commissioned Poster',
        industry: 'Digital Illustration',
        year: '2026',
        description:
          'Layered crimson collage illustration pairing expressive cel-shading with distressed paper edges and bold typographic framing.',
        surface: 'dark',
        specimenKey: 'illust-believe',
        palette: ['#B91C1C', '#F4F4F5', '#18181B'],
      },
      {
        id: 'il-2',
        categoryId: 'illustrations',
        title: 'Gastros Mascot Character',
        client: 'Gastros Streetwear',
        industry: 'Apparel & Merch',
        year: '2025',
        description:
          'Custom high-energy mascot vector illustration designed for apparel prints, stickers, and drop packaging.',
        surface: 'light',
        specimenKey: 'illust-mascot',
        palette: ['#DC2626', '#84CC16', '#18181B'],
      },
      {
        id: 'il-3',
        categoryId: 'illustrations',
        title: 'Studio Poster Series',
        client: 'LAS25 & Cultural Events',
        industry: 'Event Direction',
        year: '2025',
        description:
          'High-impact event key visuals combining dynamic lighting composites and structured typographic hierarchies.',
        surface: 'dark',
        specimenKey: 'illust-poster',
        palette: ['#D97706', '#1E1B4B', '#FAFAFA'],
      },
    ],
  },
  contact: {
    heading: "Let's Build Something.",
    introParagraphs: [
      "Need a creative designer to bring your vision to life? I'd love to hear from you. Whether it's branding, social media design, or print materials, I'm ready to help create solutions that make an impact.",
      'Feel free to get in touch to discuss your project, request a quote, or simply say hello.',
    ],
    portraitMonochrome: true,
    channels: [
      {
        id: 'c1',
        type: 'email',
        label: 'Email',
        value: 'hello@tanenycreatives.com',
        href: 'mailto:hello@tanenycreatives.com',
      },
      {
        id: 'c2',
        type: 'phone',
        label: 'WhatsApp',
        value: '+1 (555) 234-8345',
        href: 'tel:+15552348345',
      },
      {
        id: 'c3',
        type: 'instagram',
        label: 'Instagram',
        value: 'tanenycreatives',
        href: 'https://instagram.com',
      },
      {
        id: 'c4',
        type: 'behance',
        label: 'Behance',
        value: 'behance.net/tanenycreatives',
        href: 'https://behance.net',
      },
    ],
  },
};
