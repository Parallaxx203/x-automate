import { Router } from 'express';
const router = Router();

router.get('/', (req, res) => {
  res.json({
    totalTweets: 124,
    scheduledTweets: 7,
    postedToday: 3,
    engagementRate: 4.2,
    recentActivity: [
      { action: 'like', target: '@OpenClaw', time: '2 mins ago' },
      { action: 'retweet', target: 'RT @audifyx', time: '15 mins ago' },
      { action: 'tweet', target: 'Automation rocks!', time: '1 hour ago' },
    ],
  });
});

export default router;
