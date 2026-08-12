import db from '../config/db.js';

export const getDashboardMetrics = async (req, res) => {
  try {
    const { baseId, equipmentTypeId } = req.query;
    const query = `
      WITH p AS (SELECT COALESCE(SUM(quantity), 0) AS v FROM purchases WHERE ($1::int IS NULL OR base_id = $1) AND ($2::int IS NULL OR equipment_type_id = $2)),
      ti AS (SELECT COALESCE(SUM(quantity), 0) AS v FROM transfers WHERE ($1::int IS NULL OR destination_base_id = $1) AND ($2::int IS NULL OR equipment_type_id = $2)),
      t_out AS (SELECT COALESCE(SUM(quantity), 0) AS v FROM transfers WHERE ($1::int IS NULL OR source_base_id = $1) AND ($2::int IS NULL OR equipment_type_id = $2)),
      a AS (SELECT COALESCE(SUM(quantity), 0) AS v FROM assignments WHERE ($1::int IS NULL OR base_id = $1) AND ($2::int IS NULL OR equipment_type_id = $2)),
      e AS (SELECT COALESCE(SUM(quantity), 0) AS v FROM expenditures WHERE ($1::int IS NULL OR base_id = $1) AND ($2::int IS NULL OR equipment_type_id = $2))
      SELECT p.v AS purchases, ti.v AS transfers_in, t_out.v AS transfers_out, a.v AS assigned, e.v AS expended,
      (p.v + ti.v - t_out.v) AS net_movement, (p.v + ti.v - t_out.v - a.v - e.v) AS closing_balance
      FROM p, ti, t_out, a, e;
    `;
    const result = await db.query(query, [baseId || null, equipmentTypeId || null]);
    const d = result.rows[0];
    res.json({
      openingBalance: 0, purchases: +d.purchases, transfersIn: +d.transfers_in, transfersOut: +d.transfers_out,
      assigned: +d.assigned, expended: +d.expended, netMovement: +d.net_movement, closingBalance: +d.closing_balance
    });
  } catch (error) { res.status(500).json({ error: error.message }); }
};

export const getBases = async (req, res) => res.json((await db.query('SELECT * FROM bases')).rows);
export const getEquipmentTypes = async (req, res) => res.json((await db.query('SELECT * FROM equipment_types')).rows);