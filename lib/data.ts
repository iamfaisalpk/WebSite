import type { StaticImageData } from "next/image";

import advantagesBackground from "@/public/images/backgrounds/advantages-bg.webp";
import ctaBackground from "@/public/images/backgrounds/cta-bg.webp";
import heroBackground from "@/public/images/hero-bg.webp";
import blogPost1 from "@/public/images/blog/post-1.webp";
import blogPost2 from "@/public/images/blog/post-2.webp";
import blogPost3 from "@/public/images/blog/post-3.webp";
import blogArchivePost4 from "@/public/images/blog/archive/post-4.webp";
import blogArchivePost5 from "@/public/images/blog/archive/post-5.webp";
import blogArchivePost6 from "@/public/images/blog/archive/post-6.webp";
import aboutGallery1 from "@/public/images/about/gallery-1.webp";
import aboutGallery2 from "@/public/images/about/gallery-2.webp";
import aboutGallery3 from "@/public/images/about/gallery-3.webp";
import starsImage from "@/public/images/misc/stars.png";
import acmeLogo from "@/public/images/logos/acme.webp";
import capsuleLogo from "@/public/images/logos/capsule.webp";
import catalogLogo from "@/public/images/logos/catalog.webp";
import focalPointLogo from "@/public/images/logos/focal-point.webp";
import globalBankLogo from "@/public/images/logos/global-bank.webp";
import layersLogo from "@/public/images/logos/layers.webp";
import nietzscheLogo from "@/public/images/logos/nietzsche.webp";
import sisyphusLogo from "@/public/images/logos/sisyphus.webp";
import projectArtDistrict from "@/public/images/projects/art-district.webp";
import projectDigitalLibrary from "@/public/images/projects/digital-library.webp";
import projectEcoHaven from "@/public/images/projects/eco-haven.webp";
import projectGardenInitiative from "@/public/images/projects/garden-initiative.webp";
import projectSmartCityHub from "@/public/images/projects/smart-city-hub.webp";
import projectUrbanOasis from "@/public/images/projects/urban-oasis.webp";
import serviceArchitecture from "@/public/images/services/architecture.webp";
import serviceDecoration from "@/public/images/services/decoration.webp";
import serviceExterior from "@/public/images/services/exterior.webp";
import serviceInterior from "@/public/images/services/interior.webp";
import serviceSpacePlanning from "@/public/images/services/space-planning.webp";
import showcaseSlide1 from "@/public/images/showcase/slide-1.webp";
import showcaseSlide2 from "@/public/images/showcase/slide-2.webp";
import showcaseSlide3 from "@/public/images/showcase/slide-3.webp";
import teamAlexandra from "@/public/images/team/alexandra-turner.webp";
import teamDaniel from "@/public/images/team/daniel-carter.webp";
import teamEmil from "@/public/images/team/emil-rodriguez.webp";
import teamJonathan from "@/public/images/team/jonathan-harris.webp";
import teamOlivia from "@/public/images/team/olivia-foster.webp";

export type ImageAsset = StaticImageData | string;

export type NavLink = {
  label: string;
  href: string;
};

export type PartnerLogo = {
  name: string;
  src: ImageAsset;
};

export type ServiceItem = {
  title: string;
  description: string;
  image: ImageAsset;
  alt: string;
};

export type FeatureItem = {
  number: string;
  title: string;
  description: string;
};

export type AboutHelpItem = FeatureItem;

export type AboutGalleryItem = {
  title: string;
  subtitle: string;
  description: string;
  image: ImageAsset;
  alt: string;
};

export type ProjectItem = {
  title: string;
  description: string;
  image: ImageAsset;
  alt: string;
  href: string;
  category?: string;
};

export type ShowcaseItem = {
  title: string;
  subtitle: string;
  description: string;
  image: ImageAsset;
  alt: string;
  accentClassName: string;
};

export type FAQItem = {
  question: string;
  answer: string;
};

export type TeamMember = {
  name: string;
  role: string;
  image: ImageAsset;
  alt: string;
  href: string;
};

