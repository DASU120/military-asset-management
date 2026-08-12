export default function NetMoveModal({ metrics, onClose }) {
  if (!metrics) return null;

  return (
    <div className="mams-modal-overlay" onClick={onClose}>
      <div className="mams-modal" onClick={(e) => e.stopPropagation()}>
        <h2 className="mams-modal-title">Net Movement Breakdown</h2>

        <div className="mams-modal-body">
          <div className="mams-modal-row">
            <span>Purchases (+)</span>
            <span className="mams-value-green">+{metrics.purchases}</span>
          </div>
          <div className="mams-modal-row">
            <span>Transfers In (+)</span>
            <span className="mams-value-green">+{metrics.transfersIn}</span>
          </div>
          <div className="mams-modal-row">
            <span>Transfers Out (−)</span>
            <span className="mams-value-red">−{metrics.transfersOut}</span>
          </div>
          <div className="mams-modal-row mams-modal-total">
            <span>Total Net Movement</span>
            <span>{metrics.netMovement}</span>
          </div>
        </div>

        <button className="mams-btn mams-btn-dark mams-btn-block" onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  );
}