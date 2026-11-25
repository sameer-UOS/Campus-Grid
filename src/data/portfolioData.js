export const portfolioData = [
  {
    id: "clarity-portal",
    title: "Client Portal & Invoicing System",
    category: "Web Development",
    tagline: "A clean online portal where clients can view project progress, approve milestones, and pay invoices.",
    industry: "Professional Services",
    projectType: "Demonstration Project",
    overview: "A custom web application built to replace messy email threads and PDF attachments. Clients can log in to view active deliverables, review time logs, download invoices, and settle payments online.",
    problem: "The client was spending 10+ hours each week answering client status emails, chasing unpaid invoices, and manually emailing project update spreadsheets.",
    solution: "We designed and developed a centralized, responsive web dashboard where both clients and project managers can track project milestones, exchange feedback, and process payments automatically.",
    deliverablesList: [
      "Secure client authentication and user permission roles",
      "Interactive milestone tracking with file attachments",
      "One-click invoice downloads and automated payment reminders",
      "Stripe payment integration with credit card and bank transfer support"
    ],
    technologies: ["React", "TypeScript", "Node.js", "PostgreSQL", "Stripe API", "Tailwind CSS"],
    featured: true,
    visualTheme: "portal",
    accentColor: "#4776A8"
  },
  {
    id: "care-connect",
    title: "Clinic Patient Appointment App",
    category: "Mobile App Development",
    tagline: "An easy-to-use mobile application for booking doctor visits, viewing test reminders, and managing family health records.",
    industry: "Healthcare & Wellness",
    projectType: "Demonstration Project",
    overview: "A patient-friendly mobile app designed for multi-location medical clinics. Patients can browse specialist schedules, book appointments in under 60 seconds, and receive visit reminders.",
    problem: "Clinic phone lines were constantly overwhelmed during morning peak hours, leading to dropped calls, patient frustration, and double-booked calendar slots.",
    solution: "We built an intuitive iOS and Android mobile app connected directly to the clinic's calendar management system, allowing patients to select times, fill intake forms, and receive automated SMS reminders.",
    deliverablesList: [
      "iOS and Android cross-platform application",
      "Real-time calendar slot availability and appointment confirmation",
      "Automated push notifications for upcoming appointments",
      "Digital intake questionnaire to eliminate paper forms in the waiting room"
    ],
    technologies: ["Flutter", "Dart", "Firebase", "Node.js", "SMS Gateway Integration"],
    featured: true,
    visualTheme: "mobile",
    accentColor: "#14243A"
  },
  {
    id: "route-master",
    title: "Local Delivery Dispatch Dashboard",
    category: "Software Development",
    tagline: "A practical dispatch and tracking board for managing daily delivery drivers and package routes.",
    industry: "Logistics & Transport",
    projectType: "Demonstration Project",
    overview: "A real-time operational dashboard for a local courier team. Dispatchers can assign orders, visualize driver routes on an interactive map, and send automatic delivery ETA links to customers.",
    problem: "Dispatchers were relying on paper run-sheets and phone calls to coordinate 35 drivers, leading to lost packages, delayed deliveries, and no visibility for end customers.",
    solution: "We developed a centralized browser-based dispatch board paired with a simple driver mobile interface, giving dispatchers live route updates and customers instant delivery tracking.",
    deliverablesList: [
      "Dispatcher order assignment board with drag-and-drop scheduling",
      "Driver mobile-friendly web view with turn-by-turn order stops",
      "Customer order tracking page with live status updates",
      "Daily fuel and delivery completion summary reports"
    ],
    technologies: ["React", "Python", "FastAPI", "PostgreSQL", "Mapbox GL", "WebSockets"],
    featured: true,
    visualTheme: "logistics",
    accentColor: "#4776A8"
  },
  {
    id: "knowledge-assistant",
    title: "Company Knowledge Search Assistant",
    category: "AI Solutions",
    tagline: "An internal AI assistant that answers staff questions by searching company manuals, policies, and product guides.",
    industry: "Enterprise Operations",
    projectType: "Demonstration Project",
    overview: "A safe, internal search tool that helps customer service and sales representatives quickly find accurate answers across hundreds of product manuals, PDF policies, and training docs.",
    problem: "New team members took weeks to ramp up and spent up to 30 minutes searching scattered shared folders just to answer customer product questions.",
    solution: "We built an internal search assistant that indexes verified company documents, provides direct answers with exact page citations, and never shares confidential company data with external public models.",
    deliverablesList: [
      "Document ingestion tool supporting PDFs, Word documents, and spreadsheets",
      "Chat interface with source document citations and highlighted excerpts",
      "Strict data privacy controls keeping all information private to the company",
      "Admin review dashboard to verify answer accuracy and track common employee questions"
    ],
    technologies: ["Python", "OpenAI API", "Vector Database", "React", "FastAPI", "Tailwind CSS"],
    featured: false,
    visualTheme: "ai",
    accentColor: "#14243A"
  },
  {
    id: "artisan-market",
    title: "Boutique Online Retail Store",
    category: "E-commerce Solutions",
    tagline: "A responsive online storefront designed for smooth browsing, fast checkout, and easy inventory management.",
    industry: "Retail & Consumer Goods",
    projectType: "Demonstration Project",
    overview: "A customized e-commerce website built for a specialty home goods brand. Customers enjoy fast product filtering, clear high-resolution galleries, and a frictionless 2-step checkout.",
    problem: "The client's existing template store was slow on mobile devices, difficult to update with seasonal collections, and had a high 68% cart abandonment rate.",
    solution: "We redesigned the storefront from the ground up with clean category navigation, instant search, a simplified checkout flow, and automated inventory sync with their warehouse.",
    deliverablesList: [
      "Modern responsive storefront optimized for smartphone shoppers",
      "Filtered catalog navigation by material, color, and price",
      "Integrated payment processing with Apple Pay and Google Pay",
      "Automated order confirmation emails and shipping label generation"
    ],
    technologies: ["Shopify Plus", "Next.js", "Tailwind CSS", "Stripe API", "Klaviyo"],
    featured: false,
    visualTheme: "commerce",
    accentColor: "#4776A8"
  },
  {
    id: "workspace-ui",
    title: "Project Management Design System",
    category: "UI/UX Design",
    tagline: "A comprehensive UI component library and visual redesign for an internal team collaboration app.",
    industry: "Software & Technology",
    projectType: "Demonstration Project",
    overview: "A complete redesign of an internal project management application, turning cluttered spreadsheets into clear visual task boards, time tracking widgets, and readable reports.",
    problem: "The previous interface had grown cluttered over several years, making it overwhelming for new staff to learn and causing frequent input errors.",
    solution: "We conducted user interviews with team members, streamlined common daily workflows, and built a clean, consistent design system with reusable buttons, forms, and tables.",
    deliverablesList: [
      "Complete visual audit and user journey simplification",
      "Interactive Figma component system with 120+ reusable UI elements",
      "Accessible high-contrast color scheme and clear typography hierarchy",
      "Interactive clickable prototype tested with actual team members before coding"
    ],
    technologies: ["Figma", "Design Systems", "Prototyping", "WCAG 2.1 Guidelines", "User Testing"],
    featured: false,
    visualTheme: "design",
    accentColor: "#14243A"
  }
];
