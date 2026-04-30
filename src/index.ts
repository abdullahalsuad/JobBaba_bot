import './bot.js';
import { initScheduler } from './scheduler.js';
import http from 'http';

// Simple server to keep the bot alive on Render Free Tier
const server = http.createServer((_req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('Bot is running!\n');
});

const PORT = process.env.PORT || 3000;
server.listen(Number(PORT), '0.0.0.0', () => {
  console.log(`Keep-alive server listening on port ${PORT}`);
});

console.log('Bot is starting...');

initScheduler();

console.log('Scheduler initialized.');