export type Testimonial = {
  quote: string;
  author: string;
};

export type BlogPost = {
  title?: string;
  date: string;
  excerpt: string;
  readTime: string;
  image: ImageAsset;
  alt: string;
  href: string;
};

export type FooterLinkGroup = {
  title: string;
  links: Array<{
    label: string;
    href: string;
  }>;
};

export const navLinks = [
  { label: "About", href: "/about-us" },
  { label: "Services", href: "/#services" },
  { label: "Projects", href: "/projects" },
  { label: "Blog", href: "/blog" },
];


export const heroData = {
  title: ["Elevate", "your living"],
  description:
    "We understand that every home is unique. Our team of experts is ready to help you choose the perfect solutions to suit your taste and needs.",
  cta: {
    label: "Get in touch",
    href: "#contact",
  },
  background: heroBackground,
  backgroundAlt:
    "Sculptural red architectural interior used as the ProForma hero background",
};

export const partnerLogos: PartnerLogo[] = [
  { name: "Layers", src: layersLogo },
  { name: "Sisyphus", src: sisyphusLogo },
  { name: "Capsule", src: capsuleLogo },
  { name: "Catalog", src: catalogLogo },
  { name: "Global Bank", src: globalBankLogo },
  { name: "Nietzsche", src: nietzscheLogo },
  { name: "Focal Point", src: focalPointLogo },
  { name: "Acme Corp", src: acmeLogo },
];

export const servicesIntro = {
  title: "Our services",
};

export const services: ServiceItem[] = [
  {
    title: "Decoration",
    description:
      "We specialize in creating customized decor that enhances the character and atmosphere of any space. Our team carefully selects materials, colors, and furnishings to craft designs that reflect your personal taste and elevate the space's visual appeal.",
    image: serviceDecoration,
    alt: "Warm-toned decoration composition",
  },
  {
    title: "Exterior design",
    description:
      "Specializing in creating visually captivating and functional outdoor spaces, our exterior design service focuses on transforming your outdoor areas into beautiful extensions of your home or business. From landscaping to architectural features, our designs prioritize harmony with the surrounding environment while ensuring durability and sustainability.",
    image: serviceExterior,
    alt: "Exterior architectural design detail",
  },
  {
    title: "Space planning",
    description:
      "We specialize in optimizing interior layouts to maximize functionality and flow, ensuring that every room serves its purpose and works seamlessly with the others. Our space planning service focuses on creating spaces that are both practical and comfortable, enhancing your daily living experience.",
    image: serviceSpacePlanning,
    alt: "Interior room layout planning scene",
  },
  {
    title: "Architecture design",
    description:
      "We focus on understanding client needs and translating them into aesthetically pleasing and practical building designs. Our expertise covers a wide range of architectural styles and project scales. We are dedicated to delivering high-quality designs that meet both your vision and the demands of modern living.",
    image: serviceArchitecture,
    alt: "Architectural design visualization",
  },
  {
    title: "Interior design",
    description:
      "Our interior design service transforms your space by combining creativity with functionality. We work with you to understand your vision, preferences, and lifestyle to create an interior that is both beautiful and practical, reflecting your personal style.",
    image: serviceInterior,
    alt: "Interior design styling scene",
  },
];

export const featuresIntro = {
  title: ["Elevate your living", "start decorating!"],
  description:
    "Find inspiration for every corner of your home, from cozy bedrooms to chic living spaces, with our thoughtfully curated collections.",
  background: advantagesBackground,
  backgroundAlt: "Red architectural background used behind the feature cards",
};

export const features: FeatureItem[] = [
  {
    number: "01",
    title: "Expert guidance",
    description:
      "Benefit from the expertise of our dedicated team, offering personalized advice and tailored solutions to bring your design vision to life.",
  },
  {
    number: "02",
    title: "Contemporary style",
    description:
      "Stay on trend with our curated collection of stylish and modern home accessories, furniture, and decor pieces.",
  },
  {
    number: "03",
    title: "Unmatched customer service",
    description:
      "Experience unparalleled customer service, ensuring a smooth and enjoyable journey from selection to delivery.",
  },
  {
    number: "04",
    title: "Strategic Innovation",
    description:
      "Benefit from our forward-thinking approach that integrates cutting-edge technologies and sustainable practices, ensuring your project is not only aesthetically striking but also future-proof and environmentally responsible.",
  },
];

