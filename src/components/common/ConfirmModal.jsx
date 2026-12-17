import { useEffect } from 'react';

const ConfirmModal = ({
  show,
  title = 'Delete Employee',
  message,
  employee = null,
  onConfirm,
  onCancel,
  confirmText = 'Yes, Delete Record',
  danger = true,
  isProcessing = false,
}) => {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!show) return;
      if (e.key === 'Escape') onCancel();
    };

    if (show) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [show, onCancel]);

  if (!show) return null;

  return (
    <>
      <div
        style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(15, 23, 42, 0.65)',
          backdropFilter: 'blur(3px)',
          zIndex: 1055,
        }}
        onClick={isProcessing ? undefined : onCancel}
      />
      <div
        style={{
          position: 'fixed',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1056,
          padding: '16px',
        }}
      >
        <div
          className="bg-white rounded-4 shadow-xl border-0 p-4"
          style={{ width: '100%', maxWidth: '440px', animation: 'fadeInScale 0.2s ease-out' }}
        >
          {/* Header Icon */}
          <div className="text-center mb-3">
            <div
              className="d-inline-flex align-items-center justify-content-center rounded-circle mb-3 shadow-sm"
              style={{
                width: '64px',
                height: '64px',
                background: danger ? '#fee2e2' : '#e0e7ff',
                color: danger ? '#ef4444' : '#4f46e5',
              }}
            >
              <i className={`bi ${danger ? 'bi-trash3-fill' : 'bi-exclamation-triangle-fill'}`} style={{ fontSize: '1.75rem' }}></i>
            </div>
            <h5 className="fw-bold mb-1 text-dark">{title}</h5>
            <p className="text-secondary mb-0" style={{ fontSize: '0.875rem' }}>
              {message || 'Are you sure you want to proceed? This action cannot be reversed.'}
            </p>
          </div>

          {/* Employee Preview Card if provided */}
          {employee && (
            <div
              className="p-3 mb-4 rounded-3 border bg-light d-flex align-items-center gap-3"
              style={{ borderColor: '#e2e8f0' }}
            >
              <div
                className="rounded-circle d-flex align-items-center justify-content-center text-white fw-bold shadow-sm"
                style={{
                  width: '42px',
                  height: '42px',
                  backgroundColor: employee.avatarColor || '#ef4444',
                  fontSize: '0.85rem',
                  flexShrink: 0,
                }}
              >
                {employee.avatar || employee.name?.substring(0, 2).toUpperCase() || 'EM'}
              </div>
              <div className="flex-grow-1 overflow-hidden">
                <div className="d-flex align-items-center gap-2">
                  <span className="fw-bold text-dark text-truncate" style={{ fontSize: '0.9rem' }}>
                    {employee.name}
                  </span>
                  <span className="badge bg-secondary-subtle text-secondary border px-2 py-0" style={{ fontSize: '0.7rem' }}>
                    ID #{employee.id}
                  </span>
                </div>
                <div className="text-muted text-truncate" style={{ fontSize: '0.8rem' }}>
                  {employee.email}
                </div>
                <div className="text-secondary" style={{ fontSize: '0.75rem' }}>
                  {employee.department} • {employee.designation || employee.role}
                </div>
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="d-flex gap-2">
            <button
              type="button"
              className="btn btn-light flex-grow-1 border fw-semibold py-2"
              onClick={onCancel}
              disabled={isProcessing}
              style={{ borderRadius: '10px' }}
            >
              Cancel
            </button>
            <button
              type="button"
              className="btn flex-grow-1 fw-semibold py-2 text-white"
              onClick={onConfirm}
              disabled={isProcessing}
              style={{
                background: danger ? '#dc2626' : '#4f46e5',
                border: 'none',
                borderRadius: '10px',
              }}
            >
              {isProcessing ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                  Deleting...
                </>
              ) : (
                <>
                  <i className="bi bi-trash3 me-1"></i>
                  {confirmText}
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default ConfirmModal;
