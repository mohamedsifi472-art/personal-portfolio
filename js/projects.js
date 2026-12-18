// The 24 projects. Facts come from each project's README.
// platforms: "web" and/or "mobile". tech: canonical names used for the stack counts.
window.NICHES = [
  { id: "food", label: "Food and travel" },
  { id: "health", label: "Health and care" },
  { id: "edu", label: "Education and jobs" },
  { id: "commerce", label: "Commerce" },
  { id: "move", label: "Property and mobility" },
  { id: "biz", label: "Business and money" }
];

window.PROJECTS = [
  {
    id: "atlas-store", name: "Atlas Store", niche: "commerce", platforms: ["web"],
    line: "An online store with a customer storefront and an admin back office.",
    about: "Customers browse and search the catalogue, manage a cart, apply discount codes, check out with a mock card payment and track their orders. Staff get revenue analytics, order fulfilment, stock and discount management.",
    features: [
      "Catalogue with search, category and price filters, five sort orders and shareable URLs",
      "Cart that survives visits, syncs between tabs and is re-priced on the server",
      "Discount codes by percentage or fixed amount, with minimum order and expiry",
      "Checkout with address book, delivery options and a mock gateway with Luhn checks",
      "Admin dashboard for revenue, orders, products, stock, customers and codes"
    ],
    stack: [["Framework", "Next.js 15 App Router, React 19"], ["Language", "TypeScript"], ["Data", "Prisma ORM, SQLite locally, PostgreSQL ready"], ["Styling", "Tailwind CSS"], ["Tests", "Vitest"]],
    tech: ["Next.js", "React", "TypeScript", "Prisma", "Tailwind CSS", "Vitest"]
  },
  {
    id: "gestia", name: "Gestia", niche: "biz", platforms: ["web"],
    line: "An internal management system for a small or mid-sized company.",
    about: "People, leave, projects, clients, invoices and stock in one place, with access controlled by role. The demo company is a fictional 38-person IT firm in Algiers, with a French interface, amounts in DZD and 19% VAT.",
    features: [
      "Dashboard that says in plain words what needs attention today",
      "Employee directory and profiles, with salaries hidden from regular employees",
      "Leave requests counted on the Algerian Sunday to Thursday week, with manager approval",
      "Projects linked to clients, with a drag and drop kanban board",
      "Invoices, clients and stock with low-stock alerts"
    ],
    stack: [["Front end", "React 19, TypeScript, Vite, TanStack Query, Recharts"], ["Styling", "Tailwind CSS 4"], ["Back end", "Node.js, Express, TypeScript"], ["Data", "PostgreSQL 16, Prisma"], ["Security", "helmet, CORS, express-rate-limit"]],
    tech: ["React", "TypeScript", "Vite", "Node.js", "Express", "PostgreSQL", "Prisma", "Tailwind CSS"]
  },
  {
    id: "madrassati", name: "Madrassati", niche: "edu", platforms: ["web"],
    line: "A platform for a private school in Algeria, from primary to high school.",
    about: "A public website for families with online pre-registration, plus connected spaces for the school office, teachers and parents. The school and all its data are fictional.",
    features: [
      "Online pre-registration with a file number for each request",
      "Office dashboard with enrolment, fee collection rate and today's absences",
      "Students, classes and Sunday to Thursday timetables, with fees in DZD",
      "Teachers enter grades and take the roll call",
      "Parents see report cards, absences and payments"
    ],
    stack: [["Application", "Next.js 16 App Router, React 19, TypeScript"], ["Data", "PostgreSQL 16, Prisma 6"], ["Styling", "Tailwind CSS 4"], ["Quality", "ESLint, TypeScript strict, Vitest"], ["Run", "Docker Compose"]],
    tech: ["Next.js", "React", "TypeScript", "PostgreSQL", "Prisma", "Tailwind CSS", "Vitest", "Docker"]
  },
  {
    id: "tawla", name: "Tawla", niche: "food", platforms: ["web"],
    line: "QR code ordering for restaurants, with a live kitchen screen.",
    about: "Diners scan the code on their table, order and pay from their phone. Orders land instantly on the kitchen screen, waiters see what is ready and who is calling, and the manager runs menu, tables and staff. The demo restaurant is a traditional place in Algiers.",
    features: [
      "Menu per table with categories, search, dietary tags and option groups",
      "Live order tracker from placed to served, over WebSockets",
      "Kitchen board with a chime on each new order and waiting timers",
      "Floor view for waiters: ready orders, calls and unpaid tables",
      "Admin dashboard with revenue, best sellers and a live floor plan"
    ],
    stack: [["Web", "Next.js 16 App Router, React 19, TypeScript"], ["Real time", "Socket.io on the same Node server"], ["Data", "PostgreSQL 16, Prisma"], ["Styling", "Tailwind CSS 4"], ["Tests", "Vitest"]],
    tech: ["Next.js", "React", "TypeScript", "Socket.io", "PostgreSQL", "Prisma", "Tailwind CSS", "Vitest"]
  },
  {
    id: "wasla", name: "Wasla", niche: "food", platforms: ["mobile"], gloss: "Means delivered in Algerian Arabic",
    line: "Food delivery for Algiers: one app with three roles.",
    about: "Customers order from local restaurants, drivers pick up and deliver, and restaurants run their kitchen from their phone. Orders move between the three in real time, with the driver shown live on the customer's map.",
    features: [
      "Restaurants near the chosen address, with search, cuisine filters and sorting",
      "Cart priced on the server: delivery fee by distance, tip and service fee",
      "Live tracking with status steps, ETA and the moving driver on a map",
      "Job board for drivers; accepting a job is atomic, so two drivers never take one order",
      "Kitchen side for restaurants on the same app"
    ],
    stack: [["Mobile", "React Native 0.88, Expo SDK 58, Expo Router, react-native-maps"], ["API", "Node.js 22, Express 5, TypeScript, Socket.io 4, Zod"], ["Data", "MongoDB 7, Mongoose"], ["Tests", "Vitest, Supertest"]],
    tech: ["React Native", "TypeScript", "Node.js", "Express", "Socket.io", "MongoDB", "Vitest", "Docker"]
  },
  {
    id: "nuzul", name: "Nuzul", niche: "food", platforms: ["web"],
    line: "Booking and front desk for a 26-room seafront hotel in Oran.",
    about: "Guests search rooms by date and book online. Reception runs arrivals, departures, room moves, folios and payments from a desk dashboard, and the manager sets rates and seasons. The hotel is invented.",
    features: [
      "Search that only offers room types with a free room and enough capacity",
      "Month-by-month availability calendar with the nightly rate per day",
      "Guest accounts with free cancellation up to 48 hours before arrival",
      "Desk dashboard with occupancy forecast, ADR and RevPAR",
      "14-day room calendar that shows same-day turnovers clearly"
    ],
    stack: [["Framework", "Laravel 13, Blade"], ["Styling", "Tailwind CSS 4"], ["Data", "MySQL, SQLite for development and tests"]],
    tech: ["Laravel", "PHP", "MySQL", "Tailwind CSS"]
  },
  {
    id: "rihla", name: "Rihla", niche: "food", platforms: ["web"],
    line: "Tours and Umrah booking for an Algerian travel agency.",
    about: "Clients browse Umrah programmes and tours, pick a departure and book a room for their family. Agents run bookings, passports and visas, payments, cancellations and the passenger manifest for each departure.",
    features: [
      "Package pages with day-by-day programme, hotels, airline and seats left",
      "Room booking where the price updates as travellers are added, with child rates",
      "Seats held at once as a pending booking, with the deposit and how to pay",
      "Back office queues: overdue balances, missing passports, waiting deposits",
      "Departure manifest with rooming list, exported as a formula-safe CSV"
    ],
    stack: [["Framework", "Next.js 16 App Router, server actions"], ["Data", "PostgreSQL, Prisma"], ["Styling", "Tailwind CSS 4"], ["Tests", "Booking service tested against a real database"]],
    tech: ["Next.js", "React", "TypeScript", "PostgreSQL", "Prisma", "Tailwind CSS", "Vitest"]
  },
  {
    id: "dentalia", name: "Dentalia", niche: "health", platforms: ["web"],
    line: "Management for a dental clinic, from online booking to billing.",
    about: "Patients book online, the team runs the diary, dental charts, treatment plans and billing from one dashboard, and patients follow their visits and balance in their own space. Demo data is a clinic in Algiers.",
    features: [
      "Booking in four steps, with free times computed live and checked again on the server",
      "Appointment diary with one column per dentist and a clear status workflow",
      "Interactive dental chart with FDI numbering for all 32 teeth",
      "Treatment plans patients can accept, and invoices raised when a visit is completed",
      "Patient files with insurance, allergy alerts and clinical notes"
    ],
    stack: [["Framework", "Next.js 16, React 19, TypeScript"], ["Data", "PostgreSQL 16, Prisma 6"], ["UI", "Tailwind CSS 4"], ["Tests", "Vitest"], ["Run", "Docker Compose"]],
    tech: ["Next.js", "React", "TypeScript", "PostgreSQL", "Prisma", "Tailwind CSS", "Vitest", "Docker"]
  },
  {
    id: "labora", name: "Labora", niche: "health", platforms: ["web"],
    line: "A results portal for a medical lab in Oran.",
    about: "The lab registers patients and orders, enters results with automatic flags, and a biologist validates and releases signed PDF reports. Patients follow their results over time and can share a report with a doctor for a limited time.",
    features: [
      "Sample workflow from registered to validated, with barcodes",
      "Result grid with live high, low and critical flags on sex-specific ranges",
      "Validation by a biologist only, after which the report is locked",
      "One-page A4 PDF report generated on the server",
      "Trend charts for any test done at least twice"
    ],
    stack: [["API", "NestJS, TypeScript, Prisma 6, PostgreSQL 16, Zod, pdfkit, JWT"], ["Web", "React 19, Vite, TanStack Query, Tailwind CSS 4, Recharts"], ["Tooling", "Vitest, oxlint, Docker Compose, nginx"]],
    tech: ["NestJS", "Node.js", "TypeScript", "PostgreSQL", "Prisma", "React", "Vite", "Tailwind CSS", "Vitest", "Docker"]
  },
  {
    id: "saydali", name: "Saydali", niche: "health", platforms: ["web"], gloss: "Means pharmacist",
    line: "Stock and sales for a community pharmacy in Algeria.",
    about: "Every box is tracked by batch and expiry date. A fast till handles the Chifa insurance split, and the owner gets supplier orders, a dashboard and a printable daily report.",
    features: [
      "Till with search by name, active ingredient or barcode",
      "Chifa (CNAS) payment: the insured part is computed per line",
      "Stock taken first expired, first out; expired lots are never sold",
      "Alerts for low stock and lots expiring within 90 days",
      "Supplier purchase orders from draft to received"
    ],
    stack: [["API", "Python 3.13, Django 5.2, Django REST Framework, Simple JWT"], ["Data", "PostgreSQL 16"], ["Web", "React 19, TypeScript, Vite, Tailwind CSS 4, Recharts"], ["Run", "Docker Compose, Gunicorn, nginx"]],
    tech: ["Django", "Python", "PostgreSQL", "React", "TypeScript", "Vite", "Tailwind CSS", "Docker"]
  },
  {
    id: "nadi", name: "Nadi Fitness", niche: "health", platforms: ["mobile", "web"],
    line: "A gym membership platform: member app, staff dashboard and API.",
    about: "Built around how a neighbourhood gym in Algeria runs: monthly plans paid in DZD at the desk, ladies-only classes, a Saturday to Friday week, and members who show a QR code instead of a card.",
    features: [
      "Digital membership card with plan, days left and a weekly streak",
      "Eight-day class timetable with live places left, book or cancel in one tap",
      "Check-in QR that refreshes every minute as a signed 60-second token",
      "Booking rules enforced on the server and explained in plain words",
      "Staff dashboard for the front desk, coaches and the manager"
    ],
    stack: [["Mobile", "Expo, React Native, Expo Router"], ["Dashboard", "React 19, Vite, TanStack Query, Tailwind CSS 4, Recharts"], ["API", "Node 22, Express 5, TypeScript, Prisma, Zod, JWT"], ["Data", "PostgreSQL 16"], ["Ops", "Docker Compose, nginx"]],
    tech: ["React Native", "React", "Vite", "Node.js", "Express", "TypeScript", "PostgreSQL", "Prisma", "Tailwind CSS", "Vitest", "Docker"]
  },
  {
    id: "talim", name: "Talim Academy", niche: "edu", platforms: ["web"],
    line: "An online course platform with quizzes and certificates.",
    about: "Instructors publish video courses with quizzes; students enrol, learn at their own pace, track progress and earn verifiable PDF certificates. Prices are in DZD.",
    features: [
      "Catalogue with search, category chips, level and price filters",
      "Course pages with curriculum, outcomes, instructor and reviews",
      "Progress tracking and checkpoint quizzes",
      "Verifiable PDF certificates",
      "Tests for quiz grading, completion rules and certificate codes"
    ],
    stack: [["Framework", "Next.js 15 App Router, Server Actions, React 19"], ["Language", "TypeScript"], ["Data", "PostgreSQL 16, Prisma"], ["Styling", "Tailwind CSS 3"], ["Run", "Vitest, Docker Compose"]],
    tech: ["Next.js", "React", "TypeScript", "PostgreSQL", "Prisma", "Tailwind CSS", "Vitest", "Docker"]
  },
  {
    id: "hirely", name: "Hirely", niche: "edu", platforms: ["web"],
    line: "A job board and hiring tracker for the Gulf and North Africa.",
    about: "Companies post jobs, candidates apply with their CV, and recruiters move applicants through a drag and drop pipeline and book interviews.",
    features: [
      "Job search by city, contract, work mode, level, salary and visa sponsorship",
      "Apply with a new CV upload or the one saved on the profile",
      "Candidate dashboard that follows every application through its stages",
      "Kanban pipeline per job, with the order saved on the server",
      "Recruiter dashboard with funnel, time to hire and top jobs"
    ],
    stack: [["Back end", "Django 5, Django REST Framework"], ["Front end", "React 18, TypeScript, Vite, Tailwind CSS"], ["Data", "PostgreSQL"]],
    tech: ["Django", "Python", "React", "TypeScript", "Vite", "Tailwind CSS", "PostgreSQL"]
  },
  {
    id: "maktaba", name: "Maktaba", niche: "edu", platforms: ["web"], gloss: "Means library",
    line: "Library management: catalogue, circulation desk and member accounts.",
    about: "Demo data is a fictional municipal library in Algiers with titles in Arabic, French and English, 150 members and a year of lending history.",
    features: [
      "Public catalogue with search and an on-the-shelf-now filter",
      "Holds in one click; the next returned copy is set aside for three days",
      "Lending and returns by barcode, with the late fee worked out on the spot",
      "Clear reasons when borrowing is blocked",
      "Reports for the people who run the library"
    ],
    stack: [["API", "Java 21, Spring Boot 3.5, Spring Security, Flyway"], ["Data", "PostgreSQL 16 with partial unique indexes"], ["Web", "React 18, TypeScript, Vite, TanStack Query, Tailwind CSS, Recharts"], ["Run", "Docker Compose, nginx"]],
    tech: ["Spring Boot", "Java", "PostgreSQL", "React", "TypeScript", "Vite", "Tailwind CSS", "Docker"]
  },
  {
    id: "tadhkira", name: "Tadhkira", niche: "commerce", platforms: ["web"], gloss: "Means ticket",
    line: "Event ticketing with a live seat map and QR tickets.",
    about: "People browse concerts, comedy, theatre and conferences, pick seats, pay at a demo checkout and get QR tickets by email. Organisers follow sales live and check people in with their phone camera.",
    features: [
      "Seat map for seated events, with seats taken by others greyed out",
      "Overselling prevented inside one transaction with row locks",
      "QR codes signed with HMAC, so forged tickets are rejected before any lookup",
      "Ticket email with one QR per ticket",
      "Door check-in with the phone camera"
    ],
    stack: [["App", "SvelteKit 2, Svelte 5, TypeScript"], ["Data", "PostgreSQL 16 with plain SQL"], ["Styling", "Tailwind CSS 3"], ["Other", "Zod, Nodemailer, Vitest"]],
    tech: ["SvelteKit", "TypeScript", "PostgreSQL", "Tailwind CSS", "Vitest"]
  },
  {
    id: "tomobil", name: "Tomobil", niche: "commerce", platforms: ["web"],
    line: "A used car marketplace for Algeria and the UAE.",
    about: "Dealers and private sellers post cars, buyers search, compare and chat with sellers, and an admin team moderates listings and reports.",
    features: [
      "Search by make, model, year, price, mileage, fuel and more",
      "Fair price badge that compares each car with the same model",
      "Compare up to three cars side by side",
      "In-app messaging with read receipts",
      "Seller phone shown only to signed-in people, and listing reports"
    ],
    stack: [["Web", "Nuxt 4, Vue 3, Tailwind CSS 4, TypeScript"], ["API", "Node 22, Express 5, Prisma 6, Zod 4, JWT in an httpOnly cookie"], ["Data", "PostgreSQL 16"], ["Run", "Vitest, ESLint, Docker Compose"]],
    tech: ["Nuxt", "Vue", "TypeScript", "Node.js", "Express", "PostgreSQL", "Prisma", "Tailwind CSS", "Vitest", "Docker"]
  },
  {
    id: "sakan", name: "Sakan", niche: "move", platforms: ["web"],
    line: "Property listings for Algeria and the UAE, with map search.",
    about: "Buyers and tenants search homes on a live map, save searches and talk to agents. Agents publish listings, and admins moderate listings and verify agencies.",
    features: [
      "List and map side by side with price pins",
      "Saved searches with alerts and a count of new matches",
      "Listing pages with gallery, mortgage calculator and similar homes",
      "Agent dashboard with a shared inquiry inbox",
      "Prices in each market's currency, DA or AED"
    ],
    stack: [["Framework", "Next.js 16, React 19"], ["Maps", "Leaflet, OpenStreetMap"], ["Data", "PostgreSQL 16, Prisma"], ["Styling", "Tailwind CSS 4"], ["Run", "Vitest, Docker Compose"]],
    tech: ["Next.js", "React", "TypeScript", "PostgreSQL", "Prisma", "Tailwind CSS", "Vitest", "Docker"]
  },
  {
    id: "sayara", name: "Sayara", niche: "move", platforms: ["web"],
    line: "Car rental booking with branch desks in Algeria and Dubai.",
    about: "Customers book online; branch staff run pick-ups, returns, contracts and damage reports from a desk app; admins manage models, fleet and people.",
    features: [
      "Search by branch and dates with live availability per model",
      "Prices in DA or AED, long-rental discounts and one-way fees",
      "Hand-over with odometer, fuel gauge and marks on a car diagram",
      "Check-in with automatic extra-km, refuel and late-return fees",
      "Printable rental agreement in the customer's account"
    ],
    stack: [["API", "Node 22, Express 5, Mongoose, Zod, JWT"], ["Web", "React 19, React Router 7, TanStack Query, Tailwind CSS 4, Vite"], ["Data", "MongoDB 7"], ["Ops", "TypeScript, Vitest, Docker Compose"]],
    tech: ["React", "Vite", "Node.js", "Express", "MongoDB", "TypeScript", "Tailwind CSS", "Vitest", "Docker"]
  },
  {
    id: "tarik", name: "Tarik", niche: "move", platforms: ["mobile", "web"], gloss: "Means the road",
    line: "Ride-hailing for Algiers, Oran and Dubai.",
    about: "A mobile app for riders and drivers, a real-time API and a web admin panel. Riders see an upfront price and follow the car live; drivers get requests with a 20-second countdown.",
    features: [
      "Upfront prices for three ride types, with pickup ETA",
      "Live trip with the car moving on the map over WebSockets",
      "Sequential dispatch to the nearest free driver within 8 km",
      "Admin live map of every car, plus pricing and promo codes",
      "Tests that run a full trip over HTTP and sockets"
    ],
    stack: [["Mobile", "React Native 0.88, Expo SDK 58, react-native-maps"], ["API", "Node 22, Express 5, Socket.io 4, Prisma 6, Zod, JWT"], ["Data", "PostgreSQL 16"], ["Admin", "React 19, Vite, Tailwind CSS 4, React Leaflet"]],
    tech: ["React Native", "React", "Vite", "Node.js", "Express", "Socket.io", "PostgreSQL", "Prisma", "TypeScript", "Tailwind CSS", "Vitest", "Docker"]
  },
  {
    id: "lamsa", name: "Lamsa", niche: "health", platforms: ["mobile"], gloss: "Means a touch",
    line: "A booking app for a beauty salon in Algiers.",
    about: "Clients book services from their phone, stylists run their day from the same app, and the owner sees revenue, team performance and clients.",
    features: [
      "Book in one screen: stylist, day and a free slot in 15-minute steps",
      "Availability that respects hours, days off and existing bookings",
      "Postgres advisory locks against double booking",
      "Cancellation rule enforced on the server, rebook in one tap",
      "Reminders two hours before and the day before"
    ],
    stack: [["Mobile", "React Native, Expo SDK 58, Expo Router, TanStack Query"], ["API", "Node.js 22, Express 5, TypeScript, Prisma"], ["Data", "PostgreSQL 16"], ["Tests", "Vitest, Supertest, Docker Compose"]],
    tech: ["React Native", "Node.js", "Express", "TypeScript", "PostgreSQL", "Prisma", "Vitest", "Docker"]
  },
  {
    id: "fatoura", name: "Fatoura", niche: "biz", platforms: ["web"],
    line: "Invoicing for freelancers and small studios.",
    about: "Each business gets its own workspace with clients, services, quotes, invoices with PDF export, payments, recurring invoices and a revenue dashboard. Built for Algeria first, with presets for other countries.",
    features: [
      "Multi-tenant workspaces, with tests that one cannot touch another's data",
      "Roles from owner to accountant, with a permission matrix",
      "Quotes that convert to invoices in one click",
      "Invoice numbers reserved inside a transaction, with A4 PDF download",
      "Partial payments by transfer, cash, card, cheque, CCP or BaridiMob"
    ],
    stack: [["Framework", "Next.js 16, React 19, TypeScript"], ["Data", "PostgreSQL 16, Prisma 6"], ["Other", "Tailwind CSS 4, Zod, jose sessions, bcrypt, pdfkit, Vitest"]],
    tech: ["Next.js", "React", "TypeScript", "PostgreSQL", "Prisma", "Tailwind CSS", "Vitest"]
  },
  {
    id: "sanad", name: "Sanad Desk", niche: "biz", platforms: ["web"],
    line: "A customer support helpdesk with a help centre and agent workspace.",
    about: "Customers search answers and open tickets; agents work queues with SLA timers, internal notes, canned replies, a knowledge base and reports. Demo data is a fictional internet provider.",
    features: [
      "Contact form that suggests matching articles while the customer types",
      "SLA timers that pause while a ticket is on hold",
      "Routing by keywords to the right queue and least busy agent",
      "Canned replies with placeholders, shared or personal",
      "Reports on SLA compliance, response times and satisfaction"
    ],
    stack: [["API", "NestJS, Prisma 6, PostgreSQL 16, JWT, Zod, Vitest"], ["Web", "React 19, Vite, React Router 7, TanStack Query, Tailwind CSS 4, Recharts"], ["Ops", "Docker Compose, nginx"]],
    tech: ["NestJS", "Node.js", "TypeScript", "PostgreSQL", "Prisma", "React", "Vite", "Tailwind CSS", "Vitest", "Docker"]
  },
  {
    id: "majlis", name: "Majlis", niche: "biz", platforms: ["web"],
    line: "Real-time team chat for small companies.",
    about: "Workspaces with channels, private rooms, direct and group messages, threads, reactions, mentions, file sharing, search, presence and typing indicators, all live over WebSockets.",
    features: [
      "Threads in a side panel so long discussions don't flood the channel",
      "Mentions with autocomplete, reactions, edits and pinned messages",
      "Socket.IO with a Redis adapter, so several API instances can run side by side",
      "Message rate limit per user, and text rendered as text, never raw HTML",
      "File and image uploads with inline previews"
    ],
    stack: [["API", "Node.js 22, Express 5, TypeScript, Zod"], ["Real time", "Socket.IO 4, Redis adapter"], ["Data", "PostgreSQL 16, Prisma, Redis 7"], ["Web", "React 19, Vite, Tailwind CSS 4, TanStack Query"], ["Run", "Vitest, Docker Compose"]],
    tech: ["Node.js", "Express", "TypeScript", "Socket.io", "Redis", "PostgreSQL", "Prisma", "React", "Vite", "Tailwind CSS", "Vitest", "Docker"]
  },
  {
    id: "mizan", name: "Mizan", niche: "biz", platforms: ["mobile"], gloss: "Means balance",
    line: "A shared money tracker for families in Algeria and the Gulf.",
    about: "A household shares accounts, budgets and bills, and each person gets the rights the owner gives them. It handles several currencies, so a CCP account in dinars can sit next to a salary paid in dirhams.",
    features: [
      "Accounts for cash, bank, card, savings and wallets",
      "Transfers across currencies that record both sides",
      "Monthly budgets with optional rollover",
      "Upcoming bills on the home screen",
      "CSV export that opens cleanly in Excel and is formula-safe"
    ],
    stack: [["Mobile", "Flutter, Dart, Material 3, Provider, fl_chart"], ["API", "Node.js 22, Express 5, TypeScript, Prisma 6, Zod, JWT"], ["Data", "PostgreSQL 16"]],
    tech: ["Flutter", "Dart", "Node.js", "Express", "TypeScript", "PostgreSQL", "Prisma"]
  }
];