export const aboutPageIntro = {
  title: "About us",
  description:
    "We understand that your home is your sanctuary. Our mission is to assist you in creating a space that not only reflects your unique style but also enhances your lifestyle.",
};

export const aboutHelpItems: AboutHelpItem[] = [
  {
    number: "01",
    title: "Expert design consultations",
    description:
      "Our experienced team of interior designers is here to guide you through the creative process. From selecting the perfect color palette to optimizing spatial layouts, we offer personalized consultations to ensure your vision comes to life.",
  },
  {
    number: "02",
    title: "Customization for uniqueness",
    description:
      "Make your home truly yours with our customization options. Whether it's personalized furniture or bespoke decor, we provide opportunities to add unique touches that reflect your personality and lifestyle.",
  },
  {
    number: "03",
    title: "Quality assurance",
    description:
      "We take pride in delivering products of the highest quality. Our commitment to craftsmanship ensures that every piece you bring into your home meets our stringent standards, promising longevity and enduring style.",
  },
];

export const aboutGalleryItems: AboutGalleryItem[] = [
  {
    title: "Responsive customer support",
    subtitle: "Have questions or need assistance?",
    description:
      "Our dedicated customer support team is here to help. We pride ourselves on being responsive and ensuring that your experience is smooth and enjoyable.",
    image: aboutGallery1,
    alt: "Modern architectural staircase with curved railings under blue sky",
  },
  {
    title: "Timely delivery and setup",
    subtitle:
      "Experience the joy of your new home additions sooner with our prompt delivery services.",
    description:
      "Our logistics team ensures that your purchases arrive on time and are set up with care, allowing you to enjoy your transformed space without delay.",
    image: aboutGallery2,
    alt: "Curved white concrete architecture against a clear blue sky",
  },
  {
    title: "Inspiration for every room",
    subtitle: "Whether you're revamping a single room or your entire home",
    description:
      "We provide inspiration for every corner. Explore our blog, design tips, and lookbooks to discover ideas that will elevate every aspect of your living space.",
    image: aboutGallery3,
    alt: "Modern white building with curved balconies against blue sky",
  },
];

export const projects = {
  title: "Our projects",
  items: [
    {
      title: "The Garden Initiative",
      description:
        "Transforming vacant lots into community gardens to promote local food production.",
      image: projectGardenInitiative,
      alt: "The Garden Initiative project exterior",
      href: "/projects",
      category: "Architecture",
    },
    {
      title: "The Eco Haven",
      description:
        "A sustainable park promoting environmental education and community involvement.",
      image: projectEcoHaven,
      alt: "The Eco Haven project view",
      href: "/projects",
      category: "Decoration",
    },
    {
      title: "The Urban Oasis",
      description:
        "A revitalized green space promoting relaxation and community engagement.",
      image: projectUrbanOasis,
      alt: "The Urban Oasis project view",
      href: "/projects",
      category: "Interior",
    },
    {
      title: "The Art District",
      description:
        "A community designed to support artists and cultural exchange.",
      image: projectArtDistrict,
      alt: "The Art District project view",
      href: "/projects",
      category: "Exterior",
    },
    {
      title: "The Digital Library",
      description:
        "A modern library focused on technology and community engagement.",
      image: projectDigitalLibrary,
      alt: "The Digital Library project view",
      href: "/projects",
      category: "Exterior",
    },
    {
      title: "The Smart City Hub",
      description:
        "A facility designed to support innovation and entrepreneurship.",
      image: projectSmartCityHub,
      alt: "The Smart City Hub project view",
      href: "/projects",
      category: "Decoration",
    },
  ] satisfies ProjectItem[],
  cta: {
    label: "View all projects",
    href: "/projects",
  },
};

