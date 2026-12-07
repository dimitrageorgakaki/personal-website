// Skills shown near the top of the home page, so recruiters can skim keywords quickly.
// Items come from the CV (job descriptions, project titles and technical stacks); the AI tools
// and Agentic Engineering groups were chosen by the site owner.
export interface SkillGroup {
  label: string;
  items: string[];
}

export const skills: SkillGroup[] = [
  {
    label: 'AI tools',
    items: ['Claude Code', 'Cursor', 'Codex'],
  },
  {
    label: 'Agentic Engineering',
    items: ['Workflows', 'Tool & API integration', 'RAG', 'Evals & observability', 'Local AI models'],
  },
  {
    label: 'AI, ML & NLP',
    items: ['Python', 'Python AI/ML libraries', 'NLP', 'NLTK', 'LDA topic modelling', 'Sentiment analysis', 'OpenAI Platform', 'AI agents'],
  },
  {
    label: 'Data',
    items: ['SQL', 'NoSQL', 'PostgreSQL', 'Redshift', 'ETL pipelines', 'Data warehousing', 'Big Data', 'PySpark', 'Pandas', 'Elastic Stack', 'MinIO data lake'],
  },
  {
    label: 'Engineering',
    items: ['Python', 'Go', 'C', 'C++', 'Django', 'REST services', 'Cloud-native', 'Test-driven development'],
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
