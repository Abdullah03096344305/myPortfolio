import type { Profile, SkillGroup } from "./types";

const skill = (...names: string[]): SkillGroup["skills"] => names.map((name) => ({ name }));

export const profile: Profile = {
  name: "Abdullah",
  fullName: "Abdullah Nazir Awan",
  title: "Software Engineer",
  roles: ["Full-Stack Engineer", "SaaS Builder", "AI Integrator", "DevOps Enthusiast"],
  tagline: "I build full-stack SaaS products with AI at the core — from Stripe billing to production deploys.",
  summary:
    "Software Engineer with full-stack SaaS experience in Next.js, React, TypeScript, and Supabase, plus a MERN and DevOps background (Docker, AWS, CI/CD). Skilled in AI-integrated features, subscription billing systems, and scalable backend architecture.",
  about: [
    "I'm a software engineer in Lahore who likes owning a product end to end. Day to day that means Next.js, React, TypeScript and Supabase — shaping the interface, designing the data model, and wiring up the parts users never see but always feel: billing, background jobs, access control.",
    "My path started in machine learning research, cleaning thousands of plant-leaf images to make a disease-detection model more accurate, and moved through MERN development into production SaaS. That mix means I'm as comfortable writing a Stripe webhook or a Dockerfile as I am designing an AI pipeline that returns grounded, structured results.",
    "I care about software that ships and keeps working: clear architecture, honest performance budgets, and deploys nobody has to worry about. If you're building something ambitious, I'd love to help.",
  ],
  location: "Lahore, Pakistan",
  email: "abdullahawan.dev@gmail.com",
  phone: "+92-309-6344305",
  availability: "Open to full-time roles & freelance SaaS projects",
  photo: "/images/abdullah.webp",
  resumeUrl: "/resume/Abdullah_Nazir_Awan.pdf",
  siteUrl: "https://abdullah-portfolio-eight-theta.vercel.app",

  socials: [
    { key: "github", label: "GitHub", href: "https://github.com/abdullah03096344305" },
    {
      key: "linkedin",
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/abdullah-nazir-awan-26002a262",
    },
    { key: "email", label: "Email", href: "mailto:abdullahawan.dev@gmail.com" },
    { key: "phone", label: "Phone", href: "tel:+923096344305" },
  ],

  stats: [
    { value: 3, suffix: "", label: "Professional roles" },
    { value: 5, suffix: "+", label: "Shipped / in-progress products" },
    { value: 5000, suffix: "+", label: "Images processed for ML" },
    { value: 12, suffix: "%", label: "Model accuracy gain" },
  ],

  experience: [
    {
      company: "TechRoniqs",
      role: "Associate Software Engineer",
      type: "Full-time",
      start: "03/2026",
      end: "Present",
      location: "Lahore",
      summary:
        "Building and maintaining production-grade SaaS applications with Next.js, React, TypeScript and Supabase.",
      highlights: [
        "Develop and maintain production-grade SaaS applications using Next.js, React.js, TypeScript, and Supabase, building scalable and high-performance web solutions.",
        "Engineer AI-powered features, integrate subscription and payment systems, automate backend workflows, and optimize application performance while contributing to system architecture, production debugging, and deployment.",
      ],
      tech: ["Next.js", "React", "TypeScript", "Supabase", "Stripe", "AI APIs"],
    },
    {
      company: "Tier's Limited",
      role: "MERN Stack Intern",
      type: "Internship",
      start: "06/2025",
      end: "08/2025",
      location: "Lahore",
      summary: "Built REST APIs and responsive React interfaces in an Agile team.",
      highlights: [
        "Developed and integrated RESTful APIs using Node.js and Express.js, optimizing API response times and application performance.",
        "Built responsive frontend components using React.js and Redux, collaborating in an Agile environment with Git for version control.",
      ],
      tech: ["Node.js", "Express", "React", "Redux", "MongoDB", "Git"],
    },
    {
      company: "AI Zaraan Software House",
      role: "AI/ML Research Intern",
      type: "Internship",
      start: "10/2024",
      end: "02/2025",
      location: "Lahore",
      summary: "Researched and built machine-learning models for plant disease detection.",
      highlights: [
        "Researched and implemented Machine Learning models for plant disease detection, processing and analyzing datasets to improve model performance.",
        "Developed an AI-based agricultural application, cleaning and augmenting 5,000+ plant leaf images using OpenCV to improve model accuracy by 12%.",
      ],
      tech: ["Python", "TensorFlow", "OpenCV"],
    },
  ],

  projects: [
    {
      slug: "raisemystore",
      name: "RaiseMyStore",
      tagline: "AI-powered store audits & AI shopping visibility SaaS for ecommerce store owners",
      period: "10/2026 – Present",
      status: "In Progress",
      description:
        "A SaaS built for ecommerce store owners that shows why another store outranks theirs in Google and AI shopping answers — then writes the fixes. A sister product to Semantic Spy for the same client; I'm building it end to end: product, backend, billing and the audit engine.",
      highlights: [
        "Designing and building the full product end to end: marketing site, member dashboard, async audit engine, billing and an internal admin console.",
        "Whole-store health scans crawl a site and run it through a deterministic rule engine (indexing, product data, category and product pages, images, AI-crawler access); an LLM then turns the findings into prioritised, ready-to-paste fixes.",
        "Beat-a-competitor audits compare a product or category page against the store outranking it, with verbatim evidence quotes so every gap is grounded in what the page actually says.",
        "AI Shopping Visibility scores how likely an AI assistant is to recommend a page, then live-tests shopper questions with real web search to see which URLs get cited.",
        "Self-serve Stripe billing with tiered plans, monthly scan allowances, one-off scan packs, plan changes and a customer portal; row-level security protects every member's data.",
      ],
      tech: ["Next.js", "React", "JavaScript", "Supabase", "Edge Functions", "BullMQ", "Puppeteer", "Claude", "DeepSeek", "Stripe"],
      architecture: [
        "Next.js App Router frontend with a hand-built design system; Supabase Postgres + Auth with row-level security on every table",
        "Audits run asynchronously in Supabase Edge Functions with a Redis/BullMQ worker option and a scheduler that recovers stuck jobs",
        "Three interchangeable audit pipelines: Claude with live search and fetch, or Serper + Puppeteer gathering feeding Claude or DeepSeek",
        "Store-health crawler fans out across edge functions, then a deterministic rule engine and an LLM synthesis step produce the fix list",
        "Credit-based scan metering charged only on success, Stripe webhooks keeping subscription state in sync",
        "Separate admin console, transactional email sequences, branded PDF export and a growing automated test suite",
      ],
      cover: "/projects/raisemystore/cover.webp",
      links: { live: "https://raisemystore.com/" },
      featured: true,
      accent: "#4F6BFF",
    },
    {
      slug: "semantic-spy",
      name: "Semantic Spy",
      tagline: "AI-powered SEO / GEO / AEO audit SaaS for corporate websites",
      period: "07/2026 – Present",
      status: "In Progress",
      description:
        "A SaaS platform for corporate and SaaS websites that runs forensic SEO and GEO (AEO) audits, comparing a page against a competitor and returning grounded evidence with ready-to-paste fixes.",
      highlights: [
        "Built a SaaS platform for forensic SEO/GEO (AEO) audits comparing a page against a competitor with grounded evidence and ready-to-paste fixes.",
        "Architected an async audit pipeline (Supabase Edge Functions + job queue) orchestrating scraping, AI analysis, and structured output.",
        "Implemented tiered subscription billing and credit-based metering with Stripe; designed RLS-backed role-based access (member/admin).",
      ],
      tech: ["Next.js", "TypeScript", "Supabase", "Puppeteer", "Claude", "DeepSeek", "Stripe"],
      architecture: [
        "Supabase Edge Functions + job queue run audits asynchronously",
        "Puppeteer scrapes the target and competitor pages",
        "Claude / DeepSeek analyse the pages and return structured, evidence-grounded output",
        "Stripe tiered subscriptions with credit-based usage metering",
        "Row-level security enforces member / admin roles",
      ],
      cover: "/projects/semantic-spy/cover.webp",
      links: { live: "https://www.semanticspy.com/" },
      featured: true,
      accent: "#7C5CFF",
    },
    {
      slug: "greenfinder",
      name: "greenfinder",
      tagline: "Golf travel booking platform",
      period: "09/2026 – Present",
      status: "In Progress",
      description:
        "A golf travel booking platform with responsive, dynamic booking workflows backed by REST APIs, AWS image storage and PostgreSQL.",
      highlights: [
        "Developed responsive and dynamic frontend interfaces using Next.js, React.js, and TypeScript, delivering seamless user experiences across golf travel booking workflows.",
        "Integrated RESTful APIs for dynamic data handling and backend communication, leveraging AWS for image storage and PostgreSQL for database integration.",
      ],
      tech: ["Next.js", "React", "TypeScript", "REST APIs", "AWS", "PostgreSQL"],
      cover: "/projects/greenfinder/cover.webp",
      links: { live: "https://www.greenfinder.com/" },
      featured: true,
      accent: "#22D3EE",
    },
    {
      slug: "docmate",
      name: "DocMate",
      tagline: "AI-powered code documentation generator (FYP)",
      status: "Academic",
      description:
        "My final-year project: a platform that analyses source code and automatically generates structured technical documentation.",
      highlights: [
        "Built an AI-powered platform to analyze source code and automatically generate structured technical documentation.",
        "Developed interactive frontend workflows and integrated AI APIs for code summarization and function-level explanations.",
      ],
      tech: ["Next.js", "Python", "AI APIs"],
      cover: "/projects/docmate/cover.webp",
      links: {}, // TODO(abdullah): add link
      featured: false,
      accent: "#F472B6",
    },
    {
      slug: "apio",
      name: "APIO",
      tagline: "AI-powered plant disease detection bot",
      status: "Academic",
      description:
        "An image-classification model for plant disease detection, served through a Flask API with a chatbot that suggests diagnoses and treatments.",
      highlights: [
        "Developed a machine learning model for plant disease detection using image classification.",
        "Built a Flask-based API for real-time predictions.",
        "Integrated chatbot functionality to provide disease diagnosis and treatment suggestions.",
      ],
      tech: ["Python", "TensorFlow", "Flask"],
      cover: "/projects/apio/cover.webp",
      links: {}, // TODO(abdullah): add link
      featured: false,
      accent: "#34D399",
    },
  ],

  skills: [
    { name: "Frontend", skills: skill("React", "Next.js", "Redux", "JavaScript", "TypeScript", "Tailwind") },
    { name: "Backend", skills: skill("Node.js", "Express", "ASP.NET Core", "Supabase", "REST APIs") },
    { name: "AI / ML", skills: skill("Python", "TensorFlow", "OpenCV", "Flask", "Claude API", "DeepSeek") },
    {
      name: "DevOps & Cloud",
      skills: skill("Docker", "Kubernetes", "AWS", "Azure", "Jenkins", "Ansible", "CI/CD"),
    },
    { name: "Databases", skills: skill("PostgreSQL", "MySQL", "MongoDB", "MS SQL") },
    { name: "Tools", skills: skill("Git", "Stripe", "Puppeteer", "Figma") },
  ],

  education: [
    {
      degree: "Bachelor of Science in Computer Science",
      school: "University of Engineering and Technology, Lahore",
      start: "2022",
      end: "2026",
      location: "Lahore, Pakistan",
      notes: ["Major: Computer Science", "Final-year project: DocMate"],
    },
  ],

  certifications: [
    { name: "DevOps Course", issuer: "Corvit Systems" },
    { name: "SQL (Advanced)", issuer: "HackerRank" },
    { name: "UX Design Professional", issuer: "Google" },
  ],

  leadership: [
    {
      org: "MLSA UET Lahore",
      role: "Member",
      description: "Active member contributing to AI and developer community initiatives.",
    },
    {
      org: "GDG Lahore",
      role: "Member",
      description: "Active member contributing to AI and developer community initiatives.",
    },
    {
      org: "ACM & SOFTEC",
      role: "Ambassador (2 years)",
      description: "Served as Ambassador for two years, organizing events and mentoring students.",
    },
  ],
};
