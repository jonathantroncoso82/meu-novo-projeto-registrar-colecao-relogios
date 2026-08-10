const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth');
const db = require('../database/db');

// GET /api/watches - List all watches with pagination and filters
router.get('/', authMiddleware, async (req, res, next) => {
  try {
    const { page = 1, limit = 10, brand, model, year } = req.query;
    const offset = (page - 1) * limit;
    const userId = req.user.id;

    let query = 'SELECT * FROM watches WHERE user_id = ?';
    const params = [userId];

    if (brand) {
      query += ' AND brand ILIKE ?';
      params.push(`%${brand}%`);
    }
    if (model) {
      query += ' AND model ILIKE ?';
      params.push(`%${model}%`);
    }
    if (year) {
      query += ' AND year = ?';
      params.push(parseInt(year));
    }

    query += ' ORDER BY created_at DESC LIMIT ? OFFSET ?';
    params.push(parseInt(limit), offset);

    const watches = await db.query(query, params);

    const countQuery = 'SELECT COUNT(*) as total FROM watches WHERE user_id = ?' + 
      (brand ? ' AND brand ILIKE ?' : '') +
      (model ? ' AND model ILIKE ?' : '') +
      (year ? ' AND year = ?' : '');
    const countParams = [userId];
    if (brand) countParams.push(`%${brand}%`);
    if (model) countParams.push(`%${model}%`);
    if (year) countParams.push(parseInt(year));

    const countResult = await db.query(countQuery, countParams);
    const total = countResult[0].total;

    res.json({
      data: watches,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    next(error);
  }
});

// GET /api/watches/:id - Get watch details
router.get('/:id', authMiddleware, async (req, res, next) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;

    const watch = await db.query(
      'SELECT * FROM watches WHERE id = ? AND user_id = ?',
      [id, userId]
    );

    if (watch.length === 0) {
      return res.status(404).json({ error: 'Watch not found' });
    }

    res.json(watch[0]);
  } catch (error) {
    next(error);
  }
});

// POST /api/watches - Create a new watch
router.post('/', authMiddleware, async (req, res, next) => {
  try {
    const { brand, model, year, reference, movement, case_material, dial_color, acquisition_date, purchase_price, notes } = req.body;
    const userId = req.user.id;

    // Validation
    if (!brand || !model) {
      return res.status(400).json({ error: 'Brand and model are required' });
    }

    if (year && (isNaN(year) || year < 1800 || year > new Date().getFullYear())) {
      return res.status(400).json({ error: 'Invalid year' });
    }

    const result = await db.query(
      `INSERT INTO watches (user_id, brand, model, year, reference, movement, case_material, dial_color, acquisition_date, purchase_price, notes, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NOW(), NOW())`,
      [userId, brand, model, year || null, reference || null, movement || null, case_material || null, dial_color || null, acquisition_date || null, purchase_price || null, notes || null]
    );

    const newWatch = await db.query('SELECT * FROM watches WHERE id = ?', [result.insertId]);

    res.status(201).json(newWatch[0]);
  } catch (error) {
    next(error);
  }
});

// PUT /api/watches/:id - Update a watch
router.put('/:id', authMiddleware, async (req, res, next) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;
    const { brand, model, year, reference, movement, case_material, dial_color, acquisition_date, purchase_price, notes } = req.body;

    // Check if watch exists and belongs to user
    const watch = await db.query(
      'SELECT * FROM watches WHERE id = ? AND user_id = ?',
      [id, userId]
    );

    if (watch.length === 0) {
      return res.status(404).json({ error: 'Watch not found' });
    }

    // Validation
    if (brand === '' || model === '') {
      return res.status(400).json({ error: 'Brand and model cannot be empty' });
    }

    if (year && (isNaN(year) || year < 1800 || year > new Date().getFullYear())) {
      return res.status(400).json({ error: 'Invalid year' });
    }

    await db.query(
      `UPDATE watches SET brand = ?, model = ?, year = ?, reference = ?, movement = ?, case_material = ?, dial_color = ?, acquisition_date = ?, purchase_price = ?, notes = ?, updated_at = NOW()
       WHERE id = ? AND user_id = ?`,
      [brand || watch[0].brand, model || watch[0].model, year || watch[0].year, reference || watch[0].reference, movement || watch[0].movement, case_material || watch[0].case_material, dial_color || watch[0].dial_color, acquisition_date || watch[0].acquisition_date, purchase_price || watch[0].purchase_price, notes || watch[0].notes, id, userId]
    );

    const updatedWatch = await db.query('SELECT * FROM watches WHERE id = ?', [id]);

    res.json(updatedWatch[0]);
  } catch (error) {
    next(error);
  }
});

// DELETE /api/watches/:id - Delete a watch
router.delete('/:id', authMiddleware, async (req, res, next) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;

    // Check if watch exists and belongs to user
    const watch = await db.query(
      'SELECT * FROM watches WHERE id = ? AND user_id = ?',
      [id, userId]
    );

    if (watch.length === 0) {
      return res.status(404).json({ error: 'Watch not found' });
    }

    await db.query('DELETE FROM watches WHERE id = ? AND user_id = ?', [id, userId]);

    res.json({ message: 'Watch deleted successfully' });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
