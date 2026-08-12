import { useState, useEffect, useCallback } from 'react';
import api from '../services/api';
import { ShoppingCart } from 'lucide-react';

export default function Purchases() {
  const [bases, setBases] = useState([]);
  const [equipment, setEquipment] = useState([]);
  const [history, setHistory] = useState([]);
  const [form, setForm] = useState({ baseId: '', equipmentTypeId: '', quantity: '' });

  const load = useCallback(() => {
    api.get('/purchases').then((r) => setHistory(r.data));
  }, []);

  useEffect(() => {
    api.get('/assets/bases').then((r) => setBases(r.data));
    api.get('/assets/equipment').then((r) => setEquipment(r.data));
    load();
  }, [load]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await api.post('/purchases', { ...form, quantity: Number(form.quantity) });
    setForm({ baseId: '', equipmentTypeId: '', quantity: '' });
    load();
  };

  return (
    <div className="mams-page">
      <h1 className="mams-page-title"><ShoppingCart size={28} /> Incoming Purchases</h1>

      <div className="mams-card mams-form-card">
        <div className="mams-card-header">Log New Purchase</div>
        <form onSubmit={handleSubmit} className="mams-card-body mams-form-grid">
          <select className="mams-select" required value={form.baseId}
            onChange={(e) => setForm({ ...form, baseId: e.target.value })}>
            <option value="">Select Base</option>
            {bases.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
          </select>

          <select className="mams-select" required value={form.equipmentTypeId}
            onChange={(e) => setForm({ ...form, equipmentTypeId: e.target.value })}>
            <option value="">Select Equipment</option>
            {equipment.map((eq) => <option key={eq.id} value={eq.id}>{eq.name}</option>)}
          </select>

          <input className="mams-input" type="number" min="1" required placeholder="Quantity"
            value={form.quantity} onChange={(e) => setForm({ ...form, quantity: e.target.value })} />

          <button type="submit" className="mams-btn mams-btn-primary">Log Purchase</button>
        </form>
      </div>

      <div className="mams-table-container">
        <table className="mams-table">
          <thead>
            <tr><th>ID</th><th>Base</th><th>Equipment</th><th>Quantity</th><th>Date</th></tr>
          </thead>
          <tbody>
            {history.length === 0 && (
              <tr><td colSpan="5" className="mams-empty-cell">No purchases recorded yet.</td></tr>
            )}
            {history.map((p) => (
              <tr key={p.id}>
                <td>#{p.id}</td>
                <td>{bases.find((b) => b.id === p.base_id)?.name || p.base_id}</td>
                <td>{equipment.find((eq) => eq.id === p.equipment_type_id)?.name || p.equipment_type_id}</td>
                <td className="mams-cell-bold">{p.quantity}</td>
                <td className="mams-cell-muted">{new Date(p.created_at).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}