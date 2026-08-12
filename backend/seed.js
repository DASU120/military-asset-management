import pkg from 'pg';
import bcrypt from 'bcrypt';
import dotenv from 'dotenv';
dotenv.config();
const { Pool } = pkg;
const pool = new Pool({ connectionString: process.env.DATABASE_URL });

async function seed() {
  const hash = await bcrypt.hash('password123', 10);
  await pool.query(`INSERT INTO bases (name, location) VALUES ('Alpha Base', 'Desert'), ('Bravo Base', 'Mountain') ON CONFLICT DO NOTHING;`);
  await pool.query(`INSERT INTO equipment_types (name, category) VALUES ('M4 Carbine', 'WEAPON'), ('Humvee', 'VEHICLE'), ('5.56mm Ammo', 'AMMUNITION') ON CONFLICT DO NOTHING;`);
  
  await pool.query(`
    INSERT INTO users (username, password_hash, role, base_id) VALUES 
    ('admin', $1, 'ADMIN', NULL),
    ('cmd_alpha', $1, 'BASE_COMMANDER', 1),
    ('logistics', $1, 'LOGISTICS_OFFICER', NULL)
    ON CONFLICT (username) DO NOTHING;
  `, [hash]);
  console.log('Database seeded successfully!');
  process.exit();
}
seed();