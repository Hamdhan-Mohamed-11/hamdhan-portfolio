// Single source of truth for the portfolio site and the CV.
// Edit this file to add projects, update experience or change contact details.

export type ProjectKind = "Client work" | "Full-stack" | "Academic";

export interface Project {
  slug: string;
  name: string;
  tagline: string;
  kind: ProjectKind;
  period: string;
  status?: string;
  role: string;
  stack: string[];
  points: string[];
  live?: string;
  repo?: string;
  /** Screenshot of the running app: "page" scrolls inside a browser frame, "art" is a still image. */
  preview?: { src: string; type: "page" | "art"; alt: string };
  /** Tint used for the project cover, from the palette in index.css */
  tint: "steel" | "moss" | "clay" | "ink" | "sky" | "plum";
  featured?: boolean;
  /** Show on the CV */
  cv?: boolean;
}

export const profile = {
  name: "Hamdhan Mohamed Ameen",
  shortName: "Hamdhan",
  role: "Junior Full-Stack Developer",
  roles: ["full-stack web apps", "online stores with real admin panels", "React front ends", "Node, PHP and Python APIs"],
  location: "Kandy, Sri Lanka",
  email: "hamdhanm30@gmail.com",
  phone: "+94 77 187 1471",
  phoneHref: "tel:+94771871471",
  github: "https://github.com/Hamdhan-Mohamed-11",
  githubLabel: "github.com/Hamdhan-Mohamed-11",
  linkedin: "https://www.linkedin.com/in/hamdhan-mohamed-b24429216/",
  linkedinLabel: "linkedin.com/in/hamdhan-mohamed-b24429216",
  photo: "/img/hamdhan.jpg",
  avatar: "/img/hamdhan-avatar.jpg",
  available: "Open to full-stack and front-end roles",

  intro:
    "I build web apps from the database up to the button you click. Most days that means React and TypeScript on the front, Node, PHP or Python behind it, and PostgreSQL or MySQL underneath.",

  about: [
    "I'm a junior full-stack developer from Kandy. At Zerostix I started on the front end and now take full-stack work: storefronts, dealership sites and the admin panels that the shop owners use every day, plus the servers they run on.",
    "Outside work I'm finishing a BSc (Hons) in Software Engineering. My final-year project is a gym management system with AI-drafted workout plans that a trainer approves before a member sees them.",
    "I care about the parts users don't see until they break: permissions checked on the server, bookings that can't double up, payments that can't be credited twice.",
  ],

  summaryCv:
    "Junior full-stack developer with 9 months of industry experience at Zerostix (Pvt) Ltd, building and maintaining production e-commerce and dealership websites for Sri Lankan businesses. Works across React, TypeScript, Node.js/Express, PHP, Python/Flask, PostgreSQL and MySQL, and handles hosting, DNS and server migrations. Final-year BSc (Hons) Software Engineering student.",

  facts: [
    { label: "Based in", value: "Kandy, Sri Lanka" },
    { label: "Working at", value: "Zerostix (Pvt) Ltd" },
    { label: "Studying", value: "BSc (Hons) Software Engineering" },
    { label: "Industry experience", value: "9 months" },
  ],
};

export const experience = [
  {
    company: "Zerostix (Pvt) Ltd",
    role: "Front-End Developer, now taking full-stack work",
    period: "Apr 2026 – Present",
    location: "Sri Lanka",
    points: [
      "Build and maintain production websites for Sri Lankan brands: Rivo (electronics), FreAir (air conditioners), Rivon Lanka (electric vehicles) and Rover (bikes).",
      "Since Oct 2026, deliver full-stack features in PHP and MySQL: order management, inventory, invoices and packing slips, coupons, returns and warranty claims.",
      "Moved the company's sites, databases and 15 mailboxes from HostGator to InterServer, handling DNS, SSL certificates and cron jobs; verified all 746 mail messages after the move.",
      "Turn designs into responsive, accessible pages and keep the shared storefront code reusable across several client brands.",
    ],
  },
];

