// Add or edit projects here; the /projects/ page renders them automatically.
// Set `featured: true` to pin a project to the top.
export interface Project {
  title: string;
  summary: string;
  tags: string[];
  links: { label: string; href: string }[];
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
    year: '2026',
    featured: true,
  },
  // Template: copy, fill in, and replace the placeholder above/below.
  // {
  //   title: 'Project name',
  //   summary: 'One or two sentences on what it does and why it matters.',
  //   tags: ['Python', 'AI'],
  //   links: [{ label: 'Source', href: 'https://github.com/...' }, { label: 'Live', href: 'https://...' }],
  //   year: '2025',
  // },
];
