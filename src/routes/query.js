const express = require('express');
const router = express.Router();
const { answerQuery } = require('../services/geminiService');

router.post('/', async (req, res) => {
  try {
    const { question, context } = req.body;
    if (!question || typeof question !== 'string' || question.trim().length === 0) {
      return res.status(400).json({ error: 'question string is required' });
    }
    if (question.length > 500) {
      return res.status(400).json({ error: 'Question too long (max 500 chars)' });
    }
    const answer = await answerQuery(question.trim(), context || {});
    res.json({ success: true, answer });
  } catch (err) {
    console.error('Query error:', err.message);
    res.status(500).json({ error: 'Failed to process query' });
  }
});

module.exports = router;
