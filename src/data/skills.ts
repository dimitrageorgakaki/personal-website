// Skills shown near the top of the home page, so recruiters can skim keywords quickly.
// Every item is taken from the CV (job descriptions, project titles and technical stacks).
export interface SkillGroup {
  label: string;
  items: string[];
}

export const skills: SkillGroup[] = [
  {
    label: 'AI, ML & NLP',
    items: ['Python', 'Python AI/ML libraries', 'NLP', 'NLTK', 'LDA topic modelling', 'Sentiment analysis', 'OpenAI Platform', 'AI agents'],
  },
  {
    label: 'AI tools',
    items: ['ChatGPT', 'Cursor', 'Codex', 'Claude', 'Rovo', 'Lovable', 'MCP', 'Agentic software development'],
  },
  {
    label: 'Data',
    items: ['SQL', 'NoSQL', 'PostgreSQL', 'Redshift', 'ETL pipelines', 'Data warehousing', 'Big Data', 'PySpark', 'Pandas', 'Elastic Stack', 'MinIO data lake'],
  },
  {
    label: 'Engineering',
    items: ['Python', 'Go', 'C', 'C++', 'Java', 'Django', 'Spring Boot', 'Angular', 'REST services', 'Cloud-native', 'Test-driven development'],
  },
  {
    label: 'Cloud & DevOps',
    items: ['Docker', 'Kubernetes', 'Helm', 'GCP', 'AWS', 'Terraform', 'GitHub Actions', 'GitLab CI/CD', 'Jenkins', 'Poetry'],
  },
  {
    label: 'Leadership',
    items: ['Team leadership', 'Mentoring', 'Stakeholder management', 'Project scoping', 'Requirements analysis', 'Architecture design'],
  },
  {
    label: 'Science',
    items: ['Molecular dynamics', 'Monte Carlo simulation', 'Statistical analysis', 'Time series', 'Mathematica', 'MATLAB'],
  },
];
