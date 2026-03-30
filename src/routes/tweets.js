import { Router } from 'express';
import { scheduled } from '../store.js';
const router = Router();

// Post now via OpenClaw
router.post('/post', async (req, res) => {
  const { content } = req.body;
  if (!content || content.length > 280) {
    return res.status(400).json({ error: 'Invalid content (max 280 chars)' });
  }
  try {
    const OPENCLAW_ENDPOINT = process.env.OPENCLAW_ENDPOINT || 'https://vbjddniurobedayzldui.supabase.co/functions/v1/openclaw-master';
    const OPENCLAW_KEY = process.env.OPENCLAW_MASTER_KEY;
    const response = await fetch(OPENCLAW_ENDPOINT, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${OPENCLAW_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        action: 'create_tweet',
        params: { content, mood: 'automatic' }
      }),
    });
    const data = await response.json();
    if (!response.ok || !data.success) throw new Error(data.error || 'Failed to post tweet');
    res.json({ success: true, tweet: data.data });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Schedule
router.post('/schedule', (req, res) => {
  const { content, scheduled_at } = req.body;
  if (!content || !scheduled_at) {
    return res.status(400).json({ error: 'Missing content or scheduled_at' });
  }
  const id = 'sched_' + Date.now();
  scheduled.push({ id, content, scheduled_at, status: 'pending' });
  res.json({ success: true, id });
});

export default router;
