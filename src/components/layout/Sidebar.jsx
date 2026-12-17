import { NavLink } from 'react-router-dom';

const navItems = [
  { to: '/', icon: 'bi-grid-1x2-fill', label: 'Dashboard' },
  { to: '/employees', icon: 'bi-people-fill', label: 'Employees' },
  { to: '/departments', icon: 'bi-building', label: 'Departments' },
  { to: '/payroll', icon: 'bi-cash-coin', label: 'Payroll' },
  { to: '/reports', icon: 'bi-bar-chart-line-fill', label: 'Reports' },
  { to: '/settings', icon: 'bi-gear-fill', label: 'Settings' },
];

const Sidebar = ({ collapsed, mobileOpen, isMobile, onToggle, onCloseMobile }) => {
  return (
    <>
      {/* Mobile Backdrop */}
      {isMobile && mobileOpen && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(15, 23, 42, 0.6)',
            backdropFilter: 'blur(2px)',
            zIndex: 1040,
          }}
          onClick={onCloseMobile}
        />
      )}

      {/* Sidebar Container */}
      <aside
        className="sidebar d-flex flex-column"
        style={{
          width: isMobile ? '260px' : collapsed ? '70px' : '250px',
          height: '100vh',
          background: 'linear-gradient(180deg, #1e1b4b 0%, #312e81 50%, #1e1b4b 100%)',
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          position: 'fixed',
          top: 0,
          left: 0,
          zIndex: 1045,
          boxShadow: '4px 0 25px rgba(0,0,0,0.3)',
          overflowX: 'hidden',
          overflowY: 'auto',
          transform: isMobile
            ? mobileOpen
              ? 'translateX(0)'
              : 'translateX(-100%)'
            : 'translateX(0)',
        }}
      >
        {/* Brand */}
        <div
          className="d-flex align-items-center justify-content-between px-3 py-4"
          style={{ borderBottom: '1px solid rgba(255,255,255,0.1)', minHeight: '72px' }}
        >
          <div className="d-flex align-items-center">
            <div
              className="d-flex align-items-center justify-content-center rounded-3 me-2"
              style={{
                width: '38px',
                height: '38px',
                background: 'linear-gradient(135deg, #818cf8, #6366f1)',
                flexShrink: 0,
              }}
            >
              <i className="bi bi-briefcase-fill text-white" style={{ fontSize: '1.1rem' }}></i>
            </div>
            {(!collapsed || isMobile) && (
              <div>
                <div className="text-white fw-bold" style={{ fontSize: '1rem', lineHeight: 1.2 }}>
                  EmpManager
                </div>
                <div style={{ fontSize: '0.7rem', color: '#a5b4fc' }}>Admin Portal</div>
              </div>
            )}
          </div>

          {/* Close button on mobile */}
          {isMobile && (
            <button
              type="button"
              className="btn btn-sm text-white-50 p-1"
              onClick={onCloseMobile}
              aria-label="Close Sidebar"
            >
              <i className="bi bi-x-lg"></i>
            </button>
          )}
        </div>

        {/* Nav Items */}
        <nav className="flex-grow-1 py-3">
          {navItems.map(({ to, icon, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              onClick={isMobile ? onCloseMobile : undefined}
              className={({ isActive }) =>
                `d-flex align-items-center px-3 py-2 mx-2 my-1 rounded-3 text-decoration-none sidebar-link ${
                  isActive ? 'active' : ''
                }`
              }
              style={({ isActive }) => ({
                color: isActive ? '#ffffff' : '#a5b4fc',
                background: isActive ? 'rgba(129,140,248,0.25)' : 'transparent',
                transition: 'all 0.2s ease',
                minHeight: '44px',
              })}
            >
              <i
                className={`bi ${icon}`}
                style={{ fontSize: '1.1rem', width: '24px', flexShrink: 0 }}
              ></i>
              {(!collapsed || isMobile) && (
                <span className="ms-3 fw-medium" style={{ fontSize: '0.88rem', whiteSpace: 'nowrap' }}>
                  {label}
                </span>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Desktop Collapse Toggle */}
        {!isMobile && (
          <div className="p-3" style={{ borderTop: '1px solid rgba(255,255,255,0.1)' }}>
            <button
              className="btn btn-sm w-100 d-flex align-items-center justify-content-center"
              onClick={onToggle}
              style={{
                background: 'rgba(255,255,255,0.08)',
                color: '#a5b4fc',
                border: 'none',
                borderRadius: '8px',
                padding: '8px',
              }}
              title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            >
              <i className={`bi ${collapsed ? 'bi-chevron-right' : 'bi-chevron-left'}`}></i>
              {!collapsed && <span className="ms-2" style={{ fontSize: '0.8rem' }}>Collapse</span>}
            </button>
          </div>
        )}
      </aside>
    </>
  );
};

export default Sidebar;