export const projectTabs = ["All", "Architecture", "Interior", "Decoration", "Exterior"] as const;

export const projectArchiveItems: ProjectItem[] = [
  {
    title: "Line Living",
    description: "Interior",
    image:
      "https://cdn.prod.website-files.com/676011e38753f7d22eefbfdf/686ce3fa2f1728bde16b4db0_002.webp",
    alt: "Line Living project image",
    href: "/projects",
    category: "Interior",
  },
  {
    title: "Line Tower",
    description: "Interior",
    image:
      "https://cdn.prod.website-files.com/676011e38753f7d22eefbfdf/686d01f1c9fcd79b32577d07_001%20(1)%20(1).webp",
    alt: "Line Tower project image",
    href: "/projects",
    category: "Interior",
  },
  {
    title: "The Garden Initiative",
    description: "Architecture",
    image:
      "https://cdn.prod.website-files.com/676011e38753f7d22eefbfdf/686ce3c8a66667e392904a0b_011.webp",
    alt: "The Garden Initiative project image",
    href: "/projects",
    category: "Architecture",
  },
  {
    title: "The Eco Haven",
    description: "Decoration",
    image:
      "https://cdn.prod.website-files.com/676011e38753f7d22eefbfdf/686ce9769e30c17c2879c13e_019.webp",
    alt: "The Eco Haven project image",
    href: "/projects",
    category: "Decoration",
  },
  {
    title: "The Urban Oasis",
    description: "Interior",
    image:
      "https://cdn.prod.website-files.com/676011e38753f7d22eefbfdf/686ceb0a230cd9cdedb4ef11_012.webp",
    alt: "The Urban Oasis project image",
    href: "/projects",
    category: "Interior",
  },
  {
    title: "The Green Bridge Urban",
    description: "Exterior",
    image:
      "https://cdn.prod.website-files.com/676011e38753f7d22eefbfdf/686cfca4be2d196e4dc27fc7_004%20(1).webp",
    alt: "The Green Bridge Urban project image",
    href: "/projects",
    category: "Exterior",
  },
  {
    title: "The Art District",
    description: "Exterior",
    image:
      "https://cdn.prod.website-files.com/676011e38753f7d22eefbfdf/686ced1bbe8ddaf6d65d5b29_013.webp",
    alt: "The Art District project image",
    href: "/projects",
    category: "Exterior",
  },
  {
    title: "The Digital Library",
    description: "Exterior",
    image:
      "https://cdn.prod.website-files.com/676011e38753f7d22eefbfdf/686cee5b9e30c17c287f3780_014.webp",
    alt: "The Digital Library project image",
    href: "/projects",
    category: "Exterior",
  },
  {
    title: "The Wave Residence",
    description: "Architecture",
    image:
      "https://cdn.prod.website-files.com/676011e38753f7d22eefbfdf/686d01f10cfdb0e6f9004045_003%20(1).webp",
    alt: "The Wave Residence project image",
    href: "/projects",
    category: "Architecture",
  },
  {
    title: "EcoSphere Pavilion",
    description: "Architecture",
    image:
      "https://cdn.prod.website-files.com/676011e38753f7d22eefbfdf/686ceb0a230cd9cdedb4ef11_012.webp",
    alt: "EcoSphere Pavilion project image",
    href: "/projects",
    category: "Architecture",
  },
  {
    title: "Skyline Tower",
    description: "Architecture",
    image:
      "https://cdn.prod.website-files.com/676011e38753f7d22eefbfdf/686d0341010e4c68c35f931e_007%20(1).webp",
    alt: "Skyline Tower project image",
    href: "/projects",
    category: "Architecture",
  },
  {
    title: "Urban Oasis",
    description: "Interior",
    image:
      "https://cdn.prod.website-files.com/676011e38753f7d22eefbfdf/686d080c519d958c9e1bca58_cozy-lively-home-interior-design.webp",
    alt: "Urban Oasis interior project image",
    href: "/projects",
    category: "Interior",
  },
  {
    title: "The Smart City Hub",
    description: "Decoration",
    image:
      "https://cdn.prod.website-files.com/676011e38753f7d22eefbfdf/686cee92aad5f0a28c94e493_008.webp",
    alt: "The Smart City Hub project image",
    href: "/projects",
    category: "Decoration",
  },
  {
    title: "The Vertical Forest",
    description: "Decoration",
    image:
      "https://cdn.prod.website-files.com/676011e38753f7d22eefbfdf/686d06d52e90c49ae3b9897d_104.webp",
    alt: "The Vertical Forest project image",
    href: "/projects",
    category: "Decoration",
  },
  {
    title: "The Floating City",
    description: "Decoration",
    image:
      "https://cdn.prod.website-files.com/676011e38753f7d22eefbfdf/686d11b2babf5adc5a5b8964_023.webp",
    alt: "The Floating City project image",
    href: "/projects",
    category: "Decoration",
  },
  {
    title: "The Green Bridge",
    description: "Exterior",
    image:
      "https://cdn.prod.website-files.com/676011e38753f7d22eefbfdf/67ff7b3c5191eba8be7242e8_rowan-heuvel--SSYzZ8OMxo-unsplash.webp",
    alt: "The Green Bridge project image",
    href: "/projects",
    category: "Exterior",
  },
];

