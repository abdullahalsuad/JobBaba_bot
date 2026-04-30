export type Category = 'Backend' | 'Frontend' | 'Fullstack';

const BACKEND_KEYWORDS = ["Node.js", "NestJS", "Express", "PostgreSQL", "TypeScript"];
const FRONTEND_KEYWORDS = ["React", "Next.js", "TypeScript"];
const EXCLUDED_KEYWORDS = ["Python", "Java", "PHP", "Ruby", "Go", "C#", "C++", "Rust"];

export interface Job {
  id: string;
  title: string;
  company: string;
  salary?: string;
  location?: string;
  postedAt?: string;
  tags: string[];
  description: string;
  applyLink: string;
  detailsLink: string;
}

export function getJobCategories(job: Job): Category[] {
  const textToSearch = (job.title + ' ' + job.tags.join(' ') + ' ' + job.description).toLowerCase();
  
  // Strict exclusion
  const hasExcluded = EXCLUDED_KEYWORDS.some(kw => 
    textToSearch.includes(kw.toLowerCase())
  );
  if (hasExcluded) return [];

  const matchesBackend = BACKEND_KEYWORDS.some(kw => 
    textToSearch.includes(kw.toLowerCase())
  );
  
  const matchesFrontend = FRONTEND_KEYWORDS.some(kw => 
    textToSearch.includes(kw.toLowerCase())
  );

  const categories: Category[] = [];

  if (matchesBackend && matchesFrontend) {
    categories.push('Fullstack');
  } else if (matchesBackend) {
    categories.push('Backend');
  } else if (matchesFrontend) {
    categories.push('Frontend');
  }

  return categories;
}

export function matchesCategory(job: Job, category: Category): boolean {
  const cats = getJobCategories(job);
  if (category === 'Fullstack') return cats.includes('Fullstack');
  if (category === 'Backend') return cats.includes('Backend') || cats.includes('Fullstack');
  if (category === 'Frontend') return cats.includes('Frontend') || cats.includes('Fullstack');
  return false;
}
