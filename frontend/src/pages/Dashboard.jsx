import { useEffect, useState, useContext } from 'react';
import api from '../services/api';
import { AuthContext } from '../context/AuthContext';
import StatCard from '../components/StatCard';
import NetMoveModal from '../components/NetMoveModal';
import { Package, TrendingUp, UserCheck, AlertTriangle } from 'lucide-react';

export default function Dashboard() {
  const { user } = useContext(AuthContext);
  const [metrics, setMetrics] = useState(null);
  const [bases, setBases] = useState([]);
  const [equipment, setEquipment] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [filters, setFilters] = useState({ baseId: user?.baseId || '', equipmentTypeId: '' });

  useEffect(() => {
    api.get('/assets/bases').then((r) => setBases(r.data));
    api.get('/assets/equipment').then((r) => setEquipment(r.data));
  }, []);

  useEffect(() => {
    api.get('/assets/metrics', { params: filters }).then((r) => setMetrics(r.data));
  }, [filters]);

  return (
    <div className="mams-page">
      <h1 className="mams-page-title">Command Dashboard</h1>

      <div className="mams-filter-bar">
        <select
          className="mams-select"
          value={filters.baseId}
          disabled={user.role === 'BASE_COMMANDER'}
          onChange={(e) => setFilters({ ...filters, baseId: e.target.value })}
        >
          <option value="">All Bases</option>
          {bases.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
        </select>

        <select
          className="mams-select"
          value={filters.equipmentTypeId}
          onChange={(e) => setFilters({ ...filters, equipmentTypeId: e.target.value })}
        >
          <option value="">All Equipment</option>
          {equipment.map((eq) => <option key={eq.id} value={eq.id}>{eq.name}</option>)}
        </select>
      </div>

      {!metrics ? (
        <p className="mams-empty">Loading metrics…</p>
      ) : (
        <div className="mams-stat-grid">
          <StatCard label="Closing Balance" value={metrics.closingBalance} icon={Package} />
          <StatCard
            label="Net Movement (click for detail)"
            value={metrics.netMovement}
            icon={TrendingUp}
            variant="mams-stat-card-green"
            onClick={() => setShowModal(true)}
          />
          <StatCard label="Total Assigned" value={metrics.assigned} icon={UserCheck} variant="mams-stat-card-purple" />
          <StatCard label="Total Expended" value={metrics.expended} icon={AlertTriangle} variant="mams-stat-card-red" />
        </div>
      )}

      {showModal && <NetMoveModal metrics={metrics} onClose={() => setShowModal(false)} />}
    </div>
  );
}