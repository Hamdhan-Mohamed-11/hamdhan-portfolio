// Single source of truth for the portfolio site and the CV.
// Edit this file to add projects, update experience or change contact details.

export type ProjectKind = "Client work" | "Personal" | "Hackathon" | "Academic";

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
  /** Optional phone-sized screenshot, shown in a phone frame next to the desktop preview. */
  mobile?: { src: string; alt: string }[];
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
  website: "https://hamdhan-portfolio-phi.vercel.app",
  websiteLabel: "hamdhan-portfolio-phi.vercel.app",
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
      "Build and maintain production websites for Sri Lankan brands: Rivo (electronics), Freair (air conditioners), Rivon Lanka (electric vehicles) and Rover (bikes).",
      "Since Oct 2026, deliver full-stack features in PHP and MySQL: order management, inventory, invoices and packing slips, coupons, returns and warranty claims.",
      "Moved the company's sites, databases and 15 mailboxes from HostGator to InterServer, handling DNS, SSL certificates and cron jobs; verified all 746 mail messages after the move.",
      "Turn designs into responsive, accessible pages and keep the shared storefront code reusable across several client brands.",
    ],
  },
];

export const projects: Project[] = [
  {
    slug: "airacare",
    name: "AiraCare",
    tagline: "Website and mobile web app for AiraCare, an animal rescue and pet-care organisation in Sri Lanka.",
    kind: "Client work",
    period: "2026",
    role: "Developer at Zerostix",
    stack: ["React", "Vite", "Bootstrap", "Capacitor", "Leaflet", "REST API"],
    points: [
      "Pet-parent app at airacare.lk/app, also on Google Play through Capacitor: pet profiles, health records, care reminders and expense tracking on one dashboard.",
      "AiraMart pet store with products from nearby vet clinics, a basket and monthly auto-delivery across Colombo.",
      "Services marketplace for boarding, grooming and sitting, where providers can list their own services.",
      "Aira Points for daily visits and care checklists, with levels, streaks, referrals and point transfers.",
      "Public site telling the rescue's story, and an online feeder where supporters feed the rescued cats and watch on a live camera.",
    ],
    live: "https://airacare.lk",
    preview: { src: "/img/projects/airacare.webp", type: "page", alt: "AiraCare home page with the rescue's story, mission and team" },
    mobile: [
      { src: "/img/projects/airacare-app-home.webp", alt: "AiraCare app dashboard with pets, reminders, streak and points" },
      { src: "/img/projects/airacare-app-shop.webp", alt: "AiraMart pet store with monthly auto-delivery and top products" },
      { src: "/img/projects/airacare-app-services.webp", alt: "Pet services: boarding, grooming and sitting from providers in Colombo" },
      { src: "/img/projects/airacare-app-points.webp", alt: "Aira Points balance, referrals and recent activity" },
    ],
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
      "Admin for products, bulk specs, inventory, orders, invoices, coupons, promotions, returns, warranty and reports.",
      "Blog, reviews and an SEO sitemap.",
    ],
    live: "https://rivo.lk",
    preview: { src: "/img/projects/rivo.webp", type: "page", alt: "Rivo home page with product categories, deals and new arrivals" },
    tint: "ink",
    cv: true,
  },
  {
    slug: "fluento",
    name: "Fluento",
    tagline: "Live online English courses with batches, instalment payments and Google Meet classes. Formerly Educeet.",
    kind: "Personal",
    period: "2026",
    role: "Full-stack developer (team of 2)",
    stack: ["React 19", "TypeScript", "Express 5", "Prisma", "PostgreSQL", "Supabase", "PayHere", "Google Meet API"],
    points: [
      "Student, teacher, admin and parent dashboards: classrooms, materials, recordings, assignments, attendance and certificates.",
      "Card payments through PayHere or bank transfer with admin approval, in full or by instalment, with daily payment reminders.",
      "Google Calendar and Meet integration creates class links, takes attendance and collects recordings on a schedule.",
      "Family accounts and parental consent for under-18s under Sri Lanka's PDPA, plus optional two-step login for admins.",
      "Installable as a phone app with an offline page; every permission checked on the server.",
    ],
    live: "https://educeet-client-five.vercel.app",
    repo: "https://github.com/Hamdhan-Mohamed-11/fluento",
    preview: { src: "/img/projects/fluento.webp", type: "page", alt: "Fluento home page with the Spoken English course, what is included and how it works" },
    mobile: [{ src: "/img/projects/fluento-app-home.webp", alt: "Fluento home page on a phone" }],
    tint: "steel",
    featured: true,
    cv: true,
  },
  {
    slug: "seeker",
    name: "SEEKER Portal",
    tagline: "Daily practice tracker for Aligned You's coaching cohorts, on the web and as phone apps.",
    kind: "Client work",
    period: "2026",
    status: "Shipped, hosting ended",
    role: "Full-stack developer",
    stack: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Capacitor"],
    points: [
      "Members log minutes across six practice elements; the server confirms Core and Full days, points, weekly streaks and a month heatmap.",
      "Four roles: member, facilitator, HR viewer and admin. Employers only ever see group numbers, and reflection notes are encrypted.",
      "Facilitator tools and cohort reports with CSV and PDF export.",
      "iOS and Android apps built with Capacitor around the same site and login.",
      "Shipped and used by the client. The site went offline when the client stopped renewing the server, so these screens come from a local copy with fictional demo data.",
    ],
    preview: { src: "/img/projects/seeker.webp", type: "page", alt: "AlignedYou bookshelf: printed books members can reserve, with covers and copies left" },
    mobile: [
      { src: "/img/projects/seeker-app-today.webp", alt: "Member Today screen with weekly Core days and the six SEEKER practices" },
      { src: "/img/projects/seeker-app-books.webp", alt: "AlignedYou bookshelf where members reserve printed books" },
      { src: "/img/projects/seeker-app-articles.webp", alt: "AlignedYou Journal articles read inside the app" },
      { src: "/img/projects/seeker-app-rewards.webp", alt: "Milestones screen with the next badge and earned badges" },
    ],
    tint: "moss",
    cv: true,
  },
  {
    slug: "pick-a-book",
    name: "Pick a Book Members",
    tagline: "Member portal for the Pick a Book reading club at member.pickabook.club.",
    kind: "Client work",
    period: "2026",
    status: "Shipped, hosting ended",
    role: "Full-stack developer",
    stack: ["Next.js 16", "TypeScript", "Supabase", "PostgreSQL", "PayHere", "Capacitor"],
    points: [
      "Clubs, sessions with attendance and points, badges, leaderboards and membership renewal through PayHere.",
      "Each club lends books from its own shelf with borrow requests and approval emails. Buying goes through the PaB Store catalogue at a member price.",
      "Six roles, from member and secretary up to super admin, plus authors and publishers who sell through the club. Outside clubs can apply to join the portal.",
      "Session flyers, feedback forms after each evening, and access rules enforced in the database with row-level security.",
      "iOS and Android apps are in progress with Capacitor.",
      "Shipped and used by the club. The site went offline when the client stopped renewing the server, so these screens come from a local copy with fictional demo members.",
    ],
    preview: { src: "/img/projects/pickabook.webp", type: "page", alt: "Member book shop with covers, member prices and filters" },
    mobile: [
      { src: "/img/projects/pickabook-app-feed.webp", alt: "Member home with points, a catalogue search and photos from club evenings" },
      { src: "/img/projects/pickabook-app-discover.webp", alt: "Discover feed of photos posted by the clubs" },
      { src: "/img/projects/pickabook-app-library.webp", alt: "Club lending shelf with books to borrow" },
      { src: "/img/projects/pickabook-app-sessions.webp", alt: "Upcoming club sessions with banners" },
    ],
    repo: "https://github.com/Hamdhan-Mohamed-11/member-register",
    tint: "clay",
    cv: true,
  },
  {
    slug: "quiz-night",
    name: "Book Club Quiz Night",
    tagline: "Live quiz for Pick a Book club events: up to 150 players on their phones, an admin console and a big-screen display.",
    kind: "Client work",
    period: "2026",
    role: "Solo developer",
    stack: ["Next.js 16", "TypeScript", "Supabase Realtime", "PostgreSQL", "GSAP"],
    points: [
      "Three games, each with phone, admin and LED-screen views: First Lines, Genre Crown and Book Match.",
      "Players join by QR code; questions, timers and the leaderboard update live over Supabase Realtime.",
      "Scores are worked out in PostgreSQL from the database clock, so a player's phone can't change their time, and each player can answer a question only once.",
      "Screens correct for clock drift so every display shows the same countdown.",
      "Tuned for a full room: removed a lock that made 150 answers queue one at a time, and halved the live messages sent per question.",
    ],
    preview: { src: "/img/projects/quiz-night.webp", type: "page", alt: "LED screen for the First Lines game with the live top 10 and the question timer" },
    mobile: [
      { src: "/img/projects/quiz-night-app-home.webp", alt: "Player home with the open game and the locked ones" },
      { src: "/img/projects/quiz-night-app-join.webp", alt: "Join screen where a player enters their name" },
      { src: "/img/projects/quiz-night-app-question.webp", alt: "Question with four choices and a countdown ring" },
      { src: "/img/projects/quiz-night-app-answered.webp", alt: "Correct answer marked, with the points earned" },
    ],
    repo: "https://github.com/Hamdhan-Mohamed-11/web-game",
    tint: "plum",
    cv: true,
  },
  {
    slug: "freair",
    name: "Freair",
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
    preview: { src: "/img/projects/freair.webp", type: "page", alt: "Freair home page with air-conditioner types and new arrivals" },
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
    live: "https://rivon.lk",
    preview: { src: "/img/projects/rivon.webp", type: "page", alt: "Rivon Lanka home page with the hero video, vehicle line-up and test-drive form" },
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
    slug: "waypoint",
    name: "Waypoint",
    tagline: "Delivery operations app built at a hackathon, with portals for dispatch, loading, drivers and stores.",
    kind: "Hackathon",
    period: "2026",
    role: "Driver portal and offline sync, hackathon team of four (CodeRunners)",
    stack: ["Next.js 16", "TypeScript", "PostgreSQL", "Prisma", "Dexie", "Playwright"],
    points: [
      "Built the driver portal: trips, stops, arrival, delivery outcome with photo proof, issues and the return trip with fuel used.",
      "Works offline: actions and photos queue on the phone in IndexedDB and sync when the signal comes back, with each action sent exactly once and conflicts shown for the driver to resolve.",
      "A service worker keeps the driver app opening with no connection.",
      "Unit, database and Playwright phone tests, including offline reloads, lost responses and switching accounts.",
    ],
    repo: "https://github.com/hiffang/coderunners_waypoint",
    cv: true,
    preview: { src: "/img/projects/waypoint.webp", type: "page", alt: "Driver trip page with departure check and stops in delivery order" },
    mobile: [
      { src: "/img/projects/waypoint-app-home.webp", alt: "Driver routes with a button to save them for offline use" },
      { src: "/img/projects/waypoint-app-trip.webp", alt: "Trip details: departure check, load and stops in order" },
      { src: "/img/projects/waypoint-app-stop.webp", alt: "Stop screen with the receiving window and goods to deliver" },
      { src: "/img/projects/waypoint-app-sync.webp", alt: "Sync screen showing what is waiting on the phone" },
    ],
    tint: "sky",
  },
  {
    slug: "eduxoria",
    name: "Eduxoria",
    tagline: "Exam-practice platform for students, rebuilt from PHP to React and NestJS with the same look and behaviour.",
    kind: "Client work",
    period: "2026",
    status: "In progress",
    role: "Front-end developer, team of four",
    stack: ["React", "TypeScript", "Vite", "NestJS", "PostgreSQL", "Prisma", "BullMQ"],
    points: [
      "Built the student pages for the AI practice modes: Train Me, Today's Challenge, Term Prep and War Zone.",
      "Ported the original pages to React with their legacy CSS so students see no change after the switch.",
      "Wired the pages to the API: they start an AI job, show progress while it runs and load the result when it is ready. All four share one question card, themed for each mode.",
      "Worked on the job pipeline behind them: AI requests queued through the database and a background worker, with retries and checks on every generated question.",
    ],
    preview: { src: "/img/projects/eduxoria.webp", type: "page", alt: "Today's Challenge in progress: a multiple-choice science question with the timer and answer count" },
    mobile: [
      { src: "/img/projects/eduxoria-app-challenges.webp", alt: "Today's Challenges with the day streak and a subject in progress" },
      { src: "/img/projects/eduxoria-app-challenge.webp", alt: "Challenge question card on a phone" },
      { src: "/img/projects/eduxoria-app-train-me.webp", alt: "Train Me form to start an adaptive session" },
      { src: "/img/projects/eduxoria-app-war-zone.webp", alt: "War Zone set-up in four steps" },
    ],
    tint: "ink",
    cv: true,
  },
  {
    slug: "project-100",
    name: "Project 100",
    tagline: "Offline training journal for a 100-day calisthenics programme, installable on a phone.",
    kind: "Personal",
    period: "2026",
    role: "Solo developer",
    stack: ["React 19", "TypeScript", "Dexie", "Zod", "Vite PWA", "Vitest", "Playwright"],
    points: [
      "A 100-day programme with a daily plan and a workout logger for sets, rest timers, pain and notes.",
      "Works offline as an installable app: data stays in IndexedDB on the phone, with no account or server.",
      "Redesigned in version 2: a black and yellow dark theme and a white and blue light theme, a Today screen built around the workout with a progress ring and reminders, and animations that respect reduced motion.",
      "Skill tracks for the handstand, L-sit, planche, front lever and more, where a level only moves up when you confirm a clean attempt.",
      "Backups export to a file and are checked against a schema before import; a content security policy blocks requests to other sites.",
      "Unit and integration tests, plus Playwright tests at phone size with accessibility checks.",
    ],
    preview: { src: "/img/projects/project100.webp", type: "page", alt: "Today page on day 7: the workout card, the plan, progress and the 100-day grid" },
    mobile: [
      { src: "/img/projects/project100-app-today.webp", alt: "Today screen: day 7 of 100 with the workout card" },
      { src: "/img/projects/project100-app-workout.webp", alt: "Workout logger with a timer and sets to tick off" },
      { src: "/img/projects/project100-app-skills.webp", alt: "Skill tracks with the current level of each" },
      { src: "/img/projects/project100-app-calendar.webp", alt: "Calendar of the 100 days, grouped by phase" },
    ],
    tint: "moss",
    cv: true,
  },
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
    kind: "Personal",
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
  { group: "Back end", items: ["Node.js", "Express", "NestJS", "PHP", "Python", "Flask", "Java", "REST APIs"] },
  { group: "Data", items: ["PostgreSQL", "MySQL", "Prisma", "SQLAlchemy", "Supabase", "SQLite", "Redis"] },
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
  { title: "Pearson BTEC Level 5 HND in Computing (Software Engineering)", place: "ESOFT Metro Campus", period: "2024", grade: "Distinction", note: "Graded Distinction. Certificate awarded May 2025." },
  { title: "Diploma in Information Technology", place: "ESOFT Metro Campus", period: "2022", note: "" },
  { title: "G.C.E. Advanced Level", place: "Kingswood College, Kandy", period: "2024", note: "" },
];
