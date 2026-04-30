import { Job, Category } from "./filters.js";

export function formatJobCard(job: Job, category: Category): string {
  let lines: string[] = [];

  lines.push(`🚀 Job Alert — ${category}`);
  lines.push("");
  lines.push(`🏢 Company: ${job.company}`);
  lines.push("");
  if (job.salary) lines.push(`💰 Salary: ${job.salary}`);
  lines.push("");
  if (job.location) lines.push(`📍 Location: ${job.location}`);
  lines.push("");
  if (job.postedAt)
    lines.push(`⏰ Posted: ${new Date(job.postedAt).toLocaleDateString()}`);
  if (job.tags.length > 0) lines.push(`🛠️ Stack: ${job.tags.join(", ")}`);

  lines.push("");
  lines.push(`🔗 Apply: ${job.applyLink}`);
  lines.push(`📄 Job Details: ${job.detailsLink}`);

  return lines.join("\n");
}

export function formatHeader(category: Category): string {
  const date = new Date().toLocaleDateString("en-US", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
  return `🔥 JobBaba: ${category} Jobs Today — ${date}`;
}
