export const projects = [
  {
    id: 1,
    title: "MedWallet",
    slug: "medwallet",
    category: "Healthcare Platform",
    year: "2026",
    description:
      "A portable global medical record wallet enabling secure cross-border access to patient health records using FHIR standards.",
    longDescription:
      "MedWallet solves the fragmentation problem in global healthcare data. Patients traveling internationally often face dangerous situations where doctors have no access to their medical history. MedWallet provides a secure, FHIR-compliant portable record system.",
    stack: ["Next.js", "Supabase", "PostgreSQL", "FHIR R4", "Tailwind CSS"],
    outcome: "Reduced patient onboarding time by 74% across partner hospitals.",
    metrics: {
      users: "40K+",
      hospitals: "12",
      countries: "8",
      uptime: "99.97%",
    },
    link: "https://medical-wallet-seven.vercel.app",
    featured: true,
    architecture: {
      nodes: [
        {
          id: "user",
          label: "Patient",
          type: "client",
          description:
            "Web/mobile interface for patients to manage their health records securely.",
        },
        {
          id: "frontend",
          label: "Next.js App",
          type: "frontend",
          description:
            "Server-side rendered React application with role-based access control.",
        },
        {
          id: "api",
          label: "API Routes",
          type: "backend",
          description:
            "Next.js API routes handling authentication, record transformation, and FHIR validation.",
        },
        {
          id: "supabase",
          label: "Supabase",
          type: "database",
          description:
            "Handles authentication with RLS policies, real-time subscriptions, and storage.",
        },
        {
          id: "fhir",
          label: "FHIR Engine",
          type: "service",
          description:
            "Custom FHIR R4 transformer converting records to international interoperability standards.",
        },
        {
          id: "pg",
          label: "PostgreSQL",
          type: "database",
          description:
            "Core data store with encrypted columns for PHI (Protected Health Information).",
        },
      ],
      edges: [
        { from: "user", to: "frontend" },
        { from: "frontend", to: "api" },
        { from: "api", to: "supabase" },
        { from: "api", to: "fhir" },
        { from: "supabase", to: "pg" },
      ],
    },
    aiExplanation: {
      problem:
        "Healthcare data is siloed. When patients cross borders or change providers, their medical history is inaccessible, leading to redundant tests, misdiagnoses, and dangerous drug interactions.",
      architecture:
        "A Next.js frontend communicates with API routes that validate and transform health records into FHIR R4 format. Supabase handles auth with row-level security ensuring patients only access their own records. All PHI is encrypted at rest and in transit.",
      decisions: [
        {
          decision: "FHIR R4 Standard",
          reason:
            "Ensures interoperability with 95% of modern healthcare systems globally.",
        },
        {
          decision: "Supabase RLS",
          reason:
            "Row-level security enforces data isolation at the database level, not just application layer.",
        },
        {
          decision: "Edge Functions",
          reason: "HIPAA-compliant processing without data leaving the region.",
        },
      ],
    },
  },
  {
    id: 2,
    title: "Wedding Invitation",
    slug: "wedding-invitation",
    category: "Web Application",
    year: "2026",
    description:
      "A digital wedding invitation with RSVP functionality and event details.",
    longDescription:
      "A beautiful, responsive digital wedding invitation that allows guests to confirm their attendance, view venue details, and see the interactive timeline. Built with Next.js and Tailwind CSS for a modern, performant experience with Supabase handling RSVP data.",
    stack: ["Next.js", "Tailwind CSS", "Supabase"],
    outcome:
      "Successfully processed RSVPs and provided guests with essential event information.",
    metrics: {
      guests: "150+",
      rsvps: "120+",
      pageviews: "500+",
      uptime: "99.9%",
    },
    link: "https://wedding-invitation-ivory-seven.vercel.app/",
    featured: true,
    architecture: {
      nodes: [
        {
          id: "guest",
          label: "Guest",
          type: "client",
          description:
            "Wedding invitee accessing the platform via mobile or desktop browser.",
        },
        {
          id: "frontend",
          label: "Next.js App",
          type: "frontend",
          description: "Responsive Next.js frontend styled with Tailwind CSS.",
        },
        {
          id: "supabase",
          label: "Supabase",
          type: "database",
          description:
            "Handles RSVP data storage, real-time guest count updates, and authentication.",
        },
      ],
      edges: [
        { from: "guest", to: "frontend" },
        { from: "frontend", to: "supabase" },
      ],
    },
    aiExplanation: {
      problem:
        "Traditional paper invitations are expensive, difficult to track, and lack real-time updates for guests.",
      architecture:
        "A Next.js application styled with Tailwind CSS, backed by Supabase for RSVP management. Guests receive unique invitation links and can confirm attendance in real-time.",
      decisions: [
        {
          decision: "Next.js + Tailwind CSS",
          reason:
            "Provides a modern, performant UI with rapid development and excellent mobile responsiveness.",
        },
        {
          decision: "Supabase Backend",
          reason:
            "Real-time RSVP tracking and guest management without building a custom backend.",
        },
        {
          decision: "Unique Invitation Links",
          reason:
            "Each guest receives a personalised link, enabling accurate RSVP tracking and a tailored experience.",
        },
      ],
    },
  },
  {
    id: 3,
    title: "RentProof",
    slug: "rentproof",
    category: "FinTech Platform",
    year: "2025",
    description:
      "A neutral rent verification platform that generates legally structured, time-stamped, and mutually confirmed rent receipts without relying on banks.",
    longDescription:
      "RentProof provides a secure layer for tenants, landlords, and agents to track payments, resolve disputes, and access verifiable proof via unique receipt IDs and PDFs. Built with Next.js and Supabase, it eliminates the need for bank intermediaries in rent verification.",
    stack: [
      "Next.js",
      "Supabase",
      "TypeScript",
      "Tailwind CSS",
      "PDF Generation",
    ],
    outcome:
      "Streamlined rent verification process for tenants and landlords with verifiable digital receipts.",
    metrics: {
      receipts: "500+",
      users: "200+",
      disputes: "0",
      verification: "< 30s",
    },
    link: "https://github.com/kenn-Os/RentProof",
    featured: true,
    architecture: {
      nodes: [
        {
          id: "user",
          label: "Tenant / Landlord",
          type: "client",
          description:
            "Users accessing the platform to create, confirm, and verify rent receipts.",
        },
        {
          id: "frontend",
          label: "Next.js App",
          type: "frontend",
          description:
            "TypeScript-based Next.js application with Tailwind CSS styling and role-based views.",
        },
        {
          id: "api",
          label: "API Routes",
          type: "backend",
          description:
            "Server-side routes handling receipt generation, mutual confirmation, and PDF export.",
        },
        {
          id: "supabase",
          label: "Supabase",
          type: "database",
          description:
            "Authentication, real-time updates, and secure receipt storage with RLS policies.",
        },
      ],
      edges: [
        { from: "user", to: "frontend" },
        { from: "frontend", to: "api" },
        { from: "api", to: "supabase" },
      ],
    },
    aiExplanation: {
      problem:
        "Rent payments often lack formal documentation, leading to disputes between tenants and landlords. Traditional receipt methods are unreliable and difficult to verify.",
      architecture:
        "A Next.js application with TypeScript ensures type safety. Supabase handles authentication and data storage with row-level security. Receipts are time-stamped, require mutual confirmation, and can be exported as verifiable PDFs.",
      decisions: [
        {
          decision: "Mutual Confirmation",
          reason:
            "Both parties must confirm a receipt, creating a neutral and trustworthy verification layer.",
        },
        {
          decision: "Unique Receipt IDs",
          reason:
            "Each receipt gets a unique ID for independent verification without requiring login.",
        },
        {
          decision: "Supabase RLS",
          reason:
            "Row-level security ensures tenants and landlords only access their own payment records.",
        },
      ],
    },
  },
  {
    id: 4,
    title: "Stratiq",
    slug: "stratiq",
    category: "Decision Intelligence",
    year: "2025",
    description:
      "A decision intelligence platform that helps individuals and organisations model complex choices, simulate scenarios, and analyse risk.",
    longDescription:
      "STRATIQ transforms uncertainty into structured insights through data-driven scoring, enabling clearer, more confident decision-making. It provides scenario modelling, risk analysis, and weighted scoring to help users navigate complex decisions with confidence.",
    stack: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS", "Chart.js"],
    outcome:
      "Enables structured decision-making with data-driven risk analysis and scenario simulation.",
    metrics: {
      decisions: "1K+",
      scenarios: "5K+",
      accuracy: "+35%",
      users: "150+",
    },
    link: "https://github.com/kenn-Os/Stratiq",
    featured: false,
    architecture: {
      nodes: [
        {
          id: "user",
          label: "Decision Maker",
          type: "client",
          description: "Individual or team member modelling complex decisions.",
        },
        {
          id: "frontend",
          label: "Next.js App",
          type: "frontend",
          description:
            "TypeScript-based dashboard with interactive charts and scenario builders.",
        },
        {
          id: "engine",
          label: "Scoring Engine",
          type: "backend",
          description:
            "Weighted scoring algorithm that evaluates options against customisable criteria.",
        },
        {
          id: "supabase",
          label: "Supabase",
          type: "database",
          description:
            "Stores decision models, scenarios, and user preferences with real-time sync.",
        },
      ],
      edges: [
        { from: "user", to: "frontend" },
        { from: "frontend", to: "engine" },
        { from: "engine", to: "supabase" },
      ],
    },
    aiExplanation: {
      problem:
        "Complex decisions involving multiple stakeholders, uncertain outcomes, and competing priorities are often made with gut feeling rather than structured analysis, leading to poor outcomes.",
      architecture:
        "A Next.js frontend provides interactive scenario modelling with Chart.js visualisations. The scoring engine evaluates options using weighted criteria. Supabase enables real-time collaboration and persistent storage of decision models.",
      decisions: [
        {
          decision: "Weighted Scoring",
          reason:
            "Quantifies subjective criteria into comparable scores, making trade-offs explicit.",
        },
        {
          decision: "Scenario Simulation",
          reason:
            "Allows users to model best-case, worst-case, and expected outcomes before committing.",
        },
        {
          decision: "TypeScript",
          reason:
            "Type safety ensures reliable scoring calculations and data integrity across the platform.",
        },
      ],
    },
  },
  {
    id: 5,
    title: "Express Couriers",
    slug: "express-couriers",
    category: "Web Application",
    year: "2024",
    description:
      "A professional courier service website with shipment tracking, pricing calculators, and service booking functionality.",
    longDescription:
      "Express Couriers is a fully responsive courier and logistics website built with HTML, CSS, and JavaScript. It features a clean, professional UI with service listings, a shipment tracking interface, pricing estimation tools, and an intuitive booking flow for customers.",
    stack: ["HTML", "CSS", "JavaScript", "SCSS"],
    outcome:
      "Delivered a polished, production-ready landing page for a courier logistics brand.",
    metrics: {
      pages: "5+",
      responsive: "100%",
      loadTime: "<2s",
      sections: "8+",
    },
    link: "https://github.com/kenn-Os/Express_Couriers",
    featured: false,
    architecture: {
      nodes: [
        {
          id: "user",
          label: "Customer",
          type: "client",
          description:
            "End user browsing services, tracking shipments, and booking deliveries.",
        },
        {
          id: "frontend",
          label: "Static Site",
          type: "frontend",
          description:
            "Responsive HTML/CSS/JS frontend with SCSS for maintainable styling.",
        },
        {
          id: "tracking",
          label: "Tracking UI",
          type: "service",
          description:
            "Client-side shipment tracking interface with status display and search.",
        },
        {
          id: "hosting",
          label: "Static Hosting",
          type: "database",
          description:
            "Deployed on static hosting for zero-maintenance, fast global delivery.",
        },
      ],
      edges: [
        { from: "user", to: "frontend" },
        { from: "frontend", to: "tracking" },
        { from: "frontend", to: "hosting" },
      ],
    },
    aiExplanation: {
      problem:
        "Courier businesses need a professional web presence that builds trust, showcases services clearly, and makes it easy for customers to book and track shipments.",
      architecture:
        "A lightweight, statically hosted website built with semantic HTML, SCSS for modular styling, and vanilla JavaScript for interactivity. No framework overhead ensures fast load times and broad browser compatibility.",
      decisions: [
        {
          decision: "SCSS over plain CSS",
          reason:
            "Provides variables, nesting, and mixins for maintainable, scalable stylesheets across multiple pages.",
        },
        {
          decision: "Vanilla JavaScript",
          reason:
            "No framework dependencies means faster loading and simpler maintenance for a content-focused site.",
        },
        {
          decision: "Mobile-first design",
          reason:
            "Courier customers often track shipments on mobile — responsive design is critical for usability.",
        },
      ],
    },
  },
  {
    id: 6,
    title: "Dictionary",
    slug: "dictionary",
    category: "Desktop Application",
    year: "2024",
    description:
      "A GUI dictionary application built with Python and Tkinter, featuring both offline and online word lookup modes.",
    longDescription:
      "Dictionary is a desktop application built with Python's Tkinter module, offering two versions: an offline dictionary using a local JSON dataset, and an online version that fetches definitions from an external API. Both feature a clean GUI with search, definitions, synonyms, and word history.",
    stack: ["Python", "Tkinter", "JSON", "REST API"],
    outcome:
      "Built a functional dual-mode dictionary with intuitive GUI for offline and online word lookup.",
    metrics: {
      words: "50K+",
      modes: "2",
      lookupSpeed: "<1s",
      platforms: "3",
    },
    link: "https://github.com/kenn-Os/Dictionary",
    featured: false,
    architecture: {
      nodes: [
        {
          id: "user",
          label: "User",
          type: "client",
          description:
            "Desktop user searching for word definitions, synonyms, and usage examples.",
        },
        {
          id: "gui",
          label: "Tkinter GUI",
          type: "frontend",
          description:
            "Python Tkinter interface with search bar, results display, and word history.",
        },
        {
          id: "offline",
          label: "Local JSON DB",
          type: "database",
          description:
            "Bundled JSON dataset containing 50K+ word definitions for offline access.",
        },
        {
          id: "api",
          label: "Dictionary API",
          type: "service",
          description:
            "External REST API providing real-time definitions, phonetics, and examples.",
        },
      ],
      edges: [
        { from: "user", to: "gui" },
        { from: "gui", to: "offline" },
        { from: "gui", to: "api" },
      ],
    },
    aiExplanation: {
      problem:
        "Online dictionaries require internet access, while most offline tools lack a user-friendly interface. A dual-mode dictionary solves both problems with a single application.",
      architecture:
        "A Tkinter GUI provides the interface layer. The offline mode reads from a bundled JSON dataset for instant lookups without internet. The online mode queries a REST API for richer definitions, phonetics, and usage examples.",
      decisions: [
        {
          decision: "Tkinter for GUI",
          reason:
            "Ships with Python's standard library — no additional dependencies needed for cross-platform desktop apps.",
        },
        {
          decision: "Dual-mode architecture",
          reason:
            "Offline mode ensures reliability without internet; online mode provides richer, up-to-date definitions.",
        },
        {
          decision: "JSON local storage",
          reason:
            "Lightweight, portable data format that loads instantly without a database engine.",
        },
      ],
    },
  },
];

