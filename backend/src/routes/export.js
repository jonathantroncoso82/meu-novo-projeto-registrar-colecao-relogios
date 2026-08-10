const express = require('express');
const router = express.Router();
const pool = require('../database/db');
const auth = require('../middleware/auth');
const { Parser } = require('json2csv');
const PDFDocument = require('pdfkit');

router.post('/export/csv', auth, async (req, res) => {
  try {
    const userId = req.user.id;

    const result = await pool.query(
      `SELECT id, brand, model, reference, year_acquired, condition, movement_type, case_material, dial_color, purchase_price, current_value, notes
       FROM watches
       WHERE user_id = $1
       ORDER BY brand, model`,
      [userId]
    );

    if (result.rows.length === 0) {
      return res.status(400).json({ error: 'No watches to export' });
    }

    const fields = ['id', 'brand', 'model', 'reference', 'year_acquired', 'condition', 'movement_type', 'case_material', 'dial_color', 'purchase_price', 'current_value', 'notes'];
    const parser = new Parser({ fields });
    const csv = parser.parse(result.rows);

    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename="watches_collection.csv"');
    res.send(csv);
  } catch (error) {
    console.error('Error exporting CSV:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.post('/export/json', auth, async (req, res) => {
  try {
    const userId = req.user.id;

    const watchesResult = await pool.query(
      `SELECT id, brand, model, reference, year_acquired, condition, movement_type, case_material, dial_color, purchase_price, current_value, notes, created_at, updated_at
       FROM watches
       WHERE user_id = $1
       ORDER BY brand, model`,
      [userId]
    );

    const summaryResult = await pool.query(
      `SELECT
        COUNT(*) as total_watches,
        COALESCE(SUM(purchase_price), 0) as total_purchase_value,
        COALESCE(SUM(current_value), 0) as total_current_value
       FROM watches
       WHERE user_id = $1`,
      [userId]
    );

    const summary = summaryResult.rows[0];
    const gainLoss = parseFloat(summary.total_current_value) - parseFloat(summary.total_purchase_value);

    const exportData = {
      export_date: new Date().toISOString(),
      summary: {
        total_watches: parseInt(summary.total_watches),
        total_purchase_value: parseFloat(summary.total_purchase_value),
        total_current_value: parseFloat(summary.total_current_value),
        gain_loss: parseFloat(gainLoss.toFixed(2))
      },
      watches: watchesResult.rows.map(w => ({
        id: w.id,
        brand: w.brand,
        model: w.model,
        reference: w.reference,
        year_acquired: w.year_acquired,
        condition: w.condition,
        movement_type: w.movement_type,
        case_material: w.case_material,
        dial_color: w.dial_color,
        purchase_price: parseFloat(w.purchase_price || 0),
        current_value: parseFloat(w.current_value || 0),
        notes: w.notes,
        created_at: w.created_at,
        updated_at: w.updated_at
      }))
    };

    res.setHeader('Content-Type', 'application/json');
    res.setHeader('Content-Disposition', 'attachment; filename="watches_collection.json"');
    res.json(exportData);
  } catch (error) {
    console.error('Error exporting JSON:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.post('/export/pdf', auth, async (req, res) => {
  try {
    const userId = req.user.id;

    const watchesResult = await pool.query(
      `SELECT brand, model, reference, year_acquired, condition, movement_type, case_material, dial_color, purchase_price, current_value
       FROM watches
       WHERE user_id = $1
       ORDER BY brand, model`,
      [userId]
    );

    const summaryResult = await pool.query(
      `SELECT
        COUNT(*) as total_watches,
        COALESCE(SUM(purchase_price), 0) as total_purchase_value,
        COALESCE(SUM(current_value), 0) as total_current_value
       FROM watches
       WHERE user_id = $1`,
      [userId]
    );

    const summary = summaryResult.rows[0];
    const gainLoss = parseFloat(summary.total_current_value) - parseFloat(summary.total_purchase_value);

    const doc = new PDFDocument();
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', 'attachment; filename="watches_collection.pdf"');
    doc.pipe(res);

    doc.fontSize(20).text('Watch Collection Report', { align: 'center' });
    doc.fontSize(10).text(`Generated: ${new Date().toLocaleDateString()}`, { align: 'center' });
    doc.moveDown();

    doc.fontSize(14).text('Collection Summary', { underline: true });
    doc.fontSize(10);
    doc.text(`Total Watches: ${summary.total_watches}`);
    doc.text(`Total Purchase Value: $${parseFloat(summary.total_purchase_value).toFixed(2)}`);
    doc.text(`Total Current Value: $${parseFloat(summary.total_current_value).toFixed(2)}`);
    doc.text(`Gain/Loss: $${gainLoss.toFixed(2)}`);
    doc.moveDown();

    doc.fontSize(14).text('Watches', { underline: true });
    doc.fontSize(9);

    watchesResult.rows.forEach((watch, index) => {
      doc.text(`${index + 1}. ${watch.brand} ${watch.model}`);
      if (watch.reference) doc.text(`   Reference: ${watch.reference}`);
      if (watch.year_acquired) doc.text(`   Year: ${watch.year_acquired}`);
      if (watch.condition) doc.text(`   Condition: ${watch.condition}`);
      if (watch.movement_type) doc.text(`   Movement: ${watch.movement_type}`);
      if (watch.case_material) doc.text(`   Case: ${watch.case_material}`);
      if (watch.dial_color) doc.text(`   Dial: ${watch.dial_color}`);
      doc.text(`   Purchase: $${parseFloat(watch.purchase_price || 0).toFixed(2)} | Current: $${parseFloat(watch.current_value || 0).toFixed(2)}`);
      doc.moveDown(0.5);
    });

    doc.end();
  } catch (error) {
    console.error('Error exporting PDF:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;
