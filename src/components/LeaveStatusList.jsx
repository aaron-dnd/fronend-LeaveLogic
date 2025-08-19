import React, { useState } from 'react';

const LeaveStatusList = ({ leaves, onEdit, onCancel }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [sortBy, setSortBy] = useState('submittedAt');
  const [sortOrder, setSortOrder] = useState('desc');

  const statusColors = {
    pending: { bg: '#fef3c7', text: '#92400e', icon: '⏱️' },
    approved: { bg: '#d1fae5', text: '#065f46', icon: '✅' },
    rejected: { bg: '#fee2e2', text: '#991b1b', icon: '❌' },
    cancelled: { bg: '#f3f4f6', text: '#374151', icon: '🚫' }
  };

  const filteredAndSortedLeaves = leaves
    .filter(leave => {
      const matchesSearch = leave.leaveType.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          leave.reason.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = statusFilter === 'all' || leave.status === statusFilter;
      return matchesSearch && matchesStatus;
    })
    .sort((a, b) => {
      let aVal, bVal;
      
      switch (sortBy) {
        case 'startDate':
          aVal = new Date(a.startDate);
          bVal = new Date(b.startDate);
          break;
        case 'days':
          aVal = a.days;
          bVal = b.days;
          break;
        case 'status':
          aVal = a.status;
          bVal = b.status;
          break;
        default:
          aVal = new Date(a.submittedAt);
          bVal = new Date(b.submittedAt);
      }
      
      if (sortOrder === 'asc') {
        return aVal > bVal ? 1 : -1;
      } else {
        return aVal < bVal ? 1 : -1;
      }
    });

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const formatDateTime = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getStatusBadge = (status) => {
    const config = statusColors[status];
    return (
      <span 
        className="status-badge"
        style={{ 
          backgroundColor: config.bg, 
          color: config.text,
          display: 'inline-flex',
          alignItems: 'center',
          gap: 'var(--spacing-xs)'
        }}
      >
        <span>{config.icon}</span>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    );
  };

  const canEdit = (leave) => {
    return leave.status === 'pending';
  };

  const canCancel = (leave) => {
    return leave.status === 'pending' || (leave.status === 'approved' && new Date(leave.startDate) > new Date());
  };

  return (
    <div>
      {/* Filters and Search */}
      <div className="card" style={{ marginBottom: 'var(--spacing-lg)' }}>
        <div className="card-body">
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
            gap: 'var(--spacing-md)',
            alignItems: 'end'
          }}>
            <div className="form-field">
              <label className="form-label">Search</label>
              <input
                type="text"
                className="form-input"
                placeholder="Search by type or reason..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <div className="form-field">
              <label className="form-label">Status</label>
              <select
                className="form-select"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="all">All Status</option>
                <option value="pending">Pending</option>
                <option value="approved">Approved</option>
                <option value="rejected">Rejected</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>

            <div className="form-field">
              <label className="form-label">Sort By</label>
              <select
                className="form-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="submittedAt">Date Submitted</option>
                <option value="startDate">Start Date</option>
                <option value="days">Duration</option>
                <option value="status">Status</option>
              </select>
            </div>

            <div className="form-field">
              <label className="form-label">Order</label>
              <select
                className="form-select"
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value)}
              >
                <option value="desc">Newest First</option>
                <option value="asc">Oldest First</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Leave List */}
      {filteredAndSortedLeaves.length === 0 ? (
        <div className="card">
          <div className="card-body">
            <div className="empty-state">
              <svg className="empty-state-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                <line x1="16" y1="2" x2="16" y2="6"></line>
                <line x1="8" y1="2" x2="8" y2="6"></line>
                <line x1="3" y1="10" x2="21" y2="10"></line>
              </svg>
              <div className="empty-state-text">
                {searchTerm || statusFilter !== 'all' ? 'No leaves match your filters' : 'No leave requests found'}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-md)' }}>
          {filteredAndSortedLeaves.map((leave) => (
            <div key={leave.id} className="card">
              <div className="card-body">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 'var(--spacing-md)' }}>
                  <div>
                    <h3 style={{ 
                      fontSize: '1.125rem', 
                      fontWeight: '600', 
                      marginBottom: 'var(--spacing-xs)',
                      color: 'var(--color-gray-900)'
                    }}>
                      {leave.leaveType.charAt(0).toUpperCase() + leave.leaveType.slice(1)} Leave
                    </h3>
                    <div style={{ fontSize: '0.875rem', color: 'var(--color-gray-600)' }}>
                      Submitted on {formatDateTime(leave.submittedAt)}
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-sm)' }}>
                    {getStatusBadge(leave.status)}
                  </div>
                </div>

                <div style={{ 
                  display: 'grid', 
                  gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
                  gap: 'var(--spacing-md)',
                  marginBottom: 'var(--spacing-md)'
                }}>
                  <div>
                    <div style={{ fontSize: '0.75rem', fontWeight: '600', color: 'var(--color-gray-500)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 'var(--spacing-xs)' }}>
                      Duration
                    </div>
                    <div style={{ fontSize: '0.875rem', color: 'var(--color-gray-900)' }}>
                      {formatDate(leave.startDate)} - {formatDate(leave.endDate)}
                      <span style={{ color: 'var(--color-gray-600)', marginLeft: 'var(--spacing-xs)' }}>
                        ({leave.days} {leave.days === 1 ? 'day' : 'days'})
                      </span>
                    </div>
                  </div>

                  {leave.emergencyContact && (
                    <div>
                      <div style={{ fontSize: '0.75rem', fontWeight: '600', color: 'var(--color-gray-500)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 'var(--spacing-xs)' }}>
                        Emergency Contact
                      </div>
                      <div style={{ fontSize: '0.875rem', color: 'var(--color-gray-900)' }}>
                        {leave.emergencyContact}
                      </div>
                    </div>
                  )}

                  {leave.approvedBy && (
                    <div>
                      <div style={{ fontSize: '0.75rem', fontWeight: '600', color: 'var(--color-gray-500)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 'var(--spacing-xs)' }}>
                        {leave.status === 'approved' ? 'Approved By' : 'Reviewed By'}
                      </div>
                      <div style={{ fontSize: '0.875rem', color: 'var(--color-gray-900)' }}>
                        {leave.approvedBy}
                      </div>
                    </div>
                  )}
                </div>

                <div style={{ marginBottom: 'var(--spacing-md)' }}>
                  <div style={{ fontSize: '0.75rem', fontWeight: '600', color: 'var(--color-gray-500)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 'var(--spacing-xs)' }}>
                    Reason
                  </div>
                  <p style={{ 
                    fontSize: '0.875rem', 
                    color: 'var(--color-gray-700)', 
                    backgroundColor: 'var(--color-gray-50)',
                    padding: 'var(--spacing-sm)',
                    borderRadius: 'var(--radius-md)',
                    margin: 0,
                    lineHeight: '1.5'
                  }}>
                    {leave.reason}
                  </p>
                </div>

                {leave.managerComments && (
                  <div style={{ marginBottom: 'var(--spacing-md)' }}>
                    <div style={{ fontSize: '0.75rem', fontWeight: '600', color: 'var(--color-gray-500)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 'var(--spacing-xs)' }}>
                      Manager Comments
                    </div>
                    <p style={{ 
                      fontSize: '0.875rem', 
                      color: 'var(--color-gray-700)', 
                      backgroundColor: leave.status === 'approved' ? 'var(--color-success-50)' : 'var(--color-error-50)',
                      padding: 'var(--spacing-sm)',
                      borderRadius: 'var(--radius-md)',
                      margin: 0,
                      lineHeight: '1.5'
                    }}>
                      {leave.managerComments}
                    </p>
                  </div>
                )}

                {/* Actions */}
                <div style={{ display: 'flex', gap: 'var(--spacing-sm)', justifyContent: 'flex-end' }}>
                  {canEdit(leave) && (
                    <button 
                      onClick={() => onEdit(leave)}
                      className="btn btn-secondary btn-sm"
                    >
                      Edit
                    </button>
                  )}
                  
                  {canCancel(leave) && (
                    <button 
                      onClick={() => onCancel(leave)}
                      className="btn btn-secondary btn-sm"
                      style={{ color: 'var(--color-error-600)' }}
                    >
                      Cancel
                    </button>
                  )}
                  
                  <button className="btn btn-secondary btn-sm">
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default LeaveStatusList;
