const express = require('express');
const router = express.Router();
const pool = require('../database/db');
const auth = require('../middleware/auth');

router.get('/collection/summary', auth, async (req, res) => {
  try {
    const userId = req.user.id;

    const summaryResult = await pool.query(
      `SELECT
        COUNT(*) as total_watches,
        COALESCE(SUM(purchase_price), 0) as total_purchase_value,
        COALESCE(SUM(current_value), 0) as total_current_value,
        COALESCE(AVG(current_value), 0) as avg_watch_value,
        COALESCE(MAX(current_value), 0) as most_valuable_watch
       FROM watches
       WHERE user_id = $1`,
      [userId]
    );

    const watchesResult = await pool.query(
      `SELECT id, brand, model, purchase_price, current_value
       FROM watches
       WHERE user_id = $1
       ORDER BY current_value DESC`,
      [userId]
    );

    const summary = summaryResult.rows[0];
    const gainLoss = parseFloat(summary.total_current_value) - parseFloat(summary.total_purchase_value);
    const gainLossPercent = summary.total_purchase_value > 0
      ? ((gainLoss / parseFloat(summary.total_purchase_value)) * 100).toFixed(2)
      : 0;

    res.json({
      summary: {
        total_watches: parseInt(summary.total_watches),
        total_purchase_value: parseFloat(summary.total_purchase_value),
        total_current_value: parseFloat(summary.total_current_value),
        gain_loss: parseFloat(gainLoss.toFixed(2)),
        gain_loss_percent: parseFloat(gainLossPercent),
        avg_watch_value: parseFloat(summary.avg_watch_value),
        most_valuable_watch: parseFloat(summary.most_valuable_watch)
      },
      watches: watchesResult.rows.map(w => ({
        id: w.id,
        brand: w.brand,
        model: w.model,
        purchase_price: parseFloat(w.purchase_price || 0),
        current_value: parseFloat(w.current_value || 0),
        gain_loss: parseFloat((parseFloat(w.current_value || 0) - parseFloat(w.purchase_price || 0)).toFixed(2))
      }))
    });
  } catch (error) {
    console.error('Error fetching collection summary:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.get('/watches/:id/valuation', auth, async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;

    const result = await pool.query(
      `SELECT id, brand, model, purchase_price, current_value, year_acquired
       FROM watches
       WHERE id = $1 AND user_id = $2`,
      [id, userId]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Watch not found' });
    }

    const watch = result.rows[0];
    const gainLoss = parseFloat(watch.current_value || 0) - parseFloat(watch.purchase_price || 0);
    const gainLossPercent = watch.purchase_price > 0
      ? ((gainLoss / parseFloat(watch.purchase_price)) * 100).toFixed(2)
      : 0;

    res.json({
      id: watch.id,
      brand: watch.brand,
      model: watch.model,
      purchase_price: parseFloat(watch.purchase_price || 0),
      current_value: parseFloat(watch.current_value || 0),
      gain_loss: parseFloat(gainLoss.toFixed(2)),
      gain_loss_percent: parseFloat(gainLossPercent),
      year_acquired: watch.year_acquired
    });
  } catch (error) {
    console.error('Error fetching watch valuation:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;
