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
  { label: "Shipped projects", value: 4, suffix: "+" },
  { label: "Technologies used", value: 15, suffix: "+" },
] as const;

export const skillGroups = [
  {
    category: "Languages",
    skills: ["JavaScript", "TypeScript"],
  },
  {
    category: "Frontend",
    skills: ["React.js", "Next.js", "Redux", "Zustand", "Tailwind CSS", "Chakra UI"],
  },
  {
    category: "Backend",
    skills: ["Node.js", "NestJS"],
  },
  {
    category: "Database & Cloud",
    skills: ["PostgreSQL", "Firebase", "AWS"],
  },
  {
    category: "Integrations & Tools",
    skills: [
      "Stripe",
      "Plaid",
      "Socket.io",
      "Google Maps API",
      "PostHog",
      "Git/GitHub",
      "Husky",
    ],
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

export const projects = [
  {
    title: "Directed IRA (DIRA)",
    subtitle: "Full-Stack",
    period: "Sep 2024 – Present",
    description:
      "A self-directed retirement account platform enabling users to invest in alternative assets (real estate, precious metals, private equity) with secure communication and account management.",
    bullets: [
      "Contributed to both frontend (React.js, Zustand, Chakra UI) and backend (NestJS) development, marking a transition into full-stack ownership.",
      "Integrated Google Maps API and Plaid for location-based features and financial account linking, and PostHog for product analytics.",
      "Deployed and maintained services on AWS, using Husky for pre-commit quality checks.",
    ],
    stack: [
      "React.js",
      "NestJS",
      "Zustand",
      "Chakra UI",
      "AWS",
      "Google Maps API",
      "Plaid",
      "PostHog",
      "Husky",
    ],
  },
  {
    title: "Side of the Roads",
    subtitle: "Full-Stack Marketplace",
    period: "Feb 2024 – Oct 2024",
    description:
      "A role-based marketplace platform covering Free Stuff, Business, Vendor, and Garage Sale listings.",
    bullets: [
      "Built a role-based admin panel for super admins, admins, and distributors to manage listings and users.",
      "Implemented core marketplace features end-to-end across Next.js frontend and NestJS backend.",
    ],
    stack: ["Next.js", "NestJS", "Zustand", "Chakra UI", "Google Maps API"],
  },
  {
    title: "Nairobi",
    subtitle: "Frontend",
    period: "Dec 2023 – Jun 2024",
    description:
      "E-commerce and marketing site for Nairobi Professional, a hair-care and salon products brand for licensed stylists.",
    bullets: [
      "Developed a role-based platform for stylists, distributors, and retail customers, plus an admin panel for account approvals, content publishing, and sales/growth monitoring.",
    ],
    stack: ["React.js", "JavaScript", "NestJS", "PostgreSQL", "Stripe", "Socket.io"],
  },
  {
    title: "Eagle Email Finder & Pharmacy POS",
    subtitle: "Frontend",
    period: "Oct 2023 – Feb 2024",
    description:
      "Two independent frontend engagements: a lead-generation email finder tool and a full-featured pharmacy point-of-sale system.",
    bullets: [
      "Eagle Email Finder: designed an intuitive UI for a lead-generation tool that finds and extracts email addresses from online sources.",
      "Pharmacy POS: built full CRUD functionality for inventory management, including stock levels, pricing, and medicine details.",
    ],
    stack: ["Next.js", "Chakra UI", "Zustand"],
  },
] as const;

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
] as const;
