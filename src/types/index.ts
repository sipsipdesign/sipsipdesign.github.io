// Common types for the application

export interface CeramicImage {
  id: string;
  src: string;
  alt: string;
  title?: string;
  description?: string;
}

export interface ContactMethod {
  id: string;
  type: 'email' | 'social' | 'phone';
  label: string;
  value: string;
  href: string;
  icon?: string;
  target?: '_blank' | '_self';
  rel?: string;
}

export interface HeroSectionProps {
  title: string;
  subtitle?: string;
  className?: string;
}

export interface GalleryGridProps {
  images: CeramicImage[];
  columns?: {
    sm?: number;
    md?: number;
    lg?: number;
    xl?: number;
  };
  className?: string;
}

export interface CenteredHeroGalleryProps {
  title: string;
  subtitle?: string;
  images: CeramicImage[];
  className?: string;
}

export interface ContactCardProps {
  contactMethod: ContactMethod;
  className?: string;
}

export interface PageLayoutProps {
  children: React.ReactNode;
  className?: string;
}