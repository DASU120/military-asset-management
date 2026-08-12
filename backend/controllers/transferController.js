import db from '../config/db.js';

export const createTransfer = async (req, res) => {
  const { sourceBaseId, destinationBaseId, equipmentTypeId, quantity } = req.body;
  if (!sourceBaseId || !destinationBaseId || !equipmentTypeId || Number(quantity) <= 0) {
    return res.status(400).json({ message: 'Valid source, destination, equipment and positive quantity required.' });
  }
  if (Number(sourceBaseId) === Number(destinationBaseId)) {
    return res.status(400).json({ message: 'Source and destination base must be different.' });
  }

  const client = await db.getClient();
  try {
    await client.query('BEGIN');
    const tRes = await client.query(
      'INSERT INTO transfers (source_base_id, destination_base_id, equipment_type_id, quantity, initiated_by) VALUES ($1, $2, $3, $4, $5) RETURNING id',
      [sourceBaseId, destinationBaseId, equipmentTypeId, quantity, req.user.id]
    );
    await client.query(
      'INSERT INTO audit_logs (user_id, action, details) VALUES ($1, $2, $3)',
      [req.user.id, 'TRANSFER', `Transferred ${quantity} of Equipment #${equipmentTypeId} from Base #${sourceBaseId} to Base #${destinationBaseId}`]
    );
    await client.query('COMMIT');
    return res.status(201).json({ message: 'Transfer completed successfully', transferId: tRes.rows[0].id });
  } catch (error) {
    await client.query('ROLLBACK');
    return res.status(500).json({ error: 'Transfer failed: ' + error.message });
  } finally {
    client.release();
  }
};

export const getTransfers = async (req, res) => {
  try {
    const { baseId } = req.query;
    const query = `
      SELECT t.*, e.name AS equipment_name, sb.name AS source_base, db.name AS destination_base
      FROM transfers t
      JOIN equipment_types e ON t.equipment_type_id = e.id
      JOIN bases sb ON t.source_base_id = sb.id
      JOIN bases db ON t.destination_base_id = db.id
      ${baseId ? 'WHERE t.source_base_id = $1 OR t.destination_base_id = $1' : ''}
      ORDER BY t.timestamp DESC`;
    const result = await db.query(query, baseId ? [baseId] : []);
    return res.json(result.rows);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};