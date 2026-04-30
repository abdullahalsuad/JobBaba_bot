import { Telegraf } from "telegraf";
import * as dotenv from "dotenv";
import { fetchAllJobs } from "./fetcher.js";
import { getJobCategories, Category, Job, matchesCategory } from "./filters.js";
import { formatJobCard } from "./formatter.js";

dotenv.config();

const token = process.env.TELEGRAM_TOKEN || "";
export const bot = new Telegraf(token);

const DELAY = 1500;

async function sendJobs(ctx: any, jobs: Job[], category: Category) {
  if (jobs.length === 0) {
    await ctx.reply(`😴 No ${category} jobs found today. Check back tomorrow!`);
    return;
  }

  for (const job of jobs) {
    await ctx.reply(formatJobCard(job, category));
    await new Promise((resolve) => setTimeout(resolve, DELAY));
  }
}

export async function getJobsByCategory(category?: Category) {
  const allJobs = await fetchAllJobs();
  const filtered: { job: Job; cat: Category }[] = [];

  for (const job of allJobs) {
    const cats = getJobCategories(job);
    if (cats.length > 0) {
      // If we ask for a specific category, check if it matches
      if (category) {
        if (matchesCategory(job, category)) {
          filtered.push({ job, cat: category });
        }
      } else {
        // If no category specified (e.g. /today), add with its primary category
        filtered.push({ job, cat: cats[0]! });
      }
    }
  }

  return filtered;
}

bot.command("backend", async (ctx) => {
  const jobs = await getJobsByCategory("Backend");
  await sendJobs(
    ctx,
    jobs.map((i) => i.job),
    "Backend",
  );
});

bot.command("frontend", async (ctx) => {
  const jobs = await getJobsByCategory("Frontend");
  await sendJobs(
    ctx,
    jobs.map((i) => i.job),
    "Frontend",
  );
});

bot.command("fullstack", async (ctx) => {
  const jobs = await getJobsByCategory("Fullstack");
  await sendJobs(
    ctx,
    jobs.map((i) => i.job),
    "Fullstack",
  );
});

bot.command("today", async (ctx) => {
  const jobs = await getJobsByCategory();
  if (jobs.length === 0) {
    await ctx.reply("😴 No jobs found today. Check back tomorrow!");
    return;
  }

  for (const item of jobs) {
    await ctx.reply(formatJobCard(item.job, item.cat as Category));
    await new Promise((resolve) => setTimeout(resolve, DELAY));
  }
});

bot.command("start", (ctx) => {
  ctx.reply(
    `👋 Welcome to JobBaba Bot!\n\n` +
      `I'll help you find jobs matching your stack.\n\n` +
      `🤖 Commands:\n` +
      `/backend - Today's Backend jobs\n` +
      `/frontend - Today's Frontend jobs\n` +
      `/fullstack - Today's Fullstack jobs\n` +
      `/today - All jobs posted today\n` +
      `/help - List all commands`,
  );
});

bot.command("help", (ctx) => {
  ctx.reply(
    `🤖 JobBaba Bot Commands:\n\n` +
      `/backend - Today's Backend jobs\n` +
      `/frontend - Today's Frontend jobs\n` +
      `/fullstack - Today's Fullstack jobs\n` +
      `/today - All jobs posted today\n` +
      `/help - List all commands`,
  );
});

bot.launch();

process.once("SIGINT", () => bot.stop("SIGINT"));
process.once("SIGTERM", () => bot.stop("SIGTERM"));
