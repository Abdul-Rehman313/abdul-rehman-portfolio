export const personalInfo = {
  name: "Abdul Rehman",
  initials: "AR",
  role: "Full-Stack JavaScript Developer",
  roleTags: ["React.js", "Next.js", "Node.js", "NestJS"],
  email: "abdulrm99@gmail.com",
  phone: "+92-303-5232873",
  github: "https://github.com/Abdul-Rehman313",
  githubHandle: "github.com/Abdul-Rehman313",
  linkedin: "https://linkedin.com/in/abdul-rehman-a27a1719a/",
  linkedinHandle: "linkedin.com/in/abdul-rehman-a27a1719a/",
  summary:
    "Full-Stack JavaScript Developer with 3+ years of experience building production web applications using React.js and Next.js, now expanding into backend development with NestJS. Proven track record shipping role-based platforms, admin dashboards, and third-party integrations (payments, maps, analytics) for US and international clients. Strong at translating design and product requirements into scalable, pixel-perfect, well-tested code.",
} as const;

export const stats = [
  { label: "Years of experience", value: 3, suffix: "+" },
  { label: "Shipped projects", value: 10, suffix: "+" },
  { label: "Technologies used", value: 40, suffix: "+" },
] as const;

export const skillGroups = [
  {
    category: "Languages",
    skills: ["JavaScript", "TypeScript", "HTML5", "CSS3"],
  },
  {
    category: "Frontend",
    skills: [
      "React.js",
      "Next.js",
      "Vite",
      "Redux",
      "Zustand",
      "React Query",
      "React Router",
      "Formik",
      "Zod",
    ],
  },
  {
    category: "UI & Motion",
    skills: [
      "Tailwind CSS",
      "Chakra UI",
      "shadcn/ui",
      "Motion",
      "GSAP",
      "Three.js",
      "Lenis",
      "Responsive design",
    ],
  },
  {
    category: "Backend & Desktop",
    skills: ["Node.js", "NestJS", "REST APIs", "Socket.io", "Electron"],
  },
  {
    category: "Database & Cloud",
    skills: ["PostgreSQL", "Firebase", "AWS", "Vercel"],
  },
  {
    category: "Payments & Fintech",
    skills: [
      "Stripe",
      "PayPal",
      "GoCardless",
      "Plaid",
      "Xero",
      "JazzCash",
      "Easypaisa",
    ],
  },
  {
    category: "Integrations & Monitoring",
    skills: [
      "Google Maps API",
      "Google Sign-In",
      "WhatsApp",
      "PostHog",
      "Sentry",
      "Cloudflare Turnstile",
    ],
  },
  {
    category: "AI & Tooling",
    skills: [
      "Claude Agent SDK",
      "Anthropic API",
      "Git/GitHub",
      "GitHub CLI",
      "Husky",
      "ESLint",
    ],
  },
] as const;

export const marqueeTech = [
  "React",
  "Next.js",
  "TypeScript",
  "NestJS",
  "Node.js",
  "Three.js",
  "Motion",
  "GSAP",
  "Tailwind CSS",
  "Chakra UI",
  "Zustand",
  "React Query",
  "PostgreSQL",
  "Firebase",
  "AWS",
  "Vercel",
  "Electron",
  "Stripe",
  "Plaid",
  "GoCardless",
  "Xero",
  "Google Maps",
  "PostHog",
  "Sentry",
  "Claude Agent SDK",
] as const;

export const services = [
  {
    title: "SaaS & product platforms",
    description:
      "Role-based dashboards, admin panels and multi-tenant products — from auth and onboarding to reporting.",
    examples: ["Lumrick", "Repwise", "Directed IRA"],
    icon: "layout",
  },
  {
    title: "Marketing & brand websites",
    description:
      "Fast, SEO-friendly sites with cinematic motion that turn visitors into bookings, demos and sign-ups.",
    examples: ["DAB Auto Concept", "YUM", "Keel"],
    icon: "sparkles",
  },
  {
    title: "Immersive 3D & interaction",
    description:
      "Real-time WebGL scenes, scroll-driven storytelling and micro-interactions that stay smooth on any device.",
    examples: ["Lire", "DAB Auto Concept"],
    icon: "box",
  },
  {
    title: "Payments & integrations",
    description:
      "Stripe, PayPal, GoCardless, Plaid, Xero, JazzCash, maps, analytics and monitoring — wired in end to end.",
    examples: ["Lumrick", "Directed IRA", "Repwise"],
    icon: "plug",
  },
] as const;

