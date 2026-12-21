export const projects = [
  {
    id: "ewallet",
    number: "01",
    name: "7 E-Wallet",
    category: "Fintech platform",
    year: "2026",
    type: "Fullstack",
    summary:
      "A digital wallet platform designed to make everyday money movement simple, transparent, and secure.",
    description:
      "A fullstack e-wallet application with customer and administrator experiences. Users can manage a wallet, add funds, transfer money, and review their transaction history while administrators can monitor platform activity.",
    problem:
      "People need a clear way to manage digital funds and understand what happens to every transaction.",
    solution:
      "Built a wallet workflow with authenticated access, transaction states, wallet mutations, and a dedicated admin dashboard.",
    features: [
      "Registration, login, refresh, logout, and current-user endpoints",
      "Wallet balance and paginated transaction history",
      "Top-up requests with expiration handling",
      "Wallet-to-wallet transfers with wallet mutations",
      "Admin dashboard and customer management",
      "Audit logging for important wallet operations",
    ],
    highlights: [
      {
        title: "Layered application structure",
        description:
          "Separated API, Application, Domain, and Infrastructure responsibilities to keep HTTP concerns, business rules, and persistence concerns distinct.",
      },
      {
        title: "Authentication lifecycle",
        description:
          "Implemented JWT access tokens with refresh-token rotation using an HttpOnly cookie, plus role-based authorization for administrative endpoints.",
      },
      {
        title: "Persistence boundaries",
        description:
          "Used repositories and a Unit of Work abstraction to coordinate related transaction, wallet mutation, and audit-log writes.",
      },
      {
        title: "Background processing",
        description:
          "Added a hosted service to process top-up expiration and keep pending requests from remaining active indefinitely.",
      },
      {
        title: "Operational foundations",
        description:
          "Added automated testing, Docker-based local services, Redis integration, and resilience configuration as part of the development workflow.",
      },
    ],
    learnings: [
      "Designing transaction flows that keep wallet balances and transaction records consistent",
      "Separating authentication concerns from application business logic",
      "Testing API behavior and infrastructure-dependent workflows",
      "Using background services and resilience policies in a backend application",
    ],
    stack: [
      "C#",
      ".NET",
      "ASP.NET Core",
      "Entity Framework",
      "SQL Server",
      "React",
      "Tailwind CSS",
    ],
    visual: "wallet",
  },
  {
    id: "kopi-ruang",
    number: "02",
    name: "Kopi Ruang",
    category: "Coffee shop website",
    year: "2025",
    type: "Web design",
    summary:
      "A warm digital storefront for a neighborhood coffee shop, focused on product discovery and brand storytelling.",
    description:
      "A responsive coffee shop website concept that introduces the brand, highlights signature drinks, and helps visitors explore the menu in a calm, welcoming environment.",
    problem:
      "A small coffee brand needs a consistent online presence that communicates its atmosphere and menu at a glance.",
    solution:
      "Created a simple editorial layout with strong photography, clear menu categories, and direct contact information.",
    features: [
      "Brand-focused landing page",
      "Menu and signature product sections",
      "Responsive navigation",
      "Location and contact information",
    ],
    stack: ["HTML", "CSS", "JavaScript", "Figma"],
    visual: "coffee",
    highlights: [
      {
        title: "Visual hierarchy",
        description:
          "Used a clear type scale and product-led sections to make the menu easy to scan.",
      },
      {
        title: "Responsive layout",
        description:
          "Organized content into flexible sections that can adapt from desktop to mobile.",
      },
    ],
    learnings: [
      "Building a consistent visual system",
      "Structuring content around user needs",
    ],
  },
  {
    id: "taskflow",
    number: "03",
    name: "TaskFlow",
    category: "Productivity app",
    year: "2025",
    type: "Web app",
    summary:
      "A lightweight task management experience that helps individuals organize work and stay focused.",
    description:
      "A task management application concept for organizing personal work into projects, setting priorities, and tracking progress through a clean dashboard.",
    problem:
      "Scattered to-do lists make it difficult to understand priorities and see progress across different tasks.",
    solution:
      "Grouped tasks into projects and introduced status, due date, and priority indicators in one dashboard.",
    features: [
      "Task creation and editing",
      "Project-based organization",
      "Priority and status labels",
      "Progress overview",
    ],
    stack: ["React", "JavaScript", "CSS", "REST API"],
    visual: "tasks",
    highlights: [
      {
        title: "Task organization",
        description:
          "Grouped tasks by project and made status, priority, and due-date information easy to scan.",
      },
      {
        title: "Reusable interface patterns",
        description:
          "Used repeatable task rows and dashboard sections to keep the interface consistent.",
      },
    ],
    learnings: [
      "Modeling common task states",
      "Designing reusable UI patterns",
    ],
  },
  {
    id: "weather-now",
    number: "04",
    name: "WeatherNow",
    category: "Weather dashboard",
    year: "2025",
    type: "Frontend",
    summary:
      "A focused weather dashboard that turns forecast information into an easy-to-scan daily overview.",
    description:
      "A responsive weather interface concept showing current conditions, hourly forecasts, and a short multi-day outlook.",
    problem:
      "Weather information can feel dense when the most useful daily details are spread across multiple screens.",
    solution:
      "Prioritized current conditions and grouped forecast details into clear visual sections.",
    features: [
      "Current weather summary",
      "Hourly forecast cards",
      "Five-day outlook",
      "Responsive layout",
    ],
    stack: ["HTML", "CSS", "JavaScript", "Weather API"],
    visual: "weather",
    highlights: [
      {
        title: "Information prioritization",
        description:
          "Placed current conditions first, then arranged hourly and multi-day forecasts as supporting information.",
      },
      {
        title: "Readable data presentation",
        description:
          "Used compact forecast groupings to make changing conditions easier to compare.",
      },
    ],
    learnings: [
      "Presenting data without overwhelming the user",
      "Building responsive information layouts",
    ],
  },
];

export const experience = [
  {
    role: "Fullstack Developer",
    company: "Personal & Bootcamp Projects",
    date: "2025 — Present",
    detail:
      "Building end-to-end web applications and strengthening skills in backend architecture, API development, and frontend implementation.",
  },
  {
    role: "Frontend Developer",
    company: "Learning Projects",
    date: "2024 — 2025",
    detail:
      "Practiced responsive interfaces, reusable components, and connecting web interfaces to external APIs.",
  },
];
export const education = [
  {
    title: "Fullstack Web Development",
    place: "Kodakademy Bootcamp",
    date: "2025 — Present",
    detail:
      "Project-based learning in modern frontend and backend development.",
  },
  {
    title: "Independent Learning",
    place: "Online Courses & Documentation",
    date: "Ongoing",
    detail:
      "Continuous learning through technical documentation, exercises, and personal projects.",
  },
];
export const skills = [
  "C#",
  ".NET",
  "ASP.NET Core",
  "Entity Framework Core",
  "SQL Server",
  "React",
  "JavaScript",
  "HTML & CSS",
  "Tailwind CSS",
  "Git",
];
