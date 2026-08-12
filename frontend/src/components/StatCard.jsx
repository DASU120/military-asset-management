function StatCard({ label, value, icon: Icon, variant = '', onClick = null }) {
  return (
    <div
      className={`mams-stat-card ${variant} ${onClick ? 'mams-stat-clickable' : ''}`}
      onClick={onClick}
    >
      <div className="mams-stat-top">
        <span className="mams-stat-label">{label}</span>
        {Icon && <Icon className="mams-stat-icon" size={20} />}
      </div>
      <p className="mams-stat-value">{value}</p>
    </div>
  );
}

export default StatCard