export type ProjectImages = {
  desktop: string;
  section?: string;
  mobile?: string;
  /** Overrides the default Home/Inside screenshot switcher. */
  gallery?: { label: string; src: string }[];
};

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  category: string;
  url: string;
  period?: string;
  role?: string;
  description: string;
  highlights: string[];
  stack: string[];
  images: ProjectImages;
};

export const projects: Project[] = [
  {
    slug: "dab-auto-concept",
    title: "DAB Auto Concept",
    tagline: "Luxury car detailing, PPF & ceramic studio",
    category: "Automotive · Marketing site",
    url: "https://dab-auto-concept-topaz.vercel.app",
    description:
      "Website for DAB Auto Concept, a luxury car detailing, paint protection film and ceramic coating studio in Lahore and Sialkot — built to show the work, price it clearly and turn visits into bookings.",
    highlights: [
      "Scroll-driven hero that wipes the same car through 7 stages — dirty, foam, rinse, clean, inspect, polish, shine — animating only clip-path and transforms.",
      "Service finder that starts from the car's problem, plus full PPF price lists across Spartans, Nanotek, Nanolink and STEK films.",
      "Gallery of 9 cars and 31 photos, an Instagram wall of fame, and booking & warranty forms that open WhatsApp pre-filled.",
      "Hand-built for speed: self-hosted GSAP and Lenis, a sharp WebP image pipeline, lazy loading, reduced-motion support and LocalBusiness structured data.",
    ],
    stack: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "GSAP",
      "Lenis",
      "sharp",
      "WhatsApp",
      "Vercel",
    ],
    images: {
      desktop: "/projects/dab-desktop.webp",
      mobile: "/projects/dab-mobile.webp",
      gallery: [
        { label: "Before", src: "/projects/dab-desktop.webp" },
        { label: "After", src: "/projects/dab-shine.webp" },
        { label: "Services", src: "/projects/dab-services.webp" },
      ],
    },
  },
  {
    slug: "lumrick",
    title: "Lumrick",
    tagline: "Your whole charity, in one CRM",
    category: "SaaS · Non-profit CRM",
    url: "https://www.lumrick.com",
    description:
      "A modern, affordable charity CRM that connects online giving, donors, donations, campaigns, events, beneficiaries, email marketing and accounts in a single system for growing charities.",
    highlights: [
      "Online giving by card through Stripe or PayPal, and monthly Direct Debit through GoCardless — with Gift Aid captured at checkout.",
      "Donor records with full giving history and GDPR consent; campaigns tracked live against their goals.",
      "Event ticketing, registration and check-in, plus beneficiary registration, verification and eligibility.",
      "Multi-branch setup with per-branch currency and departments, role-based access, dashboards and Xero sync.",
    ],
    stack: [
      "Next.js 16",
      "React",
      "Tailwind CSS",
      "Motion",
      "Zod",
      "Stripe",
      "PayPal",
      "GoCardless",
      "Xero",
    ],
    images: {
      desktop: "/projects/lumrick-desktop.webp",
      section: "/projects/lumrick-section.webp",
      mobile: "/projects/lumrick-mobile.webp",
    },
  },
  {
    slug: "directed-ira",
    title: "Directed IRA",
    tagline: "Self-directed retirement accounts, one client portal",
    category: "Fintech · Retirement accounts",
    url: "https://login.directedtrustco.com",
    period: "Sep 2024 – Present",
    role: "Full-Stack",
    description:
      "Directed Connect is the client portal for Directed Trust Company — a self-directed retirement account platform that lets users invest in alternative assets like real estate, precious metals and private equity, with secure communication and account management.",
    highlights: [
      "Contributed across the React frontend and NestJS backend — my transition into full-stack ownership.",
      "Integrated Plaid for financial account linking, Google Maps for location features and PostHog for product analytics.",
      "Hardened sign-in with Cloudflare Turnstile and production error monitoring with Sentry.",
      "Deployed and maintained services on AWS, with Husky pre-commit quality checks.",
    ],
    stack: [
      "React",
      "Vite",
      "NestJS",
      "Chakra UI",
      "Zustand",
      "React Query",
      "React Router",
      "Formik",
      "Plaid",
      "PostHog",
      "Sentry",
      "AWS",
      "Google Maps API",
      "Husky",
    ],
    images: {
      desktop: "/projects/dira-desktop.webp",
      mobile: "/projects/dira-mobile.webp",
    },
  },
  {
    slug: "keel",
    title: "Keel",
    tagline: "One window for every AI agent run",
    category: "Developer tool · AI agents",
    url: "https://keel-liart-theta.vercel.app",
    description:
      "A desktop cockpit for the GeekyBugs AI-agent harness. Developers start runs, watch agents work, answer their questions and approve or reject every gate — while code, prompts and keys stay on their laptop.",
    highlights: [
      "Fixed delivery pipeline (intake → plan → build → merge) with human approval gates, each bound to SHA-256 file hashes.",
      "Up to 8 agent tasks in parallel, each in its own git worktree and branch.",
      "Local model gateway that injects API keys, enforces allowed models and per-run budgets, inside an OS sandbox.",
      "Nine screens with a Ctrl+K command palette, light & dark themes, and Touch ID / Windows Hello for sensitive approvals.",
    ],
    stack: [
      "Electron",
      "Claude Agent SDK",
      "Anthropic API",
      "Python",
      "GitHub CLI",
      "Next.js 16",
      "Tailwind CSS",
      "Motion",
    ],
    images: {
      desktop: "/projects/keel-desktop.webp",
      section: "/projects/keel-section.webp",
      mobile: "/projects/keel-mobile.webp",
    },
  },
  {
    slug: "yum",
    title: "YUM Chinese & Thai",
    tagline: "Wok fire. Thai spice. Nine restaurants, one site.",
    category: "Restaurant · Marketing site",
    url: "https://yum-website-xi.vercel.app",
    description:
      "Website for YUM, a fine-dining Chinese & Thai restaurant group with nine branches across Lahore, Karachi, Islamabad, Faisalabad and Multan — built to showcase the menu and drive table reservations.",
    highlights: [
      "Reservation flow: pick a branch, a date and party size (up to 20 guests), then choose a time.",
      "Full menu with PKR pricing, chef's picks and signature dishes, plus gallery, Hi-Tea & catering and bank-offer pages.",
      "Branch locator with click-to-call numbers for every city.",
      "Cinematic, animated UI with scroll-driven reveals and an infinite highlight marquee.",
    ],
    stack: ["Next.js 16", "React", "Tailwind CSS", "Motion", "Vercel"],
    images: {
      desktop: "/projects/yum-desktop.webp",
      section: "/projects/yum-section.webp",
      mobile: "/projects/yum-mobile.webp",
    },
  },
  {
    slug: "repwise",
    title: "Repwise",
    tagline: "Run your gym from one screen",
    category: "SaaS · Fitness",
    url: "https://repwise-pk.vercel.app",
    description:
      "Gym management software built for gyms in Pakistan — admissions, fees, attendance and reports in one place, for owners and their staff.",
    highlights: [
      "Passwordless sign-in with a 6-digit OTP sent to the user's phone.",
      "QR-code check-in for fast, contactless attendance.",
      "Fee collection with JazzCash and Easypaisa, with receipts sent on WhatsApp.",
      "Multi-gym staff accounts with gym switching and light & dark themes.",
    ],
    stack: [
      "Next.js 16",
      "React",
      "Tailwind CSS",
      "next-themes",
      "JazzCash",
      "Easypaisa",
      "WhatsApp",
    ],
    images: {
      desktop: "/projects/repwise-desktop.webp",
      mobile: "/projects/repwise-mobile.webp",
    },
  },
  {
    slug: "lire",
    title: "Lire",
    tagline: "An eBook store you can walk through",
    category: "Interactive 3D · E-commerce",
    url: "https://lire-ebook-store.vercel.app",
    description:
      "An eBook store reimagined as a real library. Visitors scroll to walk the aisles, drag to look around, and pull a gilt-banded volume off the shelf to open its details — with Fantasy, Sci-Fi, Mystery, Classics, Poetry and Philosophy each on their own shelves.",
    highlights: [
      "Real-time WebGL library rendered with Three.js — lit aisles, shelves and books, all in the browser.",
      "Scroll-to-walk movement with drag-to-look camera controls and an aisle mini-map for jumping between genres.",
      "Accessible by design: a reduce-motion toggle, keyboard shortcuts and a full text catalogue for screen readers.",
      "A classic Browse view and cart that sit alongside the 3D experience.",
    ],
    stack: ["Next.js 16", "React", "Three.js", "WebGL", "Tailwind CSS", "Vercel"],
    images: {
      desktop: "/projects/lire-desktop.webp",
      section: "/projects/lire-section.webp",
      mobile: "/projects/lire-mobile.webp",
    },
  },
  {
    slug: "side-of-the-roads",
    title: "Side of the Roads",
    tagline: "Freebies, businesses, garage sales and vendors",
    category: "Marketplace",
    url: "https://sideoftheroads.com",
    period: "Feb 2024 – Oct 2024",
    role: "Full-Stack",
    description:
      "A role-based marketplace covering Free Stuff, Business, Vendor and Garage Sale listings — so people can unlock freebies, launch a business, score garage finds and support local vendors in one place.",
    highlights: [
      "Built a role-based admin panel for super admins, admins and distributors to manage listings and users.",
      "Implemented core marketplace features end-to-end across the Next.js frontend and NestJS backend.",
      "Location-aware listings with Google Maps and one-tap Google Sign-In.",
      "Events and contest-winner features to keep the community engaged.",
    ],
    stack: [
      "Next.js",
      "NestJS",
      "Zustand",
      "Chakra UI",
      "Firebase",
      "Axios",
      "Google Maps API",
      "Google Sign-In",
    ],
    images: {
      desktop: "/projects/sideoftheroads-desktop.webp",
      section: "/projects/sideoftheroads-section.webp",
      mobile: "/projects/sideoftheroads-mobile.webp",
    },
  },
];

