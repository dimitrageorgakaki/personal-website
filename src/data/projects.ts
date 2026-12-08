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
    tags: ['Claude Code', 'AI agents', 'Shell', 'Markdown'],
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
