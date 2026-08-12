import db from '../config/db.js';

export const createPurchase = async (req, res) => {
  const { baseId, equipmentTypeId, quantity } = req.body;
  try {
    const result = await db.query(
      'INSERT INTO purchases (base_id, equipment_type_id, quantity, initiated_by) VALUES ($1, $2, $3, $4) RETURNING *',
      [baseId, equipmentTypeId, quantity, req.user.id]
    );
    await db.query('INSERT INTO audit_logs (user_id, action, details) VALUES ($1, $2, $3)', [
      req.user.id, 'PURCHASE', `Purchased ${quantity} of Eq ID ${equipmentTypeId} for Base ${baseId}`
    ]);
    res.status(201).json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getPurchases = async (req, res) => {
  try {
    const { baseId } = req.query;
    const query = baseId 
      ? 'SELECT * FROM purchases WHERE base_id = $1 ORDER BY created_at DESC' 
      : 'SELECT * FROM purchases ORDER BY created_at DESC';
    const result = await db.query(query, baseId ? [baseId] : []);
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};