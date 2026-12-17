import Badge from '../common/Badge';

const EmployeeTable = ({
  filteredEmployees,
  totalCount,
  onEdit,
  onDelete,
  onResetFilters,
  searchTerm,
  selectedDepartment,
  selectedStatus,
}) => {
  const isFiltered = Boolean(searchTerm || selectedDepartment || selectedStatus);

  return (
    <div className="card border-0 shadow-sm" style={{ borderRadius: '16px', overflow: 'hidden' }}>
      <div className="table-responsive">
        <table className="table table-hover align-middle mb-0">
          <thead style={{ background: '#f8fafc', borderBottom: '1px solid #e2e8f0' }}>
            <tr>
              <th className="py-3 px-3 text-uppercase text-secondary text-center" style={{ fontSize: '0.75rem', fontWeight: 700, width: '60px' }}>
                ID
              </th>
              <th className="py-3 px-3 text-uppercase text-secondary" style={{ fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.04em' }}>
                Employee Name & Email
              </th>
              <th className="py-3 text-uppercase text-secondary" style={{ fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.04em' }}>
                Phone
              </th>
              <th className="py-3 text-uppercase text-secondary" style={{ fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.04em' }}>
                Department
              </th>
              <th className="py-3 text-uppercase text-secondary" style={{ fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.04em' }}>
                Designation
              </th>
              <th className="py-3 text-uppercase text-secondary" style={{ fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.04em' }}>
                Salary (USD)
              </th>
              <th className="py-3 text-uppercase text-secondary" style={{ fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.04em' }}>
                Status
              </th>
              <th className="py-3 px-4 text-end text-uppercase text-secondary" style={{ fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.04em' }}>
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {filteredEmployees.length === 0 ? (
              <tr>
                <td colSpan="8" className="text-center py-5">
                  <div className="d-flex flex-column align-items-center my-4">
                    <div
                      className="rounded-circle d-flex align-items-center justify-content-center mb-3 shadow-2xs"
                      style={{ width: '60px', height: '60px', background: '#f1f5f9', color: '#94a3b8' }}
                    >
                      <i className="bi bi-search" style={{ fontSize: '1.75rem' }}></i>
                    </div>
                    <h5 className="fw-semibold text-dark mb-1">No matching employees</h5>
                    <p className="text-muted mb-3" style={{ maxWidth: '420px', fontSize: '0.875rem' }}>
                      {isFiltered
                        ? 'No employee records match your current search and filter combination.'
                        : 'No employees found in the directory. Click "Add Employee" to create your first record.'}
                    </p>
                    {isFiltered && onResetFilters && (
                      <button
                        type="button"
                        className="btn btn-outline-primary btn-sm px-3 py-2 fw-medium"
                        style={{ borderRadius: '8px' }}
                        onClick={onResetFilters}
                      >
                        <i className="bi bi-x-circle me-1"></i> Clear Search & Filters
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ) : (
              filteredEmployees.map((emp) => {
                const designation = emp.designation || emp.role || 'Unassigned';
                return (
                  <tr key={emp.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                    {/* ID */}
                    <td className="px-3 text-center">
                      <span className="badge bg-light text-secondary border font-monospace" style={{ fontSize: '0.75rem' }}>
                        #{emp.id}
                      </span>
                    </td>

                    {/* Full Name & Email */}
                    <td className="px-3 py-3">
                      <div className="d-flex align-items-center gap-3">
                        <div
                          className="rounded-circle d-flex align-items-center justify-content-center text-white fw-bold shadow-sm"
                          style={{
                            width: '40px',
                            height: '40px',
                            backgroundColor: emp.avatarColor || '#6366f1',
                            fontSize: '0.85rem',
                            flexShrink: 0,
                          }}
                        >
                          {emp.avatar || emp.name?.substring(0, 2).toUpperCase() || 'EM'}
                        </div>
                        <div>
                          <div className="fw-semibold text-dark" style={{ fontSize: '0.92rem' }}>
                            {emp.name}
                          </div>
                          <div className="text-muted" style={{ fontSize: '0.8rem' }}>
                            {emp.email}
                          </div>
                        </div>
                      </div>
                    </td>

                    {/* Phone */}
                    <td>
                      <span className="text-dark" style={{ fontSize: '0.85rem' }}>
                        {emp.phone ? (
                          <span>
                            <i className="bi bi-telephone text-muted me-1"></i>
                            {emp.phone}
                          </span>
                        ) : (
                          <span className="text-muted">—</span>
                        )}
                      </span>
                    </td>

                    {/* Department */}
                    <td>
                      <span
                        className="badge bg-light text-dark border px-2 py-1"
                        style={{ borderRadius: '6px', fontSize: '0.8rem', fontWeight: 500 }}
                      >
                        {emp.department}
                      </span>
                    </td>

                    {/* Designation */}
                    <td>
                      <span className="fw-medium text-dark" style={{ fontSize: '0.875rem' }}>
                        {designation}
                      </span>
                    </td>

                    {/* Salary */}
                    <td>
                      <span className="fw-bold text-dark" style={{ fontSize: '0.875rem' }}>
                        ${Number(emp.salary || 0).toLocaleString()}
                      </span>
                    </td>

                    {/* Status */}
                    <td>
                      <Badge status={emp.status} />
                    </td>

                    {/* Actions */}
                    <td className="px-4 text-end">
                      <div className="d-inline-flex gap-2">
                        <button
                          className="btn btn-sm btn-outline-primary d-inline-flex align-items-center justify-content-center"
                          style={{ width: '34px', height: '34px', borderRadius: '8px' }}
                          title={`Edit Employee #${emp.id}`}
                          onClick={() => onEdit(emp)}
                        >
                          <i className="bi bi-pencil-square"></i>
                        </button>
                        <button
                          className="btn btn-sm btn-outline-danger d-inline-flex align-items-center justify-content-center"
                          style={{ width: '34px', height: '34px', borderRadius: '8px' }}
                          title={`Delete Employee #${emp.id}`}
                          onClick={() => onDelete(emp)}
                        >
                          <i className="bi bi-trash3"></i>
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Table Footer */}
      <div className="px-4 py-3 bg-light border-top d-flex flex-wrap justify-content-between align-items-center gap-2">
        <small className="text-muted">
          Showing <strong>{filteredEmployees.length}</strong> of <strong>{totalCount}</strong> total employees
          {isFiltered && ` (Filtered)`}
        </small>
        {isFiltered && onResetFilters && (
          <button
            type="button"
            className="btn btn-link btn-sm text-decoration-none p-0 text-primary"
            onClick={onResetFilters}
          >
            Reset Filters
          </button>
        )}
      </div>
    </div>
  );
};

export default EmployeeTable;


// Nothing to see here


//I'm able to see everything and it's working fine

// Kuch message karna comment me 

// Okay


// I want developer 2 to handle this project 
// Everything is fine
