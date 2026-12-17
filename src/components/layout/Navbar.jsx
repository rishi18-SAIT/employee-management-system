import { useLocation } from 'react-router-dom';

const pageTitles = {
  '/': 'Dashboard Overview',
  '/employees': 'Employee Management',
  '/departments': 'Departments',
  '/payroll': 'Payroll',
  '/reports': 'Reports',
  '/settings': 'Settings',
};

const Navbar = ({ sidebarCollapsed, isMobile, onToggleSidebar }) => {
  const location = useLocation();
  const title = pageTitles[location.pathname] || 'Admin Portal';
  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });

  return (
    <header
      className="d-flex align-items-center px-3 px-md-4"
      style={{
        height: '70px',
        background: '#ffffff',
        borderBottom: '1px solid #e2e8f0',
        position: 'fixed',
        top: 0,
        left: isMobile ? '0' : sidebarCollapsed ? '70px' : '250px',
        right: 0,
        zIndex: 999,
        transition: 'left 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        boxShadow: '0 1px 12px rgba(0,0,0,0.04)',
      }}
    >
      {/* Sidebar Toggle & Title */}
      <div className="d-flex align-items-center gap-2 gap-md-3 flex-grow-1 overflow-hidden">
        <button
          type="button"
          className="btn btn-light d-flex align-items-center justify-content-center p-2 rounded-3 border"
          onClick={onToggleSidebar}
          aria-label="Toggle navigation"
          style={{ width: '38px', height: '38px', color: '#475569' }}
        >
          <i className="bi bi-list" style={{ fontSize: '1.25rem' }}></i>
        </button>

        <div className="overflow-hidden">
          <h5 className="mb-0 fw-bold text-dark text-truncate" style={{ fontSize: '1.05rem' }}>
            {title}
          </h5>
          <p className="mb-0 text-muted d-none d-sm-block" style={{ fontSize: '0.72rem' }}>
            {today}
          </p>
        </div>
      </div>

      {/* Right Side Controls */}
      <div className="d-flex align-items-center gap-2 gap-sm-3">
        {/* Quick Search on Desktop */}
        <div className="input-group d-none d-lg-flex" style={{ width: '200px' }}>
          <span
            className="input-group-text bg-light border-end-0"
            style={{ borderRadius: '10px 0 0 10px', fontSize: '0.8rem' }}
          >
            <i className="bi bi-search text-muted"></i>
          </span>
          <input
            type="text"
            className="form-control bg-light border-start-0"
            placeholder="Search..."
            style={{ borderRadius: '0 10px 10px 0', fontSize: '0.85rem' }}
          />
        </div>

        {/* Notifications */}
        <button
          type="button"
          className="btn btn-light position-relative p-2 rounded-3 border"
          style={{ width: '38px', height: '38px', color: '#475569' }}
          aria-label="Notifications"
        >
          <i className="bi bi-bell" style={{ fontSize: '0.95rem' }}></i>
          <span
            className="position-absolute top-0 end-0 translate-middle badge rounded-pill bg-danger"
            style={{ fontSize: '0.55rem', padding: '3px 5px' }}
          >
            2
          </span>
        </button>

        {/* Divider */}
        <div className="d-none d-sm-block" style={{ width: '1px', height: '30px', background: '#e2e8f0' }}></div>

        {/* Admin User */}
        <div className="d-flex align-items-center gap-2">
          <div
            className="d-flex align-items-center justify-content-center rounded-circle text-white fw-bold shadow-2xs"
            style={{
              width: '38px',
              height: '38px',
              background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
              fontSize: '0.85rem',
              flexShrink: 0,
            }}
          >
            AD
          </div>
          <div className="d-none d-md-block text-start">
            <div className="fw-semibold text-dark" style={{ fontSize: '0.85rem', lineHeight: 1.2 }}>
              Admin User
            </div>
            <div style={{ fontSize: '0.72rem', color: '#64748b' }}>Super Admin</div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
