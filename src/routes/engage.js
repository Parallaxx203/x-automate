import { Router } from 'express';
const router = Router();

let rules = [
  { id: 1, type: 'like', keyword: '#OpenClaw', enabled: true },
  { id: 2, type: 'retweet', keyword: '@audifyx', enabled: true },
];

router.get('/rules', (req, res) => {
  res.json({ rules });
});

router.post('/rules', (req, res) => {
  const { rules: newRules } = req.body;
  if (Array.isArray(newRules)) {
    rules = newRules;
    res.json({ success: true });
  } else {
    res.status(400).json({ error: 'Invalid rules' });
  }
});

export default router;
