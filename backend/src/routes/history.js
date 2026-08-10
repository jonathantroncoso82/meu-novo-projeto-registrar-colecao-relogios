const express = require('express');
const router = express.Router();
const pool = require('../database/db');
const auth = require('../middleware/auth');

router.get('/watches/:id/history', auth, async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;

    const watchCheck = await pool.query(
      'SELECT user_id FROM watches WHERE id = $1',
      [id]
    );

    if (watchCheck.rows.length === 0) {
      return res.status(404).json({ error: 'Watch not found' });
    }

    if (watchCheck.rows[0].user_id !== userId) {
      return res.status(403).json({ error: 'Unauthorized' });
    }

    const result = await pool.query(
      `SELECT h.id, h.action, h.field_name, h.old_value, h.new_value, h.created_at, u.username
       FROM history h
       LEFT JOIN users u ON h.user_id = u.id
       WHERE h.watch_id = $1
       ORDER BY h.created_at DESC`,
      [id]
    );

    res.json(result.rows);
  } catch (error) {
    console.error('Error fetching history:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.get('/collection/history', auth, async (req, res) => {
  try {
    const userId = req.user.id;

    const result = await pool.query(
      `SELECT h.id, h.watch_id, h.action, h.field_name, h.old_value, h.new_value, h.created_at, w.brand, w.model
       FROM history h
       JOIN watches w ON h.watch_id = w.id
       WHERE h.user_id = $1
       ORDER BY h.created_at DESC
       LIMIT 100`,
      [userId]
    );

    res.json(result.rows);
  } catch (error) {
    console.error('Error fetching collection history:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;
