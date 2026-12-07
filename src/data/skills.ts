// Skills shown near the top of the home page, so recruiters can skim keywords quickly.
// The groups are shown in alphabetical order (see SkillGroups.astro), so new ones can be added anywhere.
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
    label: 'Machine Learning & NLP',
    items: [
      'Python (scikit-learn, XGBoost, pandas, NumPy)',
      'Topic Modeling (LDA)',
      'Time-Series Forecasting & Predictive Modeling',
      'Clustering & Segmentation',
    ],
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
