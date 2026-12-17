import { useState, useEffect } from 'react';
import { departments, designations, statuses } from '../../data/mockData';

const defaultForm = {
  name: '',
  email: '',
  phone: '',
  department: '',
  designation: '',
  salary: '',
  status: 'Active',
  joinDate: '',
};

const EmployeeModal = ({ show, onClose, onSave, employee }) => {
  const [form, setForm] = useState(defaultForm);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (show) {
      document.body.style.overflow = 'hidden';
      if (employee) {
        setForm({
          name: employee.name || '',
          email: employee.email || '',
          phone: employee.phone || '',
          department: employee.department || '',
          designation: employee.designation || employee.role || '',
          salary: employee.salary !== undefined && employee.salary !== null ? String(employee.salary) : '',
          status: employee.status || 'Active',
          joinDate: employee.joinDate || new Date().toISOString().split('T')[0],
        });
      } else {
        setForm({
          ...defaultForm,
          joinDate: new Date().toISOString().split('T')[0],
        });
      }
      setErrors({});
      setServerError(null);
      setIsSubmitting(false);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [show, employee]);

  const validate = () => {
    const errs = {};
    const trimmedName = form.name.trim();
    const trimmedEmail = form.email.trim();

    if (!trimmedName) {
      errs.name = 'Full Name is required';
    } else if (trimmedName.length < 2) {
      errs.name = 'Full Name must be at least 2 characters long';
    }

    if (!trimmedEmail) {
      errs.email = 'Email address is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      errs.email = 'Please enter a valid email address (e.g. name@domain.com)';
    }

    if (form.phone && form.phone.trim()) {
      const cleanPhone = form.phone.replace(/[\s\-()+]/g, '');
      if (cleanPhone.length < 7) {
        errs.phone = 'Phone number must contain at least 7 digits';
      }
    }

    if (!form.department) {
      errs.department = 'Department is required';
    }

    if (!form.designation.trim()) {
      errs.designation = 'Designation is required';
    }

    if (form.salary === '' || form.salary === null || form.salary === undefined) {
      errs.salary = 'Salary is required';
    } else if (isNaN(Number(form.salary)) || Number(form.salary) <= 0) {
      errs.salary = 'Salary must be a positive number greater than 0';
    }

    return errs;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (serverError) {
      setServerError(null);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    setServerError(null);
    try {
      await onSave({
        ...form,
        name: form.name.trim(),
        email: form.email.trim(),
        role: form.designation.trim(),
        salary: Number(form.salary),
      });
    } catch (err) {
      setServerError(err.message || 'Failed to save employee record');
      if (err.message && err.message.toLowerCase().includes('email')) {
        setErrors((prev) => ({ ...prev, email: 'This email is already in use' }));
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!show) return null;

  return (
    <>
      <div
        style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(15, 23, 42, 0.65)',
          backdropFilter: 'blur(3px)',
          zIndex: 1050,
        }}
        onClick={isSubmitting ? undefined : onClose}
      />
      <div
        style={{
          position: 'fixed',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1051,
          padding: '16px',
        }}
      >
        <div
          className="bg-white rounded-4 shadow-xl border-0"
          style={{ width: '100%', maxWidth: '620px', maxHeight: '90vh', overflowY: 'auto' }}
        >
          {/* Modal Header */}
          <div
            className="d-flex align-items-center justify-content-between px-4 py-3 bg-light"
            style={{ borderBottom: '1px solid #e2e8f0', borderRadius: '16px 16px 0 0' }}
          >
            <div className="d-flex align-items-center gap-3">
              <div
                className="d-flex align-items-center justify-content-center rounded-3 text-white shadow-sm"
                style={{
                  width: '40px',
                  height: '40px',
                  background: employee
                    ? 'linear-gradient(135deg, #0284c7, #2563eb)'
                    : 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                }}
              >
                <i className={`bi ${employee ? 'bi-pencil-square' : 'bi-person-plus-fill'}`} style={{ fontSize: '1.15rem' }}></i>
              </div>
              <div>
                <div className="d-flex align-items-center gap-2">
                  <h5 className="mb-0 fw-bold text-dark" style={{ fontSize: '1.05rem' }}>
                    {employee ? 'Edit Employee Information' : 'Add New Employee'}
                  </h5>
                  {employee && (
                    <span className="badge bg-primary text-white font-monospace" style={{ fontSize: '0.75rem', borderRadius: '6px' }}>
                      ID #{employee.id}
                    </span>
                  )}
                </div>
                <small className="text-secondary">
                  {employee
                    ? `Updating record for Employee #${employee.id}`
                    : 'Complete the form to create a new employee'}
                </small>
              </div>
            </div>
            <button
              type="button"
              className="btn btn-sm btn-light border-0 rounded-circle d-flex align-items-center justify-content-center"
              onClick={onClose}
              disabled={isSubmitting}
              style={{ width: '32px', height: '32px', color: '#64748b' }}
              aria-label="Close"
            >
              <i className="bi bi-x-lg"></i>
            </button>
          </div>

          {/* Modal Form */}
          <form onSubmit={handleSubmit} className="p-4">
            {/* Server Error Alert inside Modal */}
            {serverError && (
              <div className="alert alert-danger py-2 px-3 mb-3 d-flex align-items-center gap-2" style={{ borderRadius: '10px', fontSize: '0.85rem' }}>
                <i className="bi bi-exclamation-octagon-fill text-danger"></i>
                <div className="flex-grow-1">{serverError}</div>
              </div>
            )}

            {employee && (
              <div className="alert alert-info py-2 px-3 mb-3 d-flex align-items-center justify-content-between" style={{ borderRadius: '10px', fontSize: '0.85rem' }}>
                <div>
                  <i className="bi bi-info-circle me-1"></i>
                  Editing Record: <strong>{employee.name}</strong>
                </div>
                <span className="badge bg-white text-primary border font-monospace">ID: {employee.id}</span>
              </div>
            )}

            <div className="row g-3">
              {/* Full Name */}
              <div className="col-12">
                <label className="form-label fw-semibold text-dark" style={{ fontSize: '0.85rem' }}>
                  Full Name <span className="text-danger">*</span>
                </label>
                <div className="input-group">
                  <span className="input-group-text bg-light text-muted border-end-0" style={{ borderRadius: '10px 0 0 10px' }}>
                    <i className="bi bi-person"></i>
                  </span>
                  <input
                    type="text"
                    name="name"
                    disabled={isSubmitting}
                    className={`form-control bg-light ${errors.name ? 'is-invalid border-danger' : 'border-start-0'}`}
                    placeholder="e.g. Alexander Pierce"
                    value={form.name}
                    onChange={handleChange}
                    style={{ borderRadius: '0 10px 10px 0', fontSize: '0.9rem' }}
                  />
                  {errors.name && <div className="invalid-feedback d-block">{errors.name}</div>}
                </div>
              </div>

              {/* Email */}
              <div className="col-md-6">
                <label className="form-label fw-semibold text-dark" style={{ fontSize: '0.85rem' }}>
                  Email Address <span className="text-danger">*</span>
                </label>
                <div className="input-group">
                  <span className="input-group-text bg-light text-muted border-end-0" style={{ borderRadius: '10px 0 0 10px' }}>
                    <i className="bi bi-envelope"></i>
                  </span>
                  <input
                    type="email"
                    name="email"
                    disabled={isSubmitting}
                    className={`form-control bg-light ${errors.email ? 'is-invalid border-danger' : 'border-start-0'}`}
                    placeholder="alex@company.com"
                    value={form.email}
                    onChange={handleChange}
                    style={{ borderRadius: '0 10px 10px 0', fontSize: '0.9rem' }}
                  />
                  {errors.email && <div className="invalid-feedback d-block">{errors.email}</div>}
                </div>
              </div>

              {/* Phone */}
              <div className="col-md-6">
                <label className="form-label fw-semibold text-dark" style={{ fontSize: '0.85rem' }}>
                  Phone Number
                </label>
                <div className="input-group">
                  <span className="input-group-text bg-light text-muted border-end-0" style={{ borderRadius: '10px 0 0 10px' }}>
                    <i className="bi bi-telephone"></i>
                  </span>
                  <input
                    type="tel"
                    name="phone"
                    disabled={isSubmitting}
                    className={`form-control bg-light ${errors.phone ? 'is-invalid border-danger' : 'border-start-0'}`}
                    placeholder="+1 (555) 019-2834"
                    value={form.phone}
                    onChange={handleChange}
                    style={{ borderRadius: '0 10px 10px 0', fontSize: '0.9rem' }}
                  />
                  {errors.phone && <div className="invalid-feedback d-block">{errors.phone}</div>}
                </div>
              </div>

              {/* Department */}
              <div className="col-md-6">
                <label className="form-label fw-semibold text-dark" style={{ fontSize: '0.85rem' }}>
                  Department <span className="text-danger">*</span>
                </label>
                <div className="input-group">
                  <span className="input-group-text bg-light text-muted border-end-0" style={{ borderRadius: '10px 0 0 10px' }}>
                    <i className="bi bi-building"></i>
                  </span>
                  <select
                    name="department"
                    disabled={isSubmitting}
                    className={`form-select bg-light ${errors.department ? 'is-invalid border-danger' : 'border-start-0'}`}
                    value={form.department}
                    onChange={handleChange}
                    style={{ borderRadius: '0 10px 10px 0', fontSize: '0.9rem' }}
                  >
                    <option value="">Select Department</option>
                    {departments.map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                  {errors.department && <div className="invalid-feedback d-block">{errors.department}</div>}
                </div>
              </div>

              {/* Designation */}
              <div className="col-md-6">
                <label className="form-label fw-semibold text-dark" style={{ fontSize: '0.85rem' }}>
                  Designation <span className="text-danger">*</span>
                </label>
                <div className="input-group">
                  <span className="input-group-text bg-light text-muted border-end-0" style={{ borderRadius: '10px 0 0 10px' }}>
                    <i className="bi bi-award"></i>
                  </span>
                  <input
                    type="text"
                    name="designation"
                    list="designationOptions"
                    disabled={isSubmitting}
                    className={`form-control bg-light ${errors.designation ? 'is-invalid border-danger' : 'border-start-0'}`}
                    placeholder="e.g. Senior Software Engineer"
                    value={form.designation}
                    onChange={handleChange}
                    style={{ borderRadius: '0 10px 10px 0', fontSize: '0.9rem' }}
                  />
                  <datalist id="designationOptions">
                    {designations.map((desig) => (
                      <option key={desig} value={desig} />
                    ))}
                  </datalist>
                  {errors.designation && <div className="invalid-feedback d-block">{errors.designation}</div>}
                </div>
              </div>

              {/* Salary */}
              <div className="col-md-6">
                <label className="form-label fw-semibold text-dark" style={{ fontSize: '0.85rem' }}>
                  Salary (USD) <span className="text-danger">*</span>
                </label>
                <div className="input-group">
                  <span className="input-group-text bg-light text-muted border-end-0" style={{ borderRadius: '10px 0 0 10px' }}>
                    $
                  </span>
                  <input
                    type="number"
                    name="salary"
                    min="1"
                    step="500"
                    disabled={isSubmitting}
                    className={`form-control bg-light ${errors.salary ? 'is-invalid border-danger' : 'border-start-0'}`}
                    placeholder="75000"
                    value={form.salary}
                    onChange={handleChange}
                    style={{ borderRadius: '0 10px 10px 0', fontSize: '0.9rem' }}
                  />
                  {errors.salary && <div className="invalid-feedback d-block">{errors.salary}</div>}
                </div>
              </div>

              {/* Status */}
              <div className="col-md-6">
                <label className="form-label fw-semibold text-dark" style={{ fontSize: '0.85rem' }}>
                  Status <span className="text-danger">*</span>
                </label>
                <div className="input-group">
                  <span className="input-group-text bg-light text-muted border-end-0" style={{ borderRadius: '10px 0 0 10px' }}>
                    <i className="bi bi-toggle-on"></i>
                  </span>
                  <select
                    name="status"
                    disabled={isSubmitting}
                    className="form-select bg-light border-start-0"
                    value={form.status}
                    onChange={handleChange}
                    style={{ borderRadius: '0 10px 10px 0', fontSize: '0.9rem' }}
                  >
                    {statuses.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Modal Actions */}
            <div className="d-flex gap-2 mt-4 pt-2">
              <button
                type="button"
                className="btn btn-light flex-grow-1 border fw-semibold py-2"
                onClick={onClose}
                disabled={isSubmitting}
                style={{ borderRadius: '10px' }}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="btn btn-primary flex-grow-1 fw-semibold py-2 text-white"
                disabled={isSubmitting}
                style={{
                  background: employee
                    ? 'linear-gradient(135deg, #0284c7, #2563eb)'
                    : 'linear-gradient(135deg, #6366f1, #7c3aed)',
                  border: 'none',
                  borderRadius: '10px',
                }}
              >
                {isSubmitting ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                    Saving...
                  </>
                ) : (
                  <>
                    <i className={`bi ${employee ? 'bi-check2-circle' : 'bi-plus-circle'} me-2`}></i>
                    {employee ? 'Save Changes' : 'Create Employee'}
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default EmployeeModal;