export const projects: Project[] = [
  {
    slug: "gym",
    name: "Enhanz Fitness Gym System",
    tagline: "Gym management and workout tracking with AI-drafted training plans.",
    kind: "Academic",
    period: "Oct 2026 – Jul 2027",
    status: "In progress, final-year project",
    role: "Solo developer",
    stack: ["React", "TypeScript", "Express", "PostgreSQL", "Prisma", "Ollama", "Docker"],
    points: [
      "Memberships, renewals, fees, partial payments, invoices and overdue alerts for a real gym in Daulagala.",
      "Attendance by reception check-in or QR self check-in from a member's phone.",
      "Personal-training bookings protected from overlaps by a database exclusion constraint.",
      "A local open-weight LLM drafts workout plans from an approved exercise catalogue; a trainer reviews every plan before a member sees it.",
      "Workout logging with progress charts, XP, levels and badges that respect rest days.",
    ],
    tint: "moss",
    featured: true,
    cv: true,
  },
  {
    slug: "educeet",
    name: "Educeet",
    tagline: "Online learning platform for live courses, batches and instalment payments.",
    kind: "Full-stack",
    period: "2026",
    role: "Full-stack developer (team of 2)",
    stack: ["React 19", "TypeScript", "Express 5", "Prisma", "PostgreSQL", "Supabase", "PayHere"],
    points: [
      "Student, teacher and admin dashboards with classrooms, materials, recordings, assignments, attendance and certificates.",
      "Card payments through PayHere or bank transfer with admin approval, in full or by instalment.",
      "Every permission enforced on the server; seat holds are atomic and payment callbacks are idempotent so nobody is charged or enrolled twice.",
      "Launch hardening: row-level security lockdown, Content Security Policy, runbook and security notes.",
    ],
    live: "https://educeet-client-five.vercel.app",
    repo: "https://github.com/Hamdhan-Mohamed-11/educeet",
    preview: { src: "/img/projects/educeet.webp", type: "page", alt: "Educeet home page with the Spoken English course, features and enrolment steps" },
    tint: "steel",
    featured: true,
    cv: true,
  },
  {
    slug: "clinicconnect",
    name: "ClinicConnect",
    tagline: "Appointment and clinic management for a network of private medical clinics.",
    kind: "Academic",
    period: "2026",
    role: "Group project",
    stack: ["Python", "Flask", "SQLAlchemy", "React 19", "Tailwind CSS", "Playwright"],
    points: [
      "Doctor search by specialisation, clinic, service and date; booking, rescheduling and cancellation with status tracking.",
      "Separate patient, doctor, reception and admin views, with reports on no-shows, cancellations and demand, exportable as CSV.",
      "Security built in: scrypt hashing, CSRF tokens, session rotation, account lockout, role checks on every endpoint and audit logging.",
      "Double-booking blocked at the database level; email and in-app reminders 24 hours before each visit.",
    ],
    tint: "sky",
    featured: true,
    cv: true,
  },
  {
    slug: "airacare",
    name: "AiraCare",
    tagline: "A 3D pet companion that rewards users for finishing activities in a care app.",
    kind: "Full-stack",
    period: "2026",
    status: "MVP",
    role: "Developer",
    stack: ["React 19", "Three.js", "TypeScript", "Next.js", "Cloudflare Workers"],
    points: [
      "Miso the cat and Tavi the dog, animated in a 3D room: tap, stroke, wave and jump, with sound and a low-graphics mode.",
      "Eight accessories across six equipment slots, try-on for locked items and saved outfits per character.",
      "Completing an activity earns a chest; reward odds are chosen on the server and repeat requests never award twice.",
    ],
    preview: { src: "/img/projects/airacare.webp", type: "art", alt: "Miso the cat and Tavi the dog wearing caps, glasses and shirts from the reward chests" },
    tint: "plum",
    featured: true,
    cv: true,
  },
  {
    slug: "rivo",
    name: "Rivo",
    tagline: "Electronics store for rivo.lk with a full shop-owner admin panel.",
    kind: "Client work",
    period: "2026",
    role: "Developer at Zerostix",
    stack: ["PHP", "MySQL", "JavaScript", "HTML & CSS"],
    points: [
      "Storefront with categories, live search, product comparison, cart, delivery options and checkout.",
      "Admin for products, bulk specs, inventory, orders, invoices, packing slips, coupons, promotions, returns, warranty and reports.",
      "Blog, reviews and an SEO sitemap.",
    ],
    live: "https://rivo.lk",
    preview: { src: "/img/projects/rivo.webp", type: "page", alt: "Rivo home page with product categories, deals and new arrivals" },
    tint: "ink",
    cv: true,
  },
  {
    slug: "freair",
    name: "FreAir",
    tagline: "Air-conditioner store for freair.lk, built on the Rivo platform.",
    kind: "Client work",
    period: "2026",
    role: "Developer at Zerostix",
    stack: ["PHP", "MySQL", "JavaScript"],
    points: [
      "Reworked the shared storefront for a new brand: own theme, hero and AC-type browsing.",
      "Installation requests and delivery handled from the same admin panel as orders.",
    ],
    live: "https://freair.lk/",
    preview: { src: "/img/projects/freair.webp", type: "page", alt: "FreAir home page with air-conditioner types and new arrivals" },
    tint: "sky",
  },
  {
    slug: "rivon",
    name: "Rivon Lanka",
    tagline: "Electric-vehicle dealership site with test-drive booking.",
    kind: "Client work",
    period: "2026",
    role: "Developer at Zerostix",
    stack: ["PHP", "MySQL", "JavaScript", "HTML & CSS"],
    points: [
      "Fleet pages with side-by-side comparison, brochures and pre-orders.",
      "Test-drive booking, service requests and dealer enquiries, each landing in the admin panel.",
      "Charging-station page and customer accounts with profiles.",
    ],
    live: "https://rivonlanka.lk",
    tint: "moss",
    cv: false,
  },
  {
    slug: "rover",
    name: "Rover",
    tagline: "Petrol and electric bike dealership site, adapted from the Rivon build.",
    kind: "Client work",
    period: "2026",
    role: "Developer at Zerostix",
    stack: ["PHP", "MySQL", "JavaScript"],
    points: [
      "Re-themed the dealership platform for bikes and scooters: bookings, service requests and enquiries.",
      "News, blogs and FAQs managed by the client from the admin panel.",
    ],
    live: "https://rover.lk",
    preview: { src: "/img/projects/rover.webp", type: "page", alt: "Rover home page with the hero, about section and bike features" },
    tint: "clay",
  },
  {
    slug: "pick-a-book",
    name: "Pick a Book",
    tagline: "Member portal and quiz game for a reading club.",
    kind: "Full-stack",
    period: "2026",
    role: "Solo developer",
    stack: ["Next.js 16", "TypeScript", "Supabase", "PostgreSQL"],
    points: [
      "Profiles, reading history, session attendance and points, membership renewal and a catalogue with a member discount.",
      "Deployed with the club's quiz game on one VPS as separate services.",
    ],
    repo: "https://github.com/Hamdhan-Mohamed-11/member-register",
    tint: "clay",
  },
  {
    slug: "freshmart",
    name: "FreshMart",
    tagline: "Grocery delivery system in Java built around five design patterns.",
    kind: "Academic",
    period: "2026",
    role: "Solo coursework",
    stack: ["Java 17", "JUnit 5"],
    points: [
      "Products, stock, customer accounts, delivery orders, tracking, cancellation and invoices.",
      "Builder, Observer, Strategy, State and Decorator patterns, each covered by unit tests.",
    ],
    repo: "https://github.com/Hamdhan-Mohamed-11/freshmart-grocery-delivery",
    tint: "ink",
  },
  {
    slug: "banana-iq",
    name: "Banana IQ Challenge",
    tagline: "Timed visual maths puzzles that end with an IQ-style rating.",
    kind: "Full-stack",
    period: "2026",
    role: "Solo developer",
    stack: ["JavaScript", "PHP", "MySQL"],
    points: [
      "Accounts with hashed passwords, 10 live puzzles per game, a 15-second timer and streak bonuses.",
      "Top-10 leaderboard stored in MySQL.",
    ],
    repo: "https://github.com/Hamdhan-Mohamed-11/banana-iq-game",
    tint: "steel",
  },
];

