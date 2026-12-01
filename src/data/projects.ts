/* Edit this file to maintain your portfolio content. */
export const projects = [
  {
    "id": "pulseops",
    "title": "PulseOps — Plant & IT Governance Dashboard",
    "category": "Professional / Internal",
    "summary": "A Django-based operational dashboard for ticket governance, plant-level reporting, KPI visibility, mappings and audit-friendly exports.",
    "details": "Designed around governed data ingestion and clearly separated Plant, Legacy and Vertical reporting scopes. Built with attention to data consistency, access boundaries and operational reporting.",
    "stack": [
      "Python",
      "Django",
      "SQL Server",
      "Power BI concepts",
      "Data Analysis"
    ],
    "repo": "",
    "live": "",
    "featured": true,
    "visible": true,
    "order": 1,
    "status": "Professional project"
  },
  {
    "id": "software-catalog",
    "title": "Software Self-Service Catalogue",
    "category": "Professional / Internal",
    "summary": "An internal portal that centralizes software installers, SOPs and licence-manager information for service-request workflows.",
    "details": "Created to make software discovery and request fulfilment easier for employees and support engineers. Internal implementation; no public demo is linked.",
    "stack": [
      "Python",
      "Django",
      "Linux",
      "IT Operations"
    ],
    "repo": "",
    "live": "",
    "featured": true,
    "visible": true,
    "order": 2,
    "status": "Professional project"
  },
  {
    "id": "sccm-utility",
    "title": "SCCM Deployment & Troubleshooting Utility",
    "category": "Automation",
    "summary": "A set of utilities supporting local and remote software installation and troubleshooting workflows.",
    "details": "Built to reduce repetitive steps and help engineers diagnose common deployment bottlenecks. Keep implementation details private where required by employer policy.",
    "stack": [
      "PowerShell",
      "SCCM",
      "Windows",
      "Automation"
    ],
    "repo": "",
    "live": "",
    "featured": true,
    "visible": true,
    "order": 3,
    "status": "Professional project"
  },
  {
    "id": "baatkarlo",
    "title": "ChatPress / BaatKarlo",
    "category": "Full-stack",
    "summary": "Django-based communication project with Telegram bot integration for streamlined communication and task handling.",
    "details": "Explored API integration, backend workflows and Linux-compatible development.",
    "stack": [
      "Python",
      "Django",
      "Telegram API"
    ],
    "repo": "https://github.com/Mr-vabs/baatkarlo",
    "live": "https://vebhvv.pythonanywhere.com/",
    "featured": false,
    "visible": true,
    "order": 4
  },
  {
    "id": "portfolio",
    "title": "Personal Portfolio",
    "category": "Frontend",
    "summary": "A React and TypeScript portfolio with a data-driven profile, project catalogue and printable resume.",
    "details": "This repository is the source of the portfolio. Profile, experience, skills and projects are maintained separately from UI components.",
    "stack": [
      "React",
      "TypeScript",
      "Vite",
      "CSS"
    ],
    "repo": "https://github.com/Mr-vabs/Mr-vabs.github.io",
    "live": "https://mr-vabs-inkfolio.vercel.app",
    "featured": true,
    "visible": true,
    "order": 5
  },
  {
    "id": "skoolverse",
    "title": "ERP System — SkoolVerse",
    "category": "Full-stack",
    "summary": "A school ERP prototype covering student, staff and course-related modules.",
    "details": "A learning project exploring a larger Django application with interconnected modules and user roles.",
    "stack": [
      "Python",
      "Django"
    ],
    "repo": "https://github.com/Mr-vabs/ERP",
    "live": "http://grouperp.pythonanywhere.com/",
    "featured": false,
    "visible": true,
    "order": 6
  },
  {
    "id": "random-anime",
    "title": "Random Anime App",
    "category": "Frontend",
    "summary": "A React app that fetches random anime with dynamic filters and a responsive interface.",
    "details": "Built to practise REST API integration and dynamic UI state.",
    "stack": [
      "React",
      "REST API",
      "CSS"
    ],
    "repo": "https://github.com/Mr-vabs/get-random-anime",
    "live": "https://mr-vabs.github.io/get-random-anime/",
    "featured": false,
    "visible": true,
    "order": 7
  },
  {
    "id": "lovefile",
    "title": "LoveFile",
    "category": "Web utility",
    "summary": "A minimal file-sharing interface for uploading, viewing and sharing files anonymously.",
    "details": "Focused on a simple utility flow and minimal interface.",
    "stack": [
      "React",
      "Netlify"
    ],
    "repo": "https://github.com/Mr-vabs/LoveFile",
    "live": "https://lobshare.netlify.app/",
    "featured": false,
    "visible": true,
    "order": 8
  },
  {
    "id": "tshippo",
    "title": "Tshippo",
    "category": "Web utility",
    "summary": "A playful frontend experiment around a minimal file-sharing interface.",
    "details": "Used to explore interface interactions and deployment workflows.",
    "stack": [
      "React",
      "Netlify"
    ],
    "repo": "https://github.com/Mr-vabs/tshippo",
    "live": "https://thippo.netlify.app/",
    "featured": false,
    "visible": true,
    "order": 9
  },
  {
    "id": "app-landing",
    "title": "App Landing React",
    "category": "Frontend",
    "summary": "Responsive app landing page built with React and utility-first styling.",
    "details": "A practice project for component structure and responsive UI.",
    "stack": [
      "React",
      "Tailwind CSS"
    ],
    "repo": "https://github.com/Mr-vabs/app-landing",
    "live": "https://mr-vabs.github.io/app-landing/",
    "featured": false,
    "visible": true,
    "order": 10
  },
  {
    "id": "fitness",
    "title": "Fitness Landing Page",
    "category": "Frontend",
    "summary": "A responsive landing page concept for a fitness brand.",
    "details": "Created to practise layout, styling and responsive design.",
    "stack": [
      "HTML",
      "CSS"
    ],
    "repo": "https://github.com/Mr-vabs/fitness-website",
    "live": "https://mr-vabs.github.io/fitness-website/",
    "featured": false,
    "visible": true,
    "order": 11
  },
  {
    "id": "recipe",
    "title": "Recipe App",
    "category": "Frontend",
    "summary": "Recipe discovery interface with filtering and category search.",
    "details": "Practised API-backed data rendering and filtering.",
    "stack": [
      "React",
      "Bootstrap",
      "API"
    ],
    "repo": "https://github.com/Mr-vabs/RecipeApp",
    "live": "https://mr-vabs.github.io/RecipeApp",
    "featured": false,
    "visible": true,
    "order": 12
  }
] as const;
