const StatCard = ({ title, value, icon, color, change, changeType, subtitle }) => {
  const isPositive = changeType === 'up';

  return (
    <div className="card border-0 h-100" style={{ borderRadius: '16px', boxShadow: '0 2px 20px rgba(0,0,0,0.07)' }}>
      <div className="card-body p-4">
        <div className="d-flex align-items-start justify-content-between">
          <div className="flex-grow-1">
            <p className="mb-1" style={{ fontSize: '0.8rem', color: '#6b7280', fontWeight: '500', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              {title}
            </p>
            <h2 className="mb-1 fw-bold" style={{ color: '#111827', fontSize: '2rem' }}>
              {value}
            </h2>
            {subtitle && (
              <p className="mb-0" style={{ fontSize: '0.78rem', color: '#9ca3af' }}>
                {subtitle}
              </p>
            )}
            {change !== undefined && (
              <div className="d-flex align-items-center mt-2 gap-1">
                <span
                  className="badge"
                  style={{
                    background: isPositive ? '#d1fae5' : '#fee2e2',
                    color: isPositive ? '#065f46' : '#991b1b',
                    fontSize: '0.72rem',
                    fontWeight: '600',
                    padding: '4px 8px',
                    borderRadius: '20px',
                  }}
                >
                  <i className={`bi bi-arrow-${isPositive ? 'up' : 'down'} me-1`}></i>
                  {change}
                </span>
                <span style={{ fontSize: '0.75rem', color: '#9ca3af' }}>vs last month</span>
              </div>
            )}
          </div>
          <div
            className="d-flex align-items-center justify-content-center rounded-3"
            style={{
              width: '54px',
              height: '54px',
              background: `${color}18`,
              flexShrink: 0,
            }}
          >
            <i className={`bi ${icon}`} style={{ fontSize: '1.4rem', color: color }}></i>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatCard;

