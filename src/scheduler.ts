import cron from 'node-cron';
import { bot } from './bot.js';
import { Category, Job, getJobCategories } from './filters.js';
import { formatJobCard, formatHeader } from './formatter.js';
import { isJobSeen, saveSeenJobs } from './store.js';
import { fetchAllJobs } from './fetcher.js';

const CHAT_ID = process.env.CHAT_ID || '';
const DELAY = 1500;

async function sendDigest() {
  if (!CHAT_ID) {
    console.error('CHAT_ID not found in environment variables');
    return;
  }

  const allJobs = await fetchAllJobs();
  const newJobs = allJobs
    .filter(job => !isJobSeen(job.id))
    .map(job => {
      const cats = getJobCategories(job);
      return { job, cat: cats.length > 0 ? cats[0]! : null };
    })
    .filter((item): item is { job: Job; cat: Category } => item.cat !== null);

  if (newJobs.length === 0) {
    await bot.telegram.sendMessage(CHAT_ID, '😴 No new jobs found for the morning digest.');
    return;
  }

  const categories: Category[] = ['Backend', 'Frontend', 'Fullstack'];

  for (const cat of categories) {
    const catJobs = newJobs
      .filter(item => item.cat === cat)
      .slice(0, 10); // Max 10 per category

    if (catJobs.length > 0) {
      await bot.telegram.sendMessage(CHAT_ID, formatHeader(cat));
      await new Promise(resolve => setTimeout(resolve, DELAY));

      for (const item of catJobs) {
        await bot.telegram.sendMessage(CHAT_ID, formatJobCard(item.job, cat));
        await new Promise(resolve => setTimeout(resolve, DELAY));
      }
    } else {
      await bot.telegram.sendMessage(CHAT_ID, `😴 No ${cat} jobs found today. Check back tomorrow!`);
    }
  }

  // Update seen jobs
  saveSeenJobs(newJobs.map(item => item.job.id));
}

export function initScheduler() {
  // Every morning at 9:00 AM Bangladesh time (UTC+6 = 3:00 AM UTC)
  // Schedule: "0 3 * * *"
  cron.schedule('0 3 * * *', () => {
    console.log('Running morning digest...');
    sendDigest();
  }, {
    timezone: "UTC"
  });
}
