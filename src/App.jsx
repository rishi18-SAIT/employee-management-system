import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Dashboard from './pages/Dashboard';
import Employees from './pages/Employees';
import { useEmployees } from './hooks/useEmployees';

const PlaceholderPage = ({ title, icon, description }) => (
  <div className="card border-0 shadow-sm text-center p-5" style={{ borderRadius: '16px' }}>
    <div className="py-5">
      <div
        className="d-inline-flex align-items-center justify-content-center rounded-circle mb-3"
        style={{ width: '80px', height: '80px', background: '#ede9fe', color: '#6366f1' }}
      >
        <i className={`bi ${icon}`} style={{ fontSize: '2.5rem' }}></i>
      </div>
      <h3 className="fw-bold mb-2">{title}</h3>
      <p className="text-muted mb-4" style={{ maxWidth: '420px', margin: '0 auto' }}>
        {description}
      </p>
      <span className="badge bg-light text-secondary border px-3 py-2 rounded-pill">
        Under Development • Coming Soon
      </span>
    </div>
  </div>
);

function App() {
  const employeesHook = useEmployees();

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard employeesHook={employeesHook} />} />
          <Route path="employees" element={<Employees employeesHook={employeesHook} />} />
          <Route
            path="departments"
            element={
              <PlaceholderPage
                title="Department Management"
                icon="bi-building"
                description="Manage organizational units, department heads, and team structures."
              />
            }
          />
          <Route
            path="payroll"
            element={
              <PlaceholderPage
                title="Payroll & Compensation"
                icon="bi-cash-coin"
                description="Run monthly payrolls, view employee benefits, bonuses, and salary tax slips."
              />
            }
          />
          <Route
            path="reports"
            element={
              <PlaceholderPage
                title="Analytics & Reports"
                icon="bi-bar-chart-line-fill"
                description="Generate comprehensive retention, compensation, and performance reports."
              />
            }
          />
          <Route
            path="settings"
            element={
              <PlaceholderPage
                title="System Settings"
                icon="bi-gear-fill"
                description="Configure portal roles, Supabase backend integrations, and notification preferences."
              />
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
