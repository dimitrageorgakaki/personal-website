// Add or edit projects here; the /projects/ page renders them automatically.
// Set `featured: true` to pin a project to the top.
export interface Project {
  title: string;
  summary: string;
  tags: string[];
  links: { label: string; href: string }[];
  /** File name in src/assets/projects/ (e.g. 'my-app.png'). Omit for a generated placeholder. */
  image?: string;
  /** Alt text for the image; defaults to a description built from the title. */
  imageAlt?: string;
  year?: string;
  /** Corporate work that can't be public: shown in its own section with a 'Request access' button instead of links. */
  private?: boolean;
  /** Your role on the project (shown on private cards). */
  role?: string;
  /** Employer or context (shown on private cards). */
  org?: string;
  featured?: boolean;
}

export const projects: Project[] = [
  {
    title: 'This website',
    summary:
      'A fast, accessible personal site built with Astro: biography timeline, blog with tags, light and dark themes, deployed to GitHub Pages.',
    tags: ['Astro', 'TypeScript', 'GitHub Pages'],
    links: [{ label: 'Source', href: 'https://github.com/dimitrageorgakaki/personal-website' }],
    image: 'personal-website.png',
    imageAlt: 'Screenshot of the home page of this website',
    year: '2026',
    featured: true,
  },
  {
    title: 'Claude Code team agents',
    summary:
      'A role-based team of Claude Code subagents for full-stack repos: an architect, backend, frontend, devops, QA, reviewer and security agents, kept in their lanes by hooks, plus a multi-model cross-review command.',
    tags: ['Claude Code', 'Agents', 'Shell', 'Markdown'],
    links: [{ label: 'Source', href: 'https://github.com/dimitrageorgakaki/claude-code-team-agents' }, { label: 'Read the post', href: '/blog/a-team-of-claude-code-agents/' }],
    image: 'claude-code-team-agents.png',
    imageAlt: 'Diagram of the team: an orchestrator coordinating architect, writer, QA and reviewer agents',
    year: '2026',
  },
  {
    title: 'EcoByte: OpenConf 2024 hackathon',
    summary:
      'Winner of the Most Fun Project award at the OpenConf 2024 hackathon. Built with team Sustainathors: a Flask app that reduces food waste by using BigQuery stock and dietary profiles to ask Gemini for recipes from nearly expired items, or for a shopping list.',
    tags: ['Python', 'Flask', 'Gemini', 'BigQuery', 'Docker'],
    links: [{ label: 'Source', href: 'https://github.com/georgakd/openconf24_hackathon_sustainathors' }],
    image: 'ecobyte.webp',
    imageAlt: 'Illustration of fresh food ingredients',
    year: '2024',
  },
  {
    title: 'PHOENIX',
    summary:
      'Research on energy-smart buildings, shown through three services: a dashboard where occupants monitor energy use, comfort and Smart Readiness Indicator (SRI) scores; demand flexibility management that coordinates building loads with utilities; and predictive maintenance that uses sensor analytics to detect faults in legacy building hardware.',
    role: 'Head of Research Group',
    tags: ['Kubernetes', 'Angular', 'Django', 'Analytics'],
    links: [
      { label: 'Dashboard video', href: 'https://www.youtube.com/watch?v=jm5tvqMHljc' },
      { label: 'Demand flexibility video', href: 'https://www.youtube.com/watch?v=KiJNjlSWqIA' },
      { label: 'Predictive maintenance video', href: 'https://www.youtube.com/watch?v=8vFD3U6_Ajo' },
    ],
    image: 'phoenix.png',
    imageAlt: 'Illustration of a building exchanging energy with the grid, with sensors on its windows',
    year: '2022',
  },
  {
    title: 'LSTM predictions of online food orders',
    summary:
      'A technical case study for a food delivery company: exploring order data in BigQuery, then training LSTM models that forecast daily orders and earnings, and predict orders and spend for individual customers. Served as a Django REST web app and packaged with Docker.',
    tags: ['Python', 'LSTM', 'TensorFlow', 'Django', 'BigQuery', 'Docker'],
    links: [{ label: 'Source', href: 'https://github.com/georgakd/LSTM-predictions-for-efood' }],
    image: 'lstm-orders.png',
    imageAlt: 'Illustration of historical order bars followed by predicted bars',
    year: '2022',
  },
  {
    title: 'Molecular Dynamics and Monte Carlo simulations of nanostructures',
    summary:
      'Part of my PhD in Physics: simulations in C of a virtual atomic force microscope nanotip interacting with semiconductor nanosamples such as silicon and germanium, using Lennard-Jones and Tersoff potentials, thermostats, simulated annealing and linked-cell optimisation.',
    role: 'PhD research',
    tags: ['C', 'Molecular Dynamics', 'Monte Carlo', 'CMake'],
    links: [
      { label: 'Source', href: 'https://github.com/georgakd/MolecularDynamics_MonteCarlo' },
      { label: 'Thesis summary', href: 'http://thesis.ekt.gr/thesisBookReader/id/36924#page/1/mode/2up' },
    ],
    image: 'md-simulations.png',
    imageAlt: 'Illustration of a nanotip above a lattice of atoms',
    year: '2013',
  },
  // Template: copy, fill in, and replace the placeholder above/below.
  // {
  //   title: 'Project name',
  //   summary: 'One or two sentences on what it does and why it matters.',
  //   tags: ['Python', 'AI'],
  //   links: [{ label: 'Source', href: 'https://github.com/...' }, { label: 'Live', href: 'https://...' }],
  //   image: 'project-name.png',
  //   year: '2025',
  // },
];

