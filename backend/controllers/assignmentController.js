import db from '../config/db.js';

export const createAssignment = async (req, res) => {
  const { baseId, equipmentTypeId, quantity, personnelName, reason, isExpenditure } = req.body;
  const client = await db.getClient();
  try {
    await client.query('BEGIN');
    let result;
    if (isExpenditure) {
      result = await client.query(
        'INSERT INTO expenditures (base_id, equipment_type_id, quantity, reason, initiated_by) VALUES ($1, $2, $3, $4, $5) RETURNING *',
        [baseId, equipmentTypeId, quantity, reason || 'Operational use', req.user.id]
      );
    } else {
      result = await client.query(
        'INSERT INTO assignments (base_id, equipment_type_id, quantity, personnel_name, initiated_by) VALUES ($1, $2, $3, $4, $5) RETURNING *',
        [baseId, equipmentTypeId, quantity, personnelName, req.user.id]
      );
    }
    await client.query(
      'INSERT INTO audit_logs (user_id, action, details) VALUES ($1, $2, $3)',
      [req.user.id, isExpenditure ? 'EXPENDITURE' : 'ASSIGNMENT',
       isExpenditure
         ? `Expended ${quantity} of Eq ID ${equipmentTypeId} at Base ${baseId}. Reason: ${reason || 'N/A'}`
         : `Assigned ${quantity} of Eq ID ${equipmentTypeId} to ${personnelName} at Base ${baseId}`]
    );
    await client.query('COMMIT');
    res.status(201).json(result.rows[0]);
  } catch (error) {
    await client.query('ROLLBACK');
    res.status(500).json({ error: error.message });
  } finally {
    client.release();
  }
};

export const getAssignments = async (req, res) => {
  try {
    const { baseId } = req.query;
    const query = `
      SELECT a.*, e.name AS equipment_name, b.name AS base_name
      FROM assignments a
      JOIN equipment_types e ON a.equipment_type_id = e.id
      JOIN bases b ON a.base_id = b.id
      ${baseId ? 'WHERE a.base_id = $1' : ''}
      ORDER BY a.created_at DESC`;
    const result = await db.query(query, baseId ? [baseId] : []);
    res.json(result.rows);
  } catch (error) { res.status(500).json({ error: error.message }); }
};

export const getExpenditures = async (req, res) => {
  try {
    const { baseId } = req.query;
    const query = `
      SELECT x.*, e.name AS equipment_name, b.name AS base_name
      FROM expenditures x
      JOIN equipment_types e ON x.equipment_type_id = e.id
      JOIN bases b ON x.base_id = b.id
      ${baseId ? 'WHERE x.base_id = $1' : ''}
      ORDER BY x.created_at DESC`;
    const result = await db.query(query, baseId ? [baseId] : []);
    res.json(result.rows);
  } catch (error) { res.status(500).json({ error: error.message }); }
};