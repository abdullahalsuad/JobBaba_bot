import fs from 'fs';
import path from 'path';

const STORE_PATH = path.join(process.cwd(), 'seen_jobs.json');

export function getSeenJobs(): string[] {
  if (!fs.existsSync(STORE_PATH)) {
    return [];
  }
  try {
    const data = fs.readFileSync(STORE_PATH, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error reading seen_jobs.json:', error);
    return [];
  }
}

export function saveSeenJobs(jobIds: string[]): void {
  try {
    const seenJobs = getSeenJobs();
    const updatedJobs = Array.from(new Set([...seenJobs, ...jobIds]));
    fs.writeFileSync(STORE_PATH, JSON.stringify(updatedJobs, null, 2), 'utf-8');
  } catch (error) {
    console.error('Error saving seen_jobs.json:', error);
  }
}

export function isJobSeen(jobId: string): boolean {
  const seenJobs = getSeenJobs();
  return seenJobs.includes(jobId);
}
