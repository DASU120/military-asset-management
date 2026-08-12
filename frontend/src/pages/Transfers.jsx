import { useState, useEffect, useCallback } from 'react';
import api from '../services/api';
import { ArrowLeftRight } from 'lucide-react';

export default function Transfers() {
  const [bases, setBases] = useState([]);
  const [equipment, setEquipment] = useState([]);
  const [history, setHistory] = useState([]);
  const [error, setError] = useState('');
  const [form, setForm] = useState({ sourceBaseId: '', destinationBaseId: '', equipmentTypeId: '', quantity: '' });

  const load = useCallback(() => {
    api.get('/transfers').then((r) => setHistory(r.data));
  }, []);

  useEffect(() => {
    api.get('/assets/bases').then((r) => setBases(r.data));
    api.get('/assets/equipment').then((r) => setEquipment(r.data));
    load();
  }, [load]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (form.sourceBaseId === form.destinationBaseId) {
      setError('Source and destination base must be different.');
      return;
    }
    await api.post('/transfers', {
      sourceBaseId: Number(form.sourceBaseId),
      destinationBaseId: Number(form.destinationBaseId),
      equipmentTypeId: Number(form.equipmentTypeId),
      quantity: Number(form.quantity),
    });
    setForm({ sourceBaseId: '', destinationBaseId: '', equipmentTypeId: '', quantity: '' });
    load();
  };

  return (
    <div className="mams-page">
      <h1 className="mams-page-title"><ArrowLeftRight size={28} /> Cross-Base Transfers</h1>

      <div className="mams-card mams-form-card">
        <div className="mams-card-header">Initiate Transfer</div>
        {error && <p className="mams-auth-error">{error}</p>}
        <form onSubmit={handleSubmit} className="mams-card-body mams-form-grid">
          <select className="mams-select" required value={form.sourceBaseId}
            onChange={(e) => setForm({ ...form, sourceBaseId: e.target.value })}>
            <option value="">From Base</option>
            {bases.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
          </select>

          <select className="mams-select" required value={form.destinationBaseId}
            onChange={(e) => setForm({ ...form, destinationBaseId: e.target.value })}>
            <option value="">To Base</option>
            {bases.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
          </select>

          <select className="mams-select" required value={form.equipmentTypeId}
            onChange={(e) => setForm({ ...form, equipmentTypeId: e.target.value })}>
            <option value="">Select Equipment</option>
            {equipment.map((eq) => <option key={eq.id} value={eq.id}>{eq.name}</option>)}
          </select>

          <input className="mams-input" type="number" min="1" required placeholder="Quantity"
            value={form.quantity} onChange={(e) => setForm({ ...form, quantity: e.target.value })} />

          <button type="submit" className="mams-btn mams-btn-primary">Execute Transfer</button>
        </form>
      </div>

      <div className="mams-table-container">
        <table className="mams-table">
          <thead>
            <tr><th>ID</th><th>From</th><th>To</th><th>Equipment</th><th>Qty</th><th>Status</th><th>Date</th></tr>
          </thead>
          <tbody>
            {history.length === 0 && (
              <tr><td colSpan="7" className="mams-empty-cell">No transfers recorded yet.</td></tr>
            )}
            {history.map((t) => (
              <tr key={t.id}>
                <td>#{t.id}</td>
                <td>{t.source_base}</td>
                <td>{t.destination_base}</td>
                <td>{t.equipment_name}</td>
                <td className="mams-cell-bold">{t.quantity}</td>
                <td>{t.status}</td>
                <td className="mams-cell-muted">{new Date(t.timestamp).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}