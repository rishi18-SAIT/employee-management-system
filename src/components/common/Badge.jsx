const statusConfig = {
  Active: { bg: '#d1fae5', color: '#065f46', dot: '#10b981' },
  Inactive: { bg: '#fee2e2', color: '#991b1b', dot: '#ef4444' },
  'On Leave': { bg: '#fef3c7', color: '#92400e', dot: '#f59e0b' },
};

const Badge = ({ status }) => {
  const config = statusConfig[status] || { bg: '#f3f4f6', color: '#374151', dot: '#9ca3af' };

  return (
    <span
      className="d-inline-flex align-items-center gap-1 px-2 py-1 rounded-pill"
      style={{ background: config.bg, color: config.color, fontSize: '0.75rem', fontWeight: '600' }}
    >
      <span
        style={{ width: '6px', height: '6px', borderRadius: '50%', background: config.dot, flexShrink: 0 }}
      ></span>
      {status}
    </span>
  );
};

export default Badge;

