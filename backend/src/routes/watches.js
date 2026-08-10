import express from 'express';
import { pool } from '../index.js';
import { authMiddleware } from '../middleware/auth.js';
import { v4 as uuidv4 } from 'uuid';

const router = express.Router();

// Get all watches for authenticated user
router.get('/', authMiddleware, async (req, res, next) => {
  try {
    const result = await pool.query(
      'SELECT * FROM watches WHERE user_id = $1 ORDER BY created_at DESC',
      [req.userId]
    );
    res.json(result.rows);
  } catch (error) {
    next(error);
  }
});

// Get single watch
router.get('/:id', authMiddleware, async (req, res, next) => {
  try {
    const result = await pool.query(
      'SELECT * FROM watches WHERE id = $1 AND user_id = $2',
      [req.params.id, req.userId]
    );
    
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Watch not found' });
    }
    
    res.json(result.rows[0]);
  } catch (error) {
    next(error);
  }
});

// Create watch
router.post('/', authMiddleware, async (req, res, next) => {
  try {
    const {
      brand,
      model,
      reference,
      movement,
      case_material,
      dial_color,
      year_acquired,
      purchase_price,
      current_value,
      condition,
      notes,
      image_url,
    } = req.body;
    
    if (!brand || !model) {
      return res.status(400).json({ error: 'Brand and model are required' });
    }
    
    const watchId = uuidv4();
    const result = await pool.query(
      `INSERT INTO watches (
        id, user_id, brand, model, reference, movement, case_material,
        dial_color, year_acquired, purchase_price, current_value, condition, notes, image_url
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14)
      RETURNING *`,
      [
        watchId,
        req.userId,
        brand,
        model,
        reference,
        movement,
        case_material,
        dial_color,
        year_acquired,
        purchase_price,
        current_value,
        condition,
        notes,
        image_url,
      ]
    );
    
    res.status(201).json(result.rows[0]);
  } catch (error) {
    next(error);
  }
});

// Update watch
router.put('/:id', authMiddleware, async (req, res, next) => {
  try {
    const { id } = req.params;
    const updates = req.body;
    
    // Verify ownership
    const checkResult = await pool.query(
      'SELECT user_id FROM watches WHERE id = $1',
      [id]
    );
    
    if (checkResult.rows.length === 0) {
      return res.status(404).json({ error: 'Watch not found' });
    }
    
    if (checkResult.rows[0].user_id !== req.userId) {
      return res.status(403).json({ error: 'Unauthorized' });
    }
    
    const allowedFields = [
      'brand', 'model', 'reference', 'movement', 'case_material',
      'dial_color', 'year_acquired', 'purchase_price', 'current_value',
      'condition', 'notes', 'image_url'
    ];
    
    const updateFields = Object.keys(updates)
      .filter(key => allowedFields.includes(key))
      .map((key, index) => `${key} = $${index + 1}`)
      .join(', ');
    
    if (!updateFields) {
      return res.status(400).json({ error: 'No valid fields to update' });
    }
    
    const values = Object.keys(updates)
      .filter(key => allowedFields.includes(key))
      .map(key => updates[key]);
    
    const result = await pool.query(
      `UPDATE watches SET ${updateFields} WHERE id = $${values.length + 1} RETURNING *`,
      [...values, id]
    );
    
    res.json(result.rows[0]);
  } catch (error) {
    next(error);
  }
});

// Delete watch
router.delete('/:id', authMiddleware, async (req, res, next) => {
  try {
    const { id } = req.params;
    
    // Verify ownership
    const checkResult = await pool.query(
      'SELECT user_id FROM watches WHERE id = $1',
      [id]
    );
    
    if (checkResult.rows.length === 0) {
      return res.status(404).json({ error: 'Watch not found' });
    }
    
    if (checkResult.rows[0].user_id !== req.userId) {
      return res.status(403).json({ error: 'Unauthorized' });
    }
    
    await pool.query('DELETE FROM watches WHERE id = $1', [id]);
    res.status(204).send();
  } catch (error) {
    next(error);
  }
});

export default router;