// Corporate work: shown in the "available on request" section. Do NOT put repo links here.
export const privateProjects: Project[] = [
  {
    title: 'Diamond: a maritime safety platform',
    private: true,
    org: 'Diaplous',
    role: 'Independent AI/ML Engineer in an AI-native team',
    summary:
      'A cloud platform for maritime safety, built by a small team that works with AI at its core: automated reporting, continuous vessel monitoring, routing and risk services, maps and notifications, communication with local AI, deployed on Google Cloud with infrastructure as code.',
    tags: ['AI', 'Claude', 'Go', 'Python', 'PostgreSQL', 'GCP', 'Terraform', 'Docker'],
    links: [],
    image: 'diamond.png',
    imageAlt: 'Illustration of a sea route from origin to destination passing a risk zone',
    year: '2026',
  },
  {
    title: "Forecast next year's Internet Penetration rates based on gender/age/educational profile/country",
    private: true,
    org: 'Market research company',
    role: 'ML Manager: requirements, solution design and development support',
    summary:
      'A forecasting service that projects internet adoption by country, age, gender and education level. It blends several statistical models with realistic ceilings and validation, and includes an optional LLM agent that reviews and corrects the projections.',
    tags: ['Python', 'Time-series', 'GCP', 'Terraform', 'Docker', 'LLMs', 'Cursor'],
    links: [],
    image: 'adoption-forecaster.png',
    imageAlt: 'Illustration of a forecast curve with a confidence band and a ceiling',
    year: '2025',
  },
  {
    title: 'NLP analytics on log events from a telecom core system',
    private: true,
    org: 'Telecommunications company',
    role: 'Principal Engineer: led a small team; design, development, coaching and mentoring',
    summary:
      'Winner of the Best Idea award at a global innovation programme, judged on impression, impact and novelty. An NLP engine that applies LDA topic modelling to find context and meaning in logs from complex systems such as a telecom application server: scheduled collection and cleaning, Optuna-tuned models, and Elasticsearch and Kibana dashboards, all containerised.',
    tags: ['Python', 'NLP', 'LDA', 'Optuna', 'Elasticsearch', 'Docker'],
    links: [],
    image: 'log-analytics.png',
    imageAlt: 'Illustration of raw log lines being grouped into coloured topic clusters',
    year: '2023',
  },
];
