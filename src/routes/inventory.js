const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');

router.get('/alerts', (req, res) => {
  try {
    const threshold = parseInt(req.query.threshold) || 10;
    if (threshold < 1 || threshold > 1000) {
      return res.status(400).json({ error: 'Threshold must be between 1 and 1000' });
    }
    const inventoryPath = path.join(__dirname, '../../data/inventory.json');
    const inventory = JSON.parse(fs.readFileSync(inventoryPath, 'utf-8'));

    const alerts = inventory
      .map(item => ({
        ...item,
        status: item.quantity < 5 ? 'CRITICAL' : item.quantity < threshold ? 'WARNING' : 'OK',
        reorderQty: Math.max(0, 30 - item.quantity)
      }))
      .filter(item => item.status !== 'OK')
      .sort((a, b) => a.quantity - b.quantity);

    res.json({ success: true, alerts, total: alerts.length, threshold });
  } catch (err) {
    console.error('Inventory error:', err.message);
    res.status(500).json({ error: 'Failed to fetch inventory alerts' });
  }
});

router.get('/all', (req, res) => {
  try {
    const inventoryPath = path.join(__dirname, '../../data/inventory.json');
    const inventory = JSON.parse(fs.readFileSync(inventoryPath, 'utf-8'));
    res.json({ success: true, inventory });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch inventory' });
  }
});

module.exports = router;
