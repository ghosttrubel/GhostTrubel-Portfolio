import type { SiteConfig } from "@/types/site";

export const siteConfig: SiteConfig = {
  name: "GhostTrubel",
  realName: "David Oreoluwa O.",
  brandName: "GhostTrubel",
  positioning: ["Full Stack Developer", "Social Media Manager", "AI Video Creator"],
  navItems: [
    { href: "#work", label: "Work" },
    { href: "#about", label: "About" },
    { href: "#certificates", label: "Certificates" },
    { href: "#cv", label: "CV" },
    { href: "#contact", label: "Contact" }
  ],
  hero: {
    eyebrow: "David Oreoluwa O. / GhostTrubel",
    title: "Focused web, content, and AI video work.",
    introduction:
      "I am David Oreoluwa O. GhostTrubel is my personal creative name for development, social media management, and AI-assisted video production.",
    roles: ["Full Stack Developer", "Social Media Manager", "AI Video Creator"],
    video: {
      label: "Portrait video background for GhostTrubel",
      poster: "/images/oreoluwa3.jpg",
      src: "/videos/hero-video.mp4"
    },
    actions: [
      { href: "#work", label: "View Work", variant: "primary" },
      { href: "#cv", label: "View CV", variant: "secondary" }
    ]
  },
  projects: [
    {
      category: "Luxury salon website",
      description:
        "A polished web presence for a luxury nail salon in Lagos, designed to feel elegant, clear, and easy for customers to explore.",
      href: "https://nail-lux-studio.netlify.app",
      hrefLabel: "View Live Site",
      number: "01",
      previewImage: "/images/nailluxstudio.jpg",
      technologies: ["Responsive Website", "Brand-led UI", "Live Project"],
      title: "Nail Lux Studio"
    },
    {
      category: "Athlete portfolio",
      description:
        "A professional footballer portfolio focused on personal brand, career presence, and a sharp first impression.",
      href: "",
      hrefLabel: "Project Link Pending",
      number: "02",
      previewImage: "/images/footballerportfolio.png",
      technologies: ["Portfolio Design", "Responsive Layout", "Personal Brand"],
      title: "Professional Footballer Portfolio"
    },
    {
      category: "Beauty landing page",
      description:
        "A skincare business landing page built around product clarity, refined visual direction, and direct customer action.",
      href: "",
      hrefLabel: "Project Link Pending",
      number: "03",
      previewImage: "/images/lumiereskincare.jpg",
      technologies: ["Landing Page", "Product-focused UI", "Responsive Design"],
      title: "Skincare Business Landing Page"
    },
    {
      category: "Commerce website",
      description:
        "A fashion accessories website designed for customers to browse products and place orders with minimal friction.",
      href: "",
      hrefLabel: "Project Link Pending",
      number: "04",
      previewImage: "/images/tres.jpg",
      technologies: ["Product Browsing", "Order-focused Flow", "Responsive Website"],
      title: "Fashion Accessories Website"
    },
    {
      category: "Editorial web project",
      description:
        "A dark, image-led project treated as a full portfolio piece with its own visual direction and presentation rhythm.",
      href: "",
      hrefLabel: "Project Link Pending",
      number: "05",
      previewImage: "/images/shadowink.jpg",
      technologies: ["Editorial UI", "Visual Identity", "Responsive Website"],
      title: "ShadowInk"
    }
  ],
  about: {
    title: "A practical creative profile across websites, content, and AI-led production.",
    paragraphs: [
      "I am David Oreoluwa O., and GhostTrubel is the personal brand name I use for my professional and creative work. It is not a separate company or a different person.",
      "My work sits across clean web experiences, social media direction, and short-form AI-assisted video systems, with an emphasis on clarity, taste, and practical execution.",
      "I am also a signed author on NovelUp and the writer of Every Morning I Hate You, Kill or Be Killed, You Can't Have Me, and Desired for My Bed. This portfolio brings together five real projects, supporting creative media, my certificate files, and my current CV."
    ],
    images: [
      { alt: "David Oreoluwa O. portrait", src: "/images/oreoluwa1.jpg" },
      { alt: "GhostTrubel editorial portrait", src: "/images/oreoluwa3.png" }
    ]
  },
  capabilities: [
    {
      description:
        "Planning and building complete web experiences with clean structure, responsive interfaces, and maintainable implementation.",
      title: "Full Stack Development"
    },
    {
      description:
        "Creating polished frontend interfaces with strong hierarchy, careful spacing, and thoughtful user flows across screen sizes.",
      title: "Frontend Development"
    },
    {
      description:
        "Structuring server-side logic, data flows, and integrations that support reliable digital products and future growth.",
      title: "Backend Development"
    },
    {
      description:
        "Managing content direction, publishing rhythm, and brand presence for social platforms with a practical visual system.",
      title: "Social Media Management"
    },
    {
      description:
        "Developing short-form AI video ideas, visual treatments, and creative assets for modern brand storytelling.",
      title: "AI Video Creation"
    },
    {
      description:
        "Using AI tools to support ideation, editing, content adaptation, and faster creative production without losing human direction.",
      title: "AI-assisted Creative Workflows"
    }
  ],
  creativeMedia: [
    { alt: "Creative work sample 1", src: "/images/my works 1.jpg" },
    { alt: "Creative work sample 2", src: "/images/my works 2.jpg" },
    { alt: "Creative work sample 3", src: "/images/my works 3.jpg" },
    { alt: "Creative work sample 4", src: "/images/my works 4.jpg" },
    { alt: "Creative work sample 5", src: "/images/my works 5.jpg" },
    { alt: "Creative work sample 6", src: "/images/my works 6.jpg" }
  ],
  certificates: [
    {
      fileName: "g 1_merged_merged-1.pdf",
      href: "/certificates/g%201_merged_merged-1.pdf",
      label: "View PDF",
      title: "Certificate PDF 01"
    },
    {
      fileName: "g 1_merged_merged-2.pdf",
      href: "/certificates/g%201_merged_merged-2.pdf",
      label: "View PDF",
      title: "Certificate PDF 02"
    },
    {
      fileName: "g 1_merged_merged-3.pdf",
      href: "/certificates/g%201_merged_merged-3.pdf",
      label: "View PDF",
      title: "Certificate PDF 03"
    },
    {
      fileName: "g 1_merged_merged-4.pdf",
      href: "/certificates/g%201_merged_merged-4.pdf",
      label: "View PDF",
      title: "Certificate PDF 04"
    },
    {
      fileName: "g 1_merged_merged-5.pdf",
      href: "/certificates/g%201_merged_merged-5.pdf",
      label: "View PDF",
      title: "Certificate PDF 05"
    },
    {
      fileName: "g 1_merged_merged-6.pdf",
      href: "/certificates/g%201_merged_merged-6.pdf",
      label: "View PDF",
      title: "Certificate PDF 06"
    }
  ],
  cv: {
    fileName: "David_Oreoluwa_Oyeche_CV.pdf",
    href: "/cv/David_Oreoluwa_Oyeche_CV.pdf"
  },
  contact: [
    { label: "Email", value: "ghosttrubel@gmail.com" },
    { label: "Phone", value: "+2348169211972" },
    { label: "Location", value: "Lagos State, Nigeria" },
    { label: "Brand", value: "GhostTrubel / David Oreoluwa O." }
  ]
};