export const otherProjects = [
  {
    title: "Nairobi Professional",
    category: "E-commerce · Frontend",
    period: "Dec 2023 – Jun 2024",
    description:
      "E-commerce and marketing site for a hair-care and salon products brand for licensed stylists — a role-based platform for stylists, distributors and retail customers, plus an admin panel for account approvals, content publishing and sales monitoring.",
    stack: ["React.js", "JavaScript", "NestJS", "PostgreSQL", "Stripe", "Socket.io"],
  },
  {
    title: "Eagle Email Finder",
    category: "Lead generation · Frontend",
    period: "Oct 2023 – Feb 2024",
    description:
      "An intuitive UI for a lead-generation tool that finds and extracts email addresses from online sources.",
    stack: ["Next.js", "Chakra UI", "Zustand"],
  },
  {
    title: "Pharmacy POS",
    category: "Point of sale · Frontend",
    period: "Oct 2023 – Feb 2024",
    description:
      "Full CRUD inventory management for a pharmacy point-of-sale — stock levels, pricing and medicine details.",
    stack: ["Next.js", "Chakra UI", "Zustand"],
  },
] as const;

export const experience = [
  {
    role: "Associate Software Engineer",
    company: "Geekybugs",
    period: "Aug 2023 – Present",
    current: true,
    bullets: [
      "Built and maintained production-grade web applications with React.js and Next.js, and contributed to backend services using NestJS on recent projects.",
      "Partnered with design and product teams to translate UI/UX requirements into pixel-perfect, responsive interfaces, reducing revision cycles.",
      "Modernized legacy frontends into current React/Next.js codebases and collaborated with backend engineers to design and integrate scalable REST APIs.",
      "Improved code quality by debugging legacy systems, introducing linting/formatting standards, and enforcing code-review best practices.",
    ],
  },
] as const;

export const education = [
  {
    degree: "Bachelor of Science, Computer Science",
    school: "Pir Mehr Ali Shah Arid Agriculture University, Rawalpindi, Punjab",
    period: "2019 – 2023",
  },
  {
    degree: "FSc Pre-Engineering",
    school: "Punjab Group of Colleges, Lahore",
    period: "2016 – 2018",
  },
] as const;

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Work", href: "#projects" },
  { label: "Services", href: "#services" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
] as const;