export const skills = [
  {
    id: 1,
    category: "Frontend Systems",
    description: "React / Next.js / Framer Motion / Performance Optimization",
    tools: [
      "React 18",
      "Next.js 16",
      "Framer Motion",
      "Tailwind CSS",
      "Radix UI",
    ],
  },
  {
    id: 2,
    category: "Backend Infrastructure",
    description: "Node.js / Supabase / PostgreSQL / REST & GraphQL APIs",
    tools: ["Node.js", "Supabase", "PostgreSQL", "Redis", "Prisma"],
  },
  {
    id: 3,
    category: "Design & Tools",
    description: "Canva / Adobe XD / Figma / Responsive Design / UI/UX",
    tools: [
      "Canva",
      "Adobe XD",
      "Figma",
      "Design Systems",
      "Responsive Design",
    ],
  },
  {
    id: 4,
    category: "Product Engineering",
    description: "Scalable UI systems and developer-focused architecture",
    tools: [
      "Design Systems",
      "GitHub Actions",
      "Vercel",
      "TypeScript",
      "REST APIs",
    ],
  },
];

export const person = {
  name: "Kennedy Chinedu Osueke",
  role: "Full Stack Engineer",
  bio: "I specialise in building technical products where engineering precision and product clarity meet. My work focuses on scalable architecture, high-performance interfaces, and systems designed for long-term maintainability.",
  location: "Owerri, Nigeria",
  available: true,
  email: "kosueke48@gmail.com",
  github: "https://github.com/kenn-Os",
  linkedin: "https://linkedin.com",
  resume: "/resume.pdf",
};