export const showcaseSlides: ShowcaseItem[] = [
  {
    title: "Our rule: quality and style",
    subtitle:
      "We take pride in curating a diverse collection of home furnishings and decor that embody quality aesthetics.",
    description:
      "Whether you're looking for the perfect sofa to unwind after a long day or unique decor pieces to add a personal touch, our selection is designed to meet the highest standards of style and durability.",
    image: showcaseSlide1,
    alt: "Red House",
    accentClassName: "bg-accent-red",
  },
  {
    title: "Personalized solutions for every home",
    subtitle: "Understanding that each home is unique",
    description:
      "Understanding that each home is unique, our team of experts is committed to offering personalized solutions tailored to your preferences. From design consultations to product recommendations, we're here to guide you in creating a home that reflects your taste and meets your needs.",
    image: showcaseSlide2,
    alt: "Red and white house",
    accentClassName: "bg-dark-red",
  },
  {
    title: "Convenience meets exceptional service",
    subtitle: "We value your time and convenience.",
    description:
      "We value your time and convenience. That's why we offer seamless online shopping experiences, swift delivery services, and flexible payment options. Our commitment to customer satisfaction extends beyond the purchase and ensures your ongoing delight with our products.",
    image: showcaseSlide3,
    alt: "House",
    accentClassName: "bg-burgundy-red",
  },
];

export const faqItems: FAQItem[] = [
  {
    question: "Can you cancel a project at any time?",
    answer:
      "Nulla Lorem mollit cupidatat irure. Laborum magna nulla duis ullamco cillum dolor. Voluptate exercitation incididunt aliquip deserunt reprehenderit elit.",
  },
  {
    question: "How often do we work without prepayment?",
    answer:
      "Nulla Lorem mollit cupidatat irure. Laborum magna nulla duis ullamco cillum dolor. Voluptate exercitation incididunt aliquip deserunt reprehenderit elit.",
  },
  {
    question: "How to contact technical support?",
    answer:
      "Nulla Lorem mollit cupidatat irure. Laborum magna nulla duis ullamco cillum dolor. Voluptate exercitation incididunt aliquip deserunt reprehenderit elit.",
  },
  {
    question: "What steps should you take if you encounter technical problems?",
    answer:
      "Nulla Lorem mollit cupidatat irure. Laborum magna nulla duis ullamco cillum dolor. Voluptate exercitation incididunt aliquip deserunt reprehenderit elit.",
  },
  {
    question: "Where can I leave feedback about your services?",
    answer:
      "Nulla Lorem mollit cupidatat irure. Laborum magna nulla duis ullamco cillum dolor. Voluptate exercitation incididunt aliquip deserunt reprehenderit elit.",
  },
];

