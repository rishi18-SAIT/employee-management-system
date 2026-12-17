import { useState, useMemo } from 'react';
import EmployeeTable from '../components/employees/EmployeeTable';
import EmployeeModal from '../components/employees/EmployeeModal';
import ConfirmModal from '../components/common/ConfirmModal';
import { departments } from '../data/mockData';

const Employees = ({ employeesHook }) => {
  const {
    employees,
    loading,
    error,
    isSupabaseConfigured,
    fetchEmployees,
    addEmployee,
    updateEmployee,
    deleteEmployee,
  } = employeesHook;

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState(null);
  const [deletingEmployee, setDeletingEmployee] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);

  const showToast = (msg, type = 'success') => {
    setToastMessage({ msg, type });
    setTimeout(() => setToastMessage(null), 4000);
  };

  // Status counts for quick pill filters
  const counts = useMemo(() => {
    const total = employees.length;
    const active = employees.filter((e) => e.status === 'Active').length;
    const inactive = employees.filter((e) => e.status === 'Inactive').length;
    const onLeave = employees.filter((e) => e.status === 'On Leave').length;
    return { total, active, inactive, onLeave };
  }, [employees]);

  // Unique departments from available list + employee records
  const allDepartments = useMemo(() => {
    const set = new Set([...departments, ...employees.map((e) => e.department).filter(Boolean)]);
    return Array.from(set).sort();
  }, [employees]);

  // Dynamic filtering by name search, department, and active/inactive status
  const filteredEmployees = useMemo(() => {
    return employees.filter((emp) => {
      // Search by employee name (also allows email / ID)
      const term = searchTerm.trim().toLowerCase();
      const matchesName =
        !term ||
        emp.name?.toLowerCase().includes(term) ||
        emp.email?.toLowerCase().includes(term) ||
        String(emp.id).toLowerCase() === term;

      // Filter by department
      const matchesDept = !selectedDepartment || emp.department === selectedDepartment;

      // Filter by active/inactive status
      const matchesStatus = !selectedStatus || emp.status === selectedStatus;

      return matchesName && matchesDept && matchesStatus;
    });
  }, [employees, searchTerm, selectedDepartment, selectedStatus]);

  // Reset all search and filter parameters
  const handleResetFilters = () => {
    setSearchTerm('');
    setSelectedDepartment('');
    setSelectedStatus('');
  };

  const handleOpenAddModal = () => {
    setEditingEmployee(null);
    setModalOpen(true);
  };

  const handleOpenEditModal = (emp) => {
    setEditingEmployee(emp);
    setModalOpen(true);
  };

  const handleSaveEmployee = async (formData) => {
    try {
      if (editingEmployee) {
        await updateEmployee(editingEmployee.id, formData);
        showToast(
          `Employee #${editingEmployee.id} (${formData.name}) updated successfully!`,
          'success'
        );
      } else {
        const created = await addEmployee(formData);
        showToast(
          `Employee #${created.id} (${created.name}) created successfully!`,
          'success'
        );
      }
      setModalOpen(false);
      setEditingEmployee(null);
    } catch (err) {
      showToast(err.message || 'Error saving employee to database', 'danger');
    }
  };

  const handleDeleteConfirm = async () => {
    if (!deletingEmployee) return;
    setIsDeleting(true);
    try {
      await deleteEmployee(deletingEmployee.id);
      showToast(
        `Employee #${deletingEmployee.id} (${deletingEmployee.name}) deleted permanently.`,
        'warning'
      );
      setDeletingEmployee(null);
    } catch (err) {
      showToast(err.message || 'Error deleting employee from database', 'danger');
    } finally {
      setIsDeleting(false);
    }
  };

  const hasActiveFilters = Boolean(searchTerm || selectedDepartment || selectedStatus);

  return (
    <div className="container-fluid p-0">
      {/* Toast Alert */}
      {toastMessage && (
        <div
          className={`alert alert-${toastMessage.type} alert-dismissible fade show shadow-sm d-flex align-items-center justify-content-between`}
          role="alert"
          style={{ borderRadius: '12px', borderLeft: '4px solid currentColor' }}
        >
          <div className="d-flex align-items-center gap-2">
            <i
              className={`bi ${toastMessage.type === 'danger'
                  ? 'bi-x-circle-fill'
                  : toastMessage.type === 'warning'
                    ? 'bi-exclamation-circle-fill'
                    : 'bi-check-circle-fill'
                }`}
            ></i>
            <span>{toastMessage.msg}</span>
          </div>
          <button
            type="button"
            className="btn-close"
            onClick={() => setToastMessage(null)}
            aria-label="Close"
          ></button>
        </div>
      )}

      {/* Global Notice Banner if table needs creation or DB notice */}
      {error && (
        <div
          className={`alert ${error.includes('table') || error.includes('schema')
              ? 'alert-warning border-warning'
              : 'alert-danger border-danger'
            } alert-dismissible fade show shadow-sm p-3 mb-4`}
          role="alert"
          style={{ borderRadius: '14px' }}
        >
          <div className="d-flex align-items-start gap-3">
            <i
              className={`bi ${error.includes('table') || error.includes('schema')
                  ? 'bi-database-exclamation'
                  : 'bi-exclamation-triangle-fill'
                } fs-4 text-${error.includes('table') || error.includes('schema') ? 'warning' : 'danger'}`}
            ></i>
            <div className="flex-grow-1">
              <h6 className="fw-bold mb-1 text-dark">
                {error.includes('table') || error.includes('schema')
                  ? 'Supabase Setup Required: Table "employees" Not Created'
                  : 'Database Notice'}
              </h6>
              <p className="mb-2 text-secondary" style={{ fontSize: '0.875rem' }}>
                {error}
              </p>
              {error.includes('table') || error.includes('schema') ? (
                <div className="d-flex flex-wrap gap-2 align-items-center">
                  <a
                    href="https://supabase.com/dashboard/project/cejkjhakuchmarajyhke/sql/new"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-sm btn-dark d-inline-flex align-items-center gap-1"
                    style={{ borderRadius: '8px', fontSize: '0.8rem' }}
                  >
                    <i className="bi bi-box-arrow-up-right"></i> Open Supabase SQL Editor
                  </a>
                  <button
                    type="button"
                    className="btn btn-sm btn-outline-secondary"
                    style={{ borderRadius: '8px', fontSize: '0.8rem' }}
                    onClick={() => fetchEmployees()}
                  >
                    <i className="bi bi-arrow-clockwise me-1"></i> Check Again
                  </button>
                  <span className="text-muted" style={{ fontSize: '0.78rem' }}>
                    (You can still add & edit employees locally right now!)
                  </span>
                </div>
              ) : null}
            </div>
            <button
              type="button"
              className="btn-close"
              onClick={() => employeesHook.setError && employeesHook.setError(null)}
              aria-label="Close"
            ></button>
          </div>
        </div>
      )}

      {/* Top Header Card */}
      <div className="card border-0 shadow-sm mb-4" style={{ borderRadius: '16px' }}>
        <div className="card-body p-4">
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 mb-3">
            <div>
              <div className="d-flex align-items-center gap-2 flex-wrap">
                <h4 className="fw-bold mb-0 text-dark">Employee Management</h4>
                <span className="badge bg-primary-subtle text-primary border border-primary-subtle rounded-pill px-3">
                  {employees.length} Total
                </span>
                {isSupabaseConfigured && (
                  <span className="badge bg-success-subtle text-success border border-success-subtle rounded-pill px-2">
                    <i className="bi bi-cloud-check-fill me-1"></i> Supabase Connected
                  </span>
                )}
              </div>
              <p className="text-muted mb-0 mt-1" style={{ fontSize: '0.875rem' }}>
                Search by name, filter by department or active/inactive status
              </p>
            </div>

            <div className="d-flex align-items-center gap-2">
              {isSupabaseConfigured && (
                <button
                  className="btn btn-outline-secondary d-flex align-items-center gap-2"
                  style={{ borderRadius: '10px' }}
                  onClick={fetchEmployees}
                  disabled={loading}
                  title="Reload from Supabase"
                >
                  <i className={`bi bi-arrow-clockwise ${loading ? 'spin' : ''}`}></i>
                  <span>Sync</span>
                </button>
              )}
              <button
                className="btn btn-primary d-flex align-items-center gap-2 px-3 py-2 shadow-sm"
                style={{
                  borderRadius: '10px',
                  background: 'linear-gradient(135deg, #6366f1, #7c3aed)',
                  border: 'none',
                  fontWeight: 500,
                }}
                onClick={handleOpenAddModal}
              >
                <i className="bi bi-person-plus-fill"></i>
                <span>Add Employee</span>
              </button>
            </div>
          </div>

          {/* Quick Status Pill Tabs (Active / Inactive / All) */}
          <div className="d-flex flex-wrap gap-2 mb-3">
            <button
              type="button"
              className={`btn btn-sm px-3 py-1 rounded-pill ${selectedStatus === '' ? 'btn-primary' : 'btn-outline-secondary'
                }`}
              onClick={() => setSelectedStatus('')}
            >
              All Statuses <span className="badge bg-light text-dark ms-1">{counts.total}</span>
            </button>
            <button
              type="button"
              className={`btn btn-sm px-3 py-1 rounded-pill ${selectedStatus === 'Active' ? 'btn-success' : 'btn-outline-success'
                }`}
              onClick={() => setSelectedStatus(selectedStatus === 'Active' ? '' : 'Active')}
            >
              <i className="bi bi-check-circle me-1"></i>
              Active <span className="badge bg-light text-dark ms-1">{counts.active}</span>
            </button>
            <button
              type="button"
              className={`btn btn-sm px-3 py-1 rounded-pill ${selectedStatus === 'Inactive' ? 'btn-danger' : 'btn-outline-danger'
                }`}
              onClick={() => setSelectedStatus(selectedStatus === 'Inactive' ? '' : 'Inactive')}
            >
              <i className="bi bi-x-circle me-1"></i>
              Inactive <span className="badge bg-light text-dark ms-1">{counts.inactive}</span>
            </button>
            <button
              type="button"
              className={`btn btn-sm px-3 py-1 rounded-pill ${selectedStatus === 'On Leave' ? 'btn-warning text-dark' : 'btn-outline-warning text-dark'
                }`}
              onClick={() => setSelectedStatus(selectedStatus === 'On Leave' ? '' : 'On Leave')}
            >
              <i className="bi bi-clock-history me-1"></i>
              On Leave <span className="badge bg-light text-dark ms-1">{counts.onLeave}</span>
            </button>
          </div>

          {/* Filters Row: Name Search + Department Filter + Status Dropdown */}
          <div className="row g-2 align-items-center">
            {/* Search by Name */}
            <div className="col-md-5 col-lg-5">
              <div className="input-group">
                <span className="input-group-text bg-light border-end-0" style={{ borderRadius: '10px 0 0 10px' }}>
                  <i className="bi bi-search text-muted"></i>
                </span>
                <input
                  type="text"
                  className="form-control bg-light border-start-0 border-end-0"
                  placeholder="Search by employee name..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  style={{ fontSize: '0.875rem' }}
                />
                {searchTerm && (
                  <button
                    type="button"
                    className="btn btn-light border border-start-0 text-muted"
                    onClick={() => setSearchTerm('')}
                    title="Clear search"
                  >
                    <i className="bi bi-x"></i>
                  </button>
                )}
                <span
                  className="input-group-text bg-light text-muted border-start-0"
                  style={{ borderRadius: '0 10px 10px 0', fontSize: '0.8rem' }}
                >
                  <i className="bi bi-person"></i>
                </span>
              </div>
            </div>

            {/* Department Filter */}
            <div className="col-sm-6 col-md-4 col-lg-4">
              <select
                className="form-select bg-light"
                value={selectedDepartment}
                onChange={(e) => setSelectedDepartment(e.target.value)}
                style={{ borderRadius: '10px', fontSize: '0.875rem' }}
              >
                <option value="">All Departments ({employees.length})</option>
                {allDepartments.map((dept) => {
                  const deptCount = employees.filter((e) => e.department === dept).length;
                  return (
                    <option key={dept} value={dept}>
                      {dept} ({deptCount})
                    </option>
                  );
                })}
              </select>
            </div>

            {/* Status Filter Dropdown */}
            <div className="col-sm-6 col-md-3 col-lg-3">
              <select
                className="form-select bg-light"
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                style={{ borderRadius: '10px', fontSize: '0.875rem' }}
              >
                <option value="">All Statuses</option>
                <option value="Active">Active ({counts.active})</option>
                <option value="Inactive">Inactive ({counts.inactive})</option>
                <option value="On Leave">On Leave ({counts.onLeave})</option>
              </select>
            </div>
          </div>

          {/* Active Filter Badges */}
          {hasActiveFilters && (
            <div className="d-flex align-items-center gap-2 flex-wrap mt-3 pt-2 border-top">
              <small className="text-secondary fw-semibold">Active Filters:</small>

              {searchTerm && (
                <span className="badge bg-light text-dark border d-inline-flex align-items-center gap-1 py-1 px-2" style={{ borderRadius: '20px' }}>
                  <span>Name: <strong>"{searchTerm}"</strong></span>
                  <button
                    type="button"
                    className="btn-close"
                    style={{ fontSize: '0.55rem' }}
                    onClick={() => setSearchTerm('')}
                    aria-label="Remove search filter"
                  ></button>
                </span>
              )}

              {selectedDepartment && (
                <span className="badge bg-light text-dark border d-inline-flex align-items-center gap-1 py-1 px-2" style={{ borderRadius: '20px' }}>
                  <span>Dept: <strong>{selectedDepartment}</strong></span>
                  <button
                    type="button"
                    className="btn-close"
                    style={{ fontSize: '0.55rem' }}
                    onClick={() => setSelectedDepartment('')}
                    aria-label="Remove department filter"
                  ></button>
                </span>
              )}

              {selectedStatus && (
                <span className="badge bg-light text-dark border d-inline-flex align-items-center gap-1 py-1 px-2" style={{ borderRadius: '20px' }}>
                  <span>Status: <strong>{selectedStatus}</strong></span>
                  <button
                    type="button"
                    className="btn-close"
                    style={{ fontSize: '0.55rem' }}
                    onClick={() => setSelectedStatus('')}
                    aria-label="Remove status filter"
                  ></button>
                </span>
              )}

              <button
                type="button"
                className="btn btn-link btn-sm text-decoration-none p-0 text-danger ms-auto"
                style={{ fontSize: '0.8rem' }}
                onClick={handleResetFilters}
              >
                <i className="bi bi-trash3 me-1"></i> Clear All
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Dynamic Employee Table */}
      <EmployeeTable
        filteredEmployees={filteredEmployees}
        totalCount={employees.length}
        onEdit={handleOpenEditModal}
        onDelete={(emp) => setDeletingEmployee(emp)}
        onResetFilters={handleResetFilters}
        searchTerm={searchTerm}
        selectedDepartment={selectedDepartment}
        selectedStatus={selectedStatus}
      />

      {/* Add / Edit Modal */}
      <EmployeeModal
        show={modalOpen}
        onClose={() => {
          setModalOpen(false);
          setEditingEmployee(null);
        }}
        onSave={handleSaveEmployee}
        employee={editingEmployee}
      />

      {/* Delete Confirmation Dialog */}
      <ConfirmModal
        show={Boolean(deletingEmployee)}
        title="Confirm Employee Deletion"
        message={`Are you sure you want to permanently delete Employee #${deletingEmployee?.id} (${deletingEmployee?.name})?`}
        employee={deletingEmployee}
        confirmText="Yes, Delete Record"
        danger={true}
        isProcessing={isDeleting}
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeletingEmployee(null)}
      />
    </div>
  );
};

export default Employees;
