const express = require('express');
const router = express.Router();
const { getRecommendations } = require('../services/recommendationEngine');

router.post('/', async (req, res) => {
  try {
    const { preferences } = req.body;
    if (!preferences || typeof preferences !== 'object') {
      return res.status(400).json({ error: 'preferences object is required' });
    }
    const results = await getRecommendations(preferences);
    res.json({ success: true, recommendations: results });
  } catch (err) {
    console.error('Recommend error:', err.message);
    res.status(500).json({ error: 'Failed to generate recommendations' });
  }
});

module.exports = router;