export const teamIntro = {
  title: "Our team of specialist",
};

export const teamMembers: TeamMember[] = [
  {
    name: "Alexandra Turner",
    role: "Interior design director",
    image: teamAlexandra,
    alt: "Alexandra Turner",
    href: "#team",
  },
  {
    name: "Jonathan Harris",
    role: "Senior furniture specialist",
    image: teamJonathan,
    alt: "Jonathan Harris",
    href: "#team",
  },
  {
    name: "Emil Rodriguez",
    role: "Customer manager",
    image: teamEmil,
    alt: "Emil Rodriguez",
    href: "#team",
  },
  {
    name: "Olivia Foster",
    role: "Marketing and Brand Strategist",
    image: teamOlivia,
    alt: "Olivia Foster",
    href: "#team",
  },
  {
    name: "Daniel Carter",
    role: "Product sourcing coordinator",
    image: teamDaniel,
    alt: "Daniel Carter",
    href: "#team",
  },
];

export const testimonialsIntro = {
  title: "Our commitment: quality and style",
  description:
    "Whether you're looking for the perfect sofa to unwind after a long day or unique decor pieces to add a personal touch, our selection is designed to meet the highest standards of style and durability.",
  icon: starsImage,
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "Highly recommend for anyone seeking truly unique and contemporary architectural solutions. They push boundaries.",
    author: "Brendan",
  },
  {
    quote:
      "The office they designed for us has significantly boosted employee morale and productivity. It's a joy to work there.",
    author: "Daniel R.",
  },
  {
    quote:
      "They turned our abstract ideas into a tangible, beautiful reality. A truly exceptional architectural practice.",
    author: "Liana M.",
  },
  {
    quote:
      "Absolutely blown away by the innovative design and meticulous attention to detail. Our new office space is a masterpiece.",
    author: "Danie, 22 years",
  },
  {
    quote:
      "They truly redefined what's possible in modern living. Every aspect of our home feels intentionally crafted and incredibly functional.",
    author: "John, 28 years",
  },
  {
    quote:
      "Working with them was a seamless experience from concept to completion. Their vision for sustainable design is truly inspiring.",
    author: "Michele, 31 years",
  },
  {
    quote:
      "The team delivered a breathtaking commercial building that perfectly encapsulates our brand's forward-thinking ethos.",
    author: "M. White",
  },
  {
    quote:
      "The menu is diverse, offering everything from gourmet tacos to mouthwatering burgers.",
    author: "Kavin T.",
  },
  {
    quote:
      "The entire process, from selecting furniture to decorating the interior.",
    author: "Emma B., 35 years",
  },
  {
    quote:
      "Their approach to urban planning is revolutionary. The new public space they designed has transformed our community.",
    author: "Daniel Harris",
  },
  {
    quote:
      "I never thought our historic property could be so beautifully modernized while retaining its charm. They're geniuses.",
    author: "Chris Taylor",
  },
  {
    quote:
      "The way they integrated smart home technology into the design was brilliant. Our apartment is now truly future-proof.",
    author: "Michael Brown, 31 years",
  },
  {
    quote:
      "From the initial sketches to the final touches, their professionalism and artistic flair were consistently exceptional.",
    author: "Emily Johnson, 28 years",
  },
  {
    quote:
      "We are confident it was the best decision for our home and look forward to the opportunity to use their services again.",
    author: "Daniel W., 24 years",
  },
  {
    quote:
      "The entire process, from selecting furniture to decorating the interior, was incredibly smooth and enjoyable. The collections presented by the company epitomize style, quality.",
    author: "Emma Y., 31 years",
  },
];

