export type NavItem = {
  href: string;
  label: string;
};

export type HeroAction = {
  href: string;
  label: string;
  variant: "primary" | "secondary";
};

export type Project = {
  category: string;
  description: string;
  href: string;
  hrefLabel: string;
  number: string;
  previewImage: string;
  technologies: string[];
  title: string;
};

export type Capability = {
  description: string;
  title: string;
};

export type ContactItem = {
  label: string;
  value: string;
};

export type MediaAsset = {
  alt: string;
  src: string;
};

export type Certificate = {
  fileName: string;
  href: string;
  label: string;
  title: string;
};

export type SiteConfig = {
  about: {
    images: MediaAsset[];
    paragraphs: string[];
    title: string;
  };
  brandName: string;
  capabilities: Capability[];
  certificates: Certificate[];
  contact: ContactItem[];
  creativeMedia: MediaAsset[];
  cv: {
    fileName: string;
    href: string;
  };
  hero: {
    actions: HeroAction[];
    eyebrow: string;
    introduction: string;
    roles: string[];
    title: string;
    video: {
      label: string;
      poster: string;
      src: string;
    };
  };
  name: string;
  navItems: NavItem[];
  positioning: string[];
  projects: Project[];
  realName: string;
};
