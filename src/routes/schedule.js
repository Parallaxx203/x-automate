import { Router } from 'express';
import { scheduled } from '../store.js';
const router = Router();

// GET list
router.get('/', (req, res) => {
  res.json({ tweets: scheduled });
});

// DELETE
router.delete('/:id', (req, res) => {
  const idx = scheduled.findIndex(t => t.id === req.params.id);
  if (idx > -1) {
    scheduled.splice(idx, 1);
    res.json({ success: true });
  } else {
    res.status(404).json({ error: 'Not found' });
  }
});

export default router;
