import express from 'express';
import cors from 'cors';
import cron from 'node-cron';
import dotenv from 'dotenv';
import scheduleRoutes from './routes/schedule.js';
import tweetRoutes from './routes/tweets.js';
import engageRoutes from './routes/engage.js';
import analyticsRoutes from './routes/analytics.js';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

// API routes
app.use('/api/schedule', scheduleRoutes);
app.use('/api/tweets', tweetRoutes);
app.use('/api/engage', engageRoutes);
app.use('/api/analytics', analyticsRoutes);

// Serve static files in production (Vite output in dist)
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(join(__dirname, '../dist')));
  app.get('*', (req, res) => {
    res.sendFile(join(__dirname, '../dist/index.html'));
  });
} else {
  // In dev, proxy /api to this same server, and let Vite serve frontend
}

app.get('/health', (req, res) => res.json({ ok: true }));

// Cron: every minute, process scheduled tweets
cron.schedule('* * * * *', async () => {
  // In a real app, query DB for tweets scheduled <= now and post them via OpenClaw
  console.log('Scheduled tick');
});

app.listen(PORT, () => {
  console.log(`X Automate listening on ${PORT}`);
});
