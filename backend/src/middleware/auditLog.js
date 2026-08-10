const pool = require('../database/db');

const auditLog = async (watchId, userId, action, fieldName, oldValue, newValue) => {
  try {
    await pool.query(
      'INSERT INTO history (watch_id, user_id, action, field_name, old_value, new_value) VALUES ($1, $2, $3, $4, $5, $6)',
      [watchId, userId, action, fieldName, oldValue, newValue]
    );
  } catch (error) {
    console.error('Error logging audit trail:', error);
  }
};

const auditLogMiddleware = (req, res, next) => {
  req.auditLog = auditLog;
  next();
};

module.exports = auditLogMiddleware;
