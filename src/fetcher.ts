import axios from 'axios';
import Parser from 'rss-parser';
import { Job } from './filters.js';

const parser = new Parser();

export async function fetchRemoteOK(): Promise<Job[]> {
  try {
    const response = await axios.get('https://remoteok.com/api', {
      headers: { 'User-Agent': 'Mozilla/5.0' }
    });
    // RemoteOK API returns an array, first element is legal info
    const jobs = response.data.slice(1);
    return jobs.map((j: any) => ({
      id: `remoteok-${j.id}`,
      title: j.position,
      company: j.company,
      salary: j.salary,
      location: j.location,
      postedAt: j.date,
      tags: j.tags || [],
      description: j.description,
      applyLink: j.url,
      detailsLink: j.url
    }));
  } catch (error) {
    console.error('RemoteOK fetch failed');
    return [];
  }
}

export async function fetchRemotive(): Promise<Job[]> {
  try {
    const response = await axios.get('https://remotive.com/api/remote-jobs');
    return response.data.jobs.map((j: any) => ({
      id: `remotive-${j.id}`,
      title: j.title,
      company: j.company_name,
      salary: j.salary,
      location: j.candidate_required_location,
      postedAt: j.publication_date,
      tags: j.tags || [],
      description: j.description,
      applyLink: j.url,
      detailsLink: j.url
    }));
  } catch (error) {
    console.error('Remotive fetch failed');
    return [];
  }
}

export async function fetchHimalayas(): Promise<Job[]> {
  try {
    const response = await axios.get('https://himalayas.app/jobs/api');
    return response.data.jobs.map((j: any) => ({
      id: `himalayas-${j.id}`,
      title: j.title,
      company: j.companyName,
      salary: j.salary,
      location: j.location,
      postedAt: j.postedDate,
      tags: j.categories || [],
      description: j.description,
      applyLink: j.applicationLink,
      detailsLink: j.link
    }));
  } catch (error) {
    console.error('Himalayas fetch failed');
    return [];
  }
}

export async function fetchWeWorkRemotely(): Promise<Job[]> {
  try {
    const feed = await parser.parseURL('https://weworkremotely.com/remote-jobs.rss');
    return feed.items.map((j: any) => ({
      id: `wwr-${j.guid}`,
      title: j.title,
      company: j.creator || 'Unknown',
      salary: '', // RSS doesn't usually have salary
      location: 'Remote',
      postedAt: j.pubDate,
      tags: [], // RSS might not have tags directly
      description: j.contentSnippet || '',
      applyLink: j.link,
      detailsLink: j.link
    }));
  } catch (error) {
    console.error('WeWorkRemotely fetch failed');
    return [];
  }
}

export async function fetchAllJobs(): Promise<Job[]> {
  const [remoteOK, remotive, himalayas, wwr] = await Promise.all([
    fetchRemoteOK(),
    fetchRemotive(),
    fetchHimalayas(),
    fetchWeWorkRemotely()
  ]);
  return [...remoteOK, ...remotive, ...himalayas, ...wwr];
}