export const blogData = {
  title: "ProForma blog insights",
  items: [
    {
      title: "Innovative Materials in Architecture",
      date: "November 20, 2024",
      excerpt:
        "Uncover the cutting-edge substances revolutionizing building design and construction. This article explores the most promising innovative materials shaping the future of architecture.",
      readTime: "5 min to read",
      image: blogPost1,
      alt: "Innovative materials in architecture article preview",
      href: "/blog",
    },
    {
      title: "Urban Gardens: A Green Future",
      date: "December 5, 2024",
      excerpt:
        "Discover how integrating nature into cityscapes is cultivating a sustainable future. This article explores the vital role of urban gardens in creating greener, healthier urban environments.",
      readTime: "9 min to read",
      image: blogPost2,
      alt: "Urban gardens article preview",
      href: "/blog",
    },
    {
      title: "The Future of Modular Architecture",
      date: "July 30, 2024",
      excerpt:
        "Explore how pre-fabricated units are revolutionizing construction speed and sustainability. This article examines the transformative potential of modular architecture in the building industry's future.",
      readTime: "5 min to read",
      image: blogPost3,
      alt: "Modular architecture article preview",
      href: "/blog",
    },
  ] satisfies BlogPost[],
  cta: {
    label: "Go to blog",
    href: "/blog",
  },
};

export const blogArchivePosts: BlogPost[] = [
  {
    title: "The Future of Architecture: Trends to Watch",
    date: "October 30, 2024",
    excerpt:
      "Explore the pivotal shifts and exciting innovations shaping tomorrow's architecture. This article highlights the essential trends to observe in the evolving world of design.",
    readTime: "5 min to read",
    image: blogArchivePost4,
    alt: "The Future of Architecture article preview",
    href: "/blog",
  },
  ...blogData.items,
  {
    title: "3D Printing in Architecture",
    date: "August 19, 2024",
    excerpt:
      "Discover how additive manufacturing is transforming design possibilities and construction methods. This article explores the groundbreaking applications of 3D printing in the future of architecture.",
    readTime: "5 min to read",
    image: blogArchivePost5,
    alt: "3D Printing in Architecture article preview",
    href: "/blog",
  },
  {
    title: "Biophilic Design in Modern Architecture",
    date: "August 30, 2024",
    excerpt:
      "Explore how connecting with nature is shaping healthier and more inspiring buildings. This article examines the principles and benefits of biophilic design in contemporary architecture.",
    readTime: "5 min to read",
    image: blogArchivePost6,
    alt: "Biophilic Design in Modern Architecture article preview",
    href: "/blog",
  },
];

export const projectBlogPreviewPosts: BlogPost[] = blogArchivePosts.slice(0, 3);

export const contactCta = {
  title: "Got a project? Let's talk!",
  description:
    "We value your privacy and promise to send you only the most important and interesting information.",
  placeholder: "Email",
  background: ctaBackground,
  backgroundAlt: "Architectural hallway used as the contact call-to-action background",
};

export const footerData = {
  tagline: "Curated living experiences",
  groups: [
    {
      title: "Pages",
      links: [
        { label: "Home", href: "/" },
        { label: "About", href: "/about-us" },
        { label: "Projects", href: "/projects" },
        { label: "Blog", href: "/blog" },
        { label: "Contact", href: "/#contact" },
        { label: "Checkout", href: "/#contact" },
      ],
    },
    {
      title: "CMS Pages",
      links: [
        { label: "Blog post", href: "/blog" },
        { label: "Member page", href: "/about-us" },
        { label: "Service page", href: "/#services" },
        { label: "Project page", href: "/projects" },
      ],
    },
    {
      title: "Utility pages",
      links: [
        { label: "404", href: "/" },
        { label: "Licenses", href: "/" },
        { label: "Style guide", href: "/" },
        { label: "Changelog", href: "/" },
        { label: "Privacy Policy", href: "/" },
        { label: "Instructions", href: "/" },
      ],
    },
  ] satisfies FooterLinkGroup[],
  addressLines: [
    "752 New South Headr Rd",
    "Triple Bay SWFW 3148",
    "New York",
  ],
  socials: [
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/company/digitalbutlers/",
    },
    {
      label: "Twitter",
      href: "https://twitter.com/Digital_Butlers",
    },
    {
      label: "Facebook",
      href: "https://www.facebook.com/people/Digital-Butlers-Studio/100090264223869/",
    },
  ],
  copyright: "Copyright © 2025 ProForma",
};
