import { Link } from 'react-router-dom';
import StatCard from '../components/common/StatCard';
import Badge from '../components/common/Badge';

const Dashboard = ({ employeesHook }) => {
  const { employees, getStats, isSupabaseConfigured, loading } = employeesHook;
  const stats = getStats();

  const recentEmployees = [...employees].slice(0, 5);

  return (
    <div className="container-fluid p-0">
      {/* Welcome Banner */}
      <div
        className="card border-0 mb-4 text-white overflow-hidden"
        style={{
          borderRadius: '20px',
          background: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)',
          boxShadow: '0 10px 25px -5px rgba(79, 70, 229, 0.4)',
        }}
      >
        <div className="card-body p-4 p-lg-5 position-relative">
          <div className="row align-items-center">
            <div className="col-lg-8">
              <span
                className="badge bg-white bg-opacity-25 text-white mb-2 px-3 py-2"
                style={{ borderRadius: '30px', fontSize: '0.8rem' }}
              >
                <i className={`bi ${isSupabaseConfigured ? 'bi-database-check' : 'bi-database-slash'} me-1`}></i>
                {isSupabaseConfigured ? 'Supabase Live Connected' : 'Local Demo Mode (Mock Storage)'}
              </span>
              <h2 className="fw-bold mb-2">Welcome to Admin Dashboard</h2>
              <p className="mb-3 text-white-50" style={{ maxWidth: '620px', fontSize: '0.95rem' }}>
                Monitor team performance, headcounts, salary expenses, and employee status from one central hub.
              </p>
              <div className="d-flex flex-wrap gap-2">
                <Link to="/employees" className="btn btn-light text-primary fw-semibold px-4 py-2" style={{ borderRadius: '10px' }}>
                  <i className="bi bi-people-fill me-2"></i> Manage Employees
                </Link>
                {!isSupabaseConfigured && (
                  <span
                    className="btn btn-outline-light px-3 py-2"
                    style={{ borderRadius: '10px', fontSize: '0.85rem' }}
                    title="Add your Supabase URL & Key in .env to sync with live DB"
                  >
                    <i className="bi bi-info-circle me-1"></i> Configure Supabase in .env
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Cards Grid */}
      <div className="row g-3 mb-4">
        <div className="col-sm-6 col-xl-3">
          <StatCard
            title="Total Employees"
            value={loading ? '...' : stats.total}
            icon="bi-people-fill"
            color="#4f46e5"
            change="+4.5%"
            changeType="up"
            subtitle="Registered members"
          />
        </div>
        <div className="col-sm-6 col-xl-3">
          <StatCard
            title="Active Workforce"
            value={loading ? '...' : stats.active}
            icon="bi-person-check-fill"
            color="#059669"
            change="+2.1%"
            changeType="up"
            subtitle={`${Math.round((stats.active / (stats.total || 1)) * 100)}% active rate`}
          />
        </div>
        <div className="col-sm-6 col-xl-3">
          <StatCard
            title="On Leave"
            value={loading ? '...' : stats.onLeave}
            icon="bi-clock-history"
            color="#f59e0b"
            change="-1.2%"
            changeType="down"
            subtitle="Currently on PTO"
          />
        </div>
        <div className="col-sm-6 col-xl-3">
          <StatCard
            title="Average Salary"
            value={loading ? '...' : `$${stats.avgSalary.toLocaleString()}`}
            icon="bi-wallet2"
            color="#0891b2"
            change="+3.8%"
            changeType="up"
            subtitle="Annual compensation"
          />
        </div>
      </div>

      {/* Main Content Row */}
      <div className="row g-4">
        {/* Recent Employees */}
        <div className="col-lg-8">
          <div className="card border-0 shadow-sm h-100" style={{ borderRadius: '16px' }}>
            <div className="card-header bg-transparent border-0 pt-4 px-4 pb-2 d-flex justify-content-between align-items-center">
              <div>
                <h5 className="fw-bold mb-0 text-dark">Recent Team Members</h5>
                <small className="text-muted">Latest additions to your organization</small>
              </div>
              <Link to="/employees" className="btn btn-sm btn-outline-primary" style={{ borderRadius: '8px' }}>
                View All <i className="bi bi-arrow-right ms-1"></i>
              </Link>
            </div>
            <div className="card-body p-0">
              <div className="table-responsive">
                <table className="table table-hover align-middle mb-0">
                  <thead style={{ background: '#f8fafc' }}>
                    <tr>
                      <th className="py-3 px-4 text-uppercase text-secondary" style={{ fontSize: '0.72rem' }}>
                        Member
                      </th>
                      <th className="py-3 text-uppercase text-secondary" style={{ fontSize: '0.72rem' }}>
                        Department
                      </th>
                      <th className="py-3 text-uppercase text-secondary" style={{ fontSize: '0.72rem' }}>
                        Designation
                      </th>
                      <th className="py-3 text-uppercase text-secondary" style={{ fontSize: '0.72rem' }}>
                        Status
                      </th>
                      <th className="py-3 px-4 text-end text-uppercase text-secondary" style={{ fontSize: '0.72rem' }}>
                        Salary
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentEmployees.length === 0 ? (
                      <tr>
                        <td colSpan="5" className="text-center py-5 text-muted">
                          <i className="bi bi-people d-block mb-2 text-secondary" style={{ fontSize: '2rem' }}></i>
                          <p className="mb-1 fw-medium">No team members registered yet</p>
                          <small className="text-secondary">Click "Manage Employees" above to add your first record</small>
                        </td>
                      </tr>
                    ) : (
                      recentEmployees.map((emp) => (
                        <tr key={emp.id}>
                          <td className="px-4 py-3">
                            <div className="d-flex align-items-center gap-2">
                              <div
                                className="rounded-circle d-flex align-items-center justify-content-center text-white fw-bold shadow-2xs"
                                style={{
                                  width: '36px',
                                  height: '36px',
                                  backgroundColor: emp.avatarColor || '#6366f1',
                                  fontSize: '0.8rem',
                                }}
                              >
                                {emp.avatar || emp.name?.substring(0, 2).toUpperCase()}
                              </div>
                              <div>
                                <div className="fw-semibold text-dark" style={{ fontSize: '0.875rem' }}>
                                  {emp.name}
                                </div>
                                <small className="text-muted">{emp.email}</small>
                              </div>
                            </div>
                          </td>
                          <td>
                            <span className="badge bg-light text-dark border">{emp.department}</span>
                          </td>
                          <td className="text-secondary" style={{ fontSize: '0.85rem' }}>
                            {emp.designation || emp.role}
                          </td>
                          <td>
                            <Badge status={emp.status} />
                          </td>
                          <td className="px-4 text-end fw-semibold text-dark" style={{ fontSize: '0.875rem' }}>
                            ${Number(emp.salary || 0).toLocaleString()}
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        {/* Department Breakdown & Integration Details */}
        <div className="col-lg-4">
          <div className="d-flex flex-column gap-4">
            {/* Department Breakdown */}
            <div className="card border-0 shadow-sm" style={{ borderRadius: '16px' }}>
              <div className="card-header bg-transparent border-0 pt-4 px-4 pb-0">
                <h5 className="fw-bold mb-1 text-dark">Department Distribution</h5>
                <small className="text-muted">Headcount per department</small>
              </div>
              <div className="card-body p-4">
                {Object.entries(stats.deptBreakdown).length === 0 ? (
                  <p className="text-muted text-center my-3">No departments yet</p>
                ) : (
                  Object.entries(stats.deptBreakdown).map(([dept, count]) => {
                    const percent = Math.round((count / (stats.total || 1)) * 100);
                    return (
                      <div key={dept} className="mb-3">
                        <div className="d-flex justify-content-between align-items-center mb-1">
                          <span className="fw-medium text-dark" style={{ fontSize: '0.85rem' }}>
                            {dept}
                          </span>
                          <span className="text-muted" style={{ fontSize: '0.8rem' }}>
                            {count} ({percent}%)
                          </span>
                        </div>
                        <div className="progress" style={{ height: '7px', borderRadius: '4px' }}>
                          <div
                            className="progress-bar"
                            role="progressbar"
                            style={{
                              width: `${percent}%`,
                              background: 'linear-gradient(90deg, #6366f1, #818cf8)',
                            }}
                          ></div>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>

            {/* Supabase Integration Card */}
            <div className="card border-0 shadow-sm" style={{ borderRadius: '16px', background: '#f8fafc' }}>
              <div className="card-body p-4">
                <div className="d-flex align-items-center gap-2 mb-2">
                  <div
                    className="rounded-3 d-flex align-items-center justify-content-center"
                    style={{ width: '32px', height: '32px', background: '#3ecf8e22', color: '#3ecf8e' }}
                  >
                    <i className="bi bi-hdd-network-fill"></i>
                  </div>
                  <h6 className="fw-bold mb-0 text-dark">Supabase Backend</h6>
                </div>
                <p className="text-muted mb-3" style={{ fontSize: '0.825rem' }}>
                  {isSupabaseConfigured
                    ? 'Connected to live Supabase Postgres instance via @supabase/supabase-js.'
                    : 'Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to .env to connect your database.'}
                </p>
                <div className="p-3 bg-white border rounded-3" style={{ fontSize: '0.78rem', color: '#475569' }}>
                  <div className="d-flex justify-content-between mb-1">
                    <span>Client:</span>
                    <strong className="text-success">@supabase/supabase-js</strong>
                  </div>
                  <div className="d-flex justify-content-between mb-1">
                    <span>Config status:</span>
                    <strong>{isSupabaseConfigured ? 'Configured' : 'Using Demo Mock'}</strong>
                  </div>
                  <div className="d-flex justify-content-between">
                    <span>Database Table:</span>
                    <code>employees</code>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