export const skills = [
  { group: "Front end", items: ["React", "TypeScript", "JavaScript", "Next.js", "Vite", "Tailwind CSS", "HTML & CSS", "Three.js"] },
  { group: "Back end", items: ["Node.js", "Express", "PHP", "Python", "Flask", "Java", "REST APIs"] },
  { group: "Data", items: ["PostgreSQL", "MySQL", "Prisma", "SQLAlchemy", "Supabase", "SQLite"] },
  { group: "Tools and hosting", items: ["Git & GitHub", "Vercel", "cPanel", "DirectAdmin", "DNS, SSL & mail", "Docker", "Playwright", "Vitest", "JUnit"] },
];

export const capabilities = [
  { title: "Online stores", body: "Storefront, cart and checkout, plus the admin panel behind it: stock, orders, invoices, coupons and returns." },
  { title: "Booking systems", body: "Appointments, test drives and training sessions, with rules that stop two people taking the same slot." },
  { title: "Payments", body: "PayHere card payments and bank transfers with approval, full or by instalment, credited exactly once." },
  { title: "Secure accounts", body: "Login, roles and permissions checked on the server, with lockouts, CSRF protection and audit logs." },
  { title: "Hosting and migration", body: "Moving live sites, databases and email between hosts without losing data, then keeping them running." },
  { title: "AI features", body: "LLM-drafted content with a human check before it ships, running locally or through an API." },
];

export const education = [
  {
    title: "BSc (Hons) Software Engineering",
    place: "Kingston University (top-up), ESOFT Metro Campus",
    period: "2026 – 2027",
    note: "In progress. Final-year project: AI-assisted gym management system.",
  },
  { title: "Higher National Diploma in Software Engineering", place: "ESOFT Metro Campus", period: "Completed", note: "" },
  { title: "Diploma in Information Technology", place: "ESOFT Metro Campus", period: "Completed", note: "" },
  { title: "G.C.E. Advanced Level", place: "Kingswood College, Kandy", period: "Completed", note: "" },
];
