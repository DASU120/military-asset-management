import { useState, useEffect, useCallback } from 'react';
import api from '../services/api';
import { UserCheck } from 'lucide-react';

export default function Assignments() {
  const [bases, setBases] = useState([]);
  const [equipment, setEquipment] = useState([]);
  const [assignments, setAssignments] = useState([]);
  const [expenditures, setExpenditures] = useState([]);
  const [form, setForm] = useState({
    type: 'ASSIGNMENT', baseId: '', equipmentTypeId: '', quantity: '', personnelName: '', reason: '',
  });

  const load = useCallback(() => {
    api.get('/assignments').then((r) => setAssignments(r.data));
    api.get('/assignments/expenditures').then((r) => setExpenditures(r.data));
  }, []);

  useEffect(() => {
    api.get('/assets/bases').then((r) => setBases(r.data));
    api.get('/assets/equipment').then((r) => setEquipment(r.data));
    load();
  }, [load]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await api.post('/assignments', {
      baseId: Number(form.baseId),
      equipmentTypeId: Number(form.equipmentTypeId),
      quantity: Number(form.quantity),
      personnelName: form.personnelName,
      reason: form.reason,
      isExpenditure: form.type === 'EXPENDITURE',
    });
    setForm({ ...form, quantity: '', personnelName: '', reason: '' });
    load();
  };

  return (
    <div className="mams-page">
      <h1 className="mams-page-title"><UserCheck size={28} /> Assignments & Expenditures</h1>

      <div className="mams-card mams-form-card">
        <div className="mams-card-header">Record Assignment / Expenditure</div>
        <form onSubmit={handleSubmit} className="mams-card-body mams-form-grid">
          <select className="mams-select" value={form.type}
            onChange={(e) => setForm({ ...form, type: e.target.value })}>
            <option value="ASSIGNMENT">Assignment</option>
            <option value="EXPENDITURE">Expenditure</option>
          </select>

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

          {form.type === 'ASSIGNMENT' ? (
            <input className="mams-input" required placeholder="Personnel Name"
              value={form.personnelName} onChange={(e) => setForm({ ...form, personnelName: e.target.value })} />
          ) : (
            <input className="mams-input" required placeholder="Reason (e.g., Training)"
              value={form.reason} onChange={(e) => setForm({ ...form, reason: e.target.value })} />
          )}

          <button type="submit" className="mams-btn mams-btn-primary">Save Record</button>
        </form>
      </div>

      <div className="mams-table-container">
        <table className="mams-table">
          <thead>
            <tr><th>Type</th><th>Base</th><th>Equipment</th><th>Qty</th><th>Detail</th><th>Date</th></tr>
          </thead>
          <tbody>
            {assignments.map((a) => (
              <tr key={`a-${a.id}`}>
                <td>ASSIGNMENT</td>
                <td>{a.base_name}</td>
                <td>{a.equipment_name}</td>
                <td className="mams-cell-bold">{a.quantity}</td>
                <td>{a.personnel_name}</td>
                <td className="mams-cell-muted">{new Date(a.created_at).toLocaleString()}</td>
              </tr>
            ))}
            {expenditures.map((x) => (
              <tr key={`e-${x.id}`}>
                <td>EXPENDITURE</td>
                <td>{x.base_name}</td>
                <td>{x.equipment_name}</td>
                <td className="mams-cell-bold">{x.quantity}</td>
                <td>{x.reason}</td>
                <td className="mams-cell-muted">{new Date(x.created_at).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}