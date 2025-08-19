import React, { useState, useEffect } from 'react';

const Approvals = ({ user }) => {
  const [pendingRequests, setPendingRequests] = useState([]);
  const [approvalHistory, setApprovalHistory] = useState([]);
  const [activeTab, setActiveTab] = useState('pending');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [showApprovalModal, setShowApprovalModal] = useState(false);
  const [approvalData, setApprovalData] = useState({
    action: '',
    comments: ''
  });
  const [loading, setLoading] = useState(false);

  // Mock data - in real app, this would come from API
  useEffect(() => {
    const mockPendingRequests = [
      {
        id: 1,
        employeeName: 'John Doe',
        employeeId: 'EMP001',
        department: 'Engineering',
        leaveType: 'annual',
        startDate: '2025-03-25',
        endDate: '2025-03-27',
        days: 3,
        reason: 'Family vacation planned for spring break. Will complete all pending tasks before leaving.',
        submittedAt: '2025-03-20T09:30:00Z',
        emergencyContact: '+1-555-0123',
        handoverNotes: 'All critical tasks documented and shared with team. Code reviews completed.',
        urgency: 'medium'
      },
      {
        id: 2,
        employeeName: 'Sarah Wilson',
        employeeId: 'EMP002',
        department: 'Marketing',
        leaveType: 'sick',
        startDate: '2025-03-22',
        endDate: '2025-03-24',
        days: 3,
        reason: 'Experiencing flu symptoms and need time to recover to avoid spreading to colleagues.',
        submittedAt: '2025-03-21T14:15:00Z',
        emergencyContact: '+1-555-0124',
        handoverNotes: 'Campaign materials ready for review. Meeting notes shared with team.',
        urgency: 'high',
        attachments: ['medical_certificate.pdf']
      },
      {
        id: 3,
        employeeName: 'Mike Chen',
        employeeId: 'EMP003',
        department: 'Engineering',
        leaveType: 'personal',
        startDate: '2025-04-01',
        endDate: '2025-04-03',
        days: 3,
        reason: 'Need to attend a family wedding out of state. Important family commitment.',
        submittedAt: '2025-03-19T11:00:00Z',
        emergencyContact: '+1-555-0125',
        handoverNotes: 'Sprint planning completed. All user stories estimated and assigned.',
        urgency: 'low'
      }
    ];

    const mockApprovalHistory = [
      {
        id: 4,
        employeeName: 'Lisa Park',
        employeeId: 'EMP004',
        department: 'Design',
        leaveType: 'annual',
        startDate: '2025-03-10',
        endDate: '2025-03-14',
        days: 5,
        reason: 'Annual vacation to spend time with family.',
        status: 'approved',
        approvedAt: '2025-03-05T10:30:00Z',
        managerComments: 'Approved. Enjoy your vacation!',
        submittedAt: '2025-03-01T15:20:00Z'
      },
      {
        id: 5,
        employeeName: 'David Kim',
        employeeId: 'EMP005',
        department: 'Engineering',
        leaveType: 'sick',
        startDate: '2025-02-28',
        endDate: '2025-03-01',
        days: 2,
        reason: 'Food poisoning, need time to recover.',
        status: 'approved',
        approvedAt: '2025-02-27T16:45:00Z',
        managerComments: 'Take care and get well soon.',
        submittedAt: '2025-02-27T14:30:00Z'
      },
      {
        id: 6,
        employeeName: 'Emma Rodriguez',
        employeeId: 'EMP006',
        department: 'Marketing',
        leaveType: 'personal',
        startDate: '2025-02-20',
        endDate: '2025-02-25',
        days: 6,
        reason: 'Extended personal trip during busy campaign season.',
        status: 'rejected',
        approvedAt: '2025-02-15T11:20:00Z',
        managerComments: 'Unfortunately, this conflicts with our major campaign launch. Please consider rescheduling.',
        submittedAt: '2025-02-10T13:00:00Z'
      }
    ];

    setPendingRequests(mockPendingRequests);
    setApprovalHistory(mockApprovalHistory);
  }, []);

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

  const getUrgencyColor = (urgency) => {
    switch (urgency) {
      case 'high':
        return { bg: '#fee2e2', text: '#991b1b' };
      case 'medium':
        return { bg: '#fef3c7', text: '#92400e' };
      case 'low':
        return { bg: '#d1fae5', text: '#065f46' };
      default:
        return { bg: '#f3f4f6', text: '#374151' };
    }
  };

  const getLeaveTypeIcon = (type) => {
    const icons = {
      annual: '🏖️',
      sick: '🏥',
      personal: '👤',
      maternity: '👶',
      paternity: '👨‍👶',
      emergency: '🚨',
      bereavement: '💐',
      study: '📚'
    };
    return icons[type] || '📅';
  };

  const handleApprovalAction = (request, action) => {
    setSelectedRequest(request);
    setApprovalData({ action, comments: '' });
    setShowApprovalModal(true);
  };

  const handleApprovalSubmit = async () => {
    setLoading(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const updatedRequest = {
        ...selectedRequest,
        status: approvalData.action,
        approvedAt: new Date().toISOString(),
        managerComments: approvalData.comments
      };

      // Move from pending to history
      setPendingRequests(prev => prev.filter(req => req.id !== selectedRequest.id));
      setApprovalHistory(prev => [updatedRequest, ...prev]);
      
      setShowApprovalModal(false);
      setSelectedRequest(null);
      setApprovalData({ action: '', comments: '' });
    } catch (error) {
      console.error('Failed to process approval:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredPendingRequests = pendingRequests.filter(request =>
    request.employeeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    request.department.toLowerCase().includes(searchTerm.toLowerCase()) ||
    request.leaveType.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredApprovalHistory = approvalHistory.filter(request =>
    request.employeeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    request.department.toLowerCase().includes(searchTerm.toLowerCase()) ||
    request.leaveType.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const stats = {
    pending: pendingRequests.length,
    approvedThisMonth: approvalHistory.filter(req => 
      req.status === 'approved' && 
      new Date(req.approvedAt).getMonth() === new Date().getMonth()
    ).length,
    rejectedThisMonth: approvalHistory.filter(req => 
      req.status === 'rejected' && 
      new Date(req.approvedAt).getMonth() === new Date().getMonth()
    ).length,
    totalProcessed: approvalHistory.length
  };

  // Check if user is a manager
  if (user?.role !== 'manager') {
    return (
      <div className="dashboard-container">
        <div className="card">
          <div className="card-body">
            <div className="empty-state">
              <svg className="empty-state-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <circle cx="12" cy="12" r="10"></circle>
                <line x1="12" y1="8" x2="12" y2="12"></line>
                <line x1="12" y1="16" x2="12.01" y2="16"></line>
              </svg>
              <div className="empty-state-text">Access Denied</div>
              <p style={{ marginTop: 'var(--spacing-sm)', fontSize: '0.875rem', color: 'var(--color-gray-600)' }}>
                You need manager privileges to access the approvals section.
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      {/* Header */}
      <div className="dashboard-header">
        <div className="dashboard-title">
          <h1>Leave Approvals</h1>
          <p className="dashboard-subtitle">Review and manage leave requests from your team</p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="stats-grid" style={{ marginBottom: 'var(--spacing-xl)' }}>
        <div className="stat-card warning">
          <div className="stat-content">
            <div className="stat-info">
              <div className="stat-label">Pending Requests</div>
              <div className="stat-value">{stats.pending}</div>
              <div className="stat-change">
                {stats.pending > 0 ? 'Requires attention' : 'All caught up!'}
              </div>
            </div>
            <div className="stat-icon warning">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <circle cx="12" cy="12" r="10"></circle>
                <line x1="12" y1="8" x2="12" y2="12"></line>
                <line x1="12" y1="16" x2="12.01" y2="16"></line>
              </svg>
            </div>
          </div>
        </div>

        <div className="stat-card success">
          <div className="stat-content">
            <div className="stat-info">
              <div className="stat-label">Approved This Month</div>
              <div className="stat-value">{stats.approvedThisMonth}</div>
              <div className="stat-change positive">
                Team satisfaction maintained
              </div>
            </div>
            <div className="stat-icon success">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <polyline points="20,6 9,17 4,12"></polyline>
              </svg>
            </div>
          </div>
        </div>

        <div className="stat-card error">
          <div className="stat-content">
            <div className="stat-info">
              <div className="stat-label">Rejected This Month</div>
              <div className="stat-value">{stats.rejectedThisMonth}</div>
              <div className="stat-change">
                Business needs prioritized
              </div>
            </div>
            <div className="stat-icon error">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-content">
            <div className="stat-info">
              <div className="stat-label">Total Processed</div>
              <div className="stat-value">{stats.totalProcessed}</div>
              <div className="stat-change">
                Historical decisions
              </div>
            </div>
            <div className="stat-icon primary">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                <polyline points="14,2 14,8 20,8"></polyline>
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Search */}
      <div className="card" style={{ marginBottom: 'var(--spacing-lg)' }}>
        <div className="card-body">
          <div className="form-field">
            <input
              type="text"
              className="form-input"
              placeholder="Search by employee name, department, or leave type..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{ maxWidth: '400px' }}
            />
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="card" style={{ marginBottom: 'var(--spacing-lg)' }}>
        <div style={{ 
          display: 'flex', 
          borderBottom: '1px solid var(--color-gray-200)',
          backgroundColor: 'white'
        }}>
          <button
            onClick={() => setActiveTab('pending')}
            style={{
              padding: 'var(--spacing-md) var(--spacing-lg)',
              border: 'none',
              background: 'none',
              fontSize: '0.875rem',
              fontWeight: '500',
              color: activeTab === 'pending' ? 'var(--color-primary-600)' : 'var(--color-gray-600)',
              borderBottom: activeTab === 'pending' ? '2px solid var(--color-primary-600)' : '2px solid transparent',
              cursor: 'pointer',
              transition: 'all 0.15s ease-in-out',
              display: 'flex',
              alignItems: 'center',
              gap: 'var(--spacing-xs)'
            }}
          >
            Pending Requests
            {stats.pending > 0 && (
              <span style={{
                backgroundColor: 'var(--color-error-500)',
                color: 'white',
                fontSize: '0.625rem',
                padding: '0.125rem 0.375rem',
                borderRadius: '9999px',
                minWidth: '18px',
                textAlign: 'center'
              }}>
                {stats.pending}
              </span>
            )}
          </button>
          <button
            onClick={() => setActiveTab('history')}
            style={{
              padding: 'var(--spacing-md) var(--spacing-lg)',
              border: 'none',
              background: 'none',
              fontSize: '0.875rem',
              fontWeight: '500',
              color: activeTab === 'history' ? 'var(--color-primary-600)' : 'var(--color-gray-600)',
              borderBottom: activeTab === 'history' ? '2px solid var(--color-primary-600)' : '2px solid transparent',
              cursor: 'pointer',
              transition: 'all 0.15s ease-in-out'
            }}
          >
            Approval History
          </button>
        </div>
      </div>

      {/* Tab Content */}
      {activeTab === 'pending' && (
        <div>
          {filteredPendingRequests.length === 0 ? (
            <div className="card">
              <div className="card-body">
                <div className="empty-state">
                  <svg className="empty-state-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <polyline points="20,6 9,17 4,12"></polyline>
                  </svg>
                  <div className="empty-state-text">
                    {searchTerm ? 'No requests match your search' : 'No pending requests'}
                  </div>
                  <p style={{ marginTop: 'var(--spacing-sm)', fontSize: '0.875rem', color: 'var(--color-gray-600)' }}>
                    {searchTerm ? 'Try adjusting your search terms' : 'All leave requests have been reviewed'}
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-md)' }}>
              {filteredPendingRequests.map((request) => {
                const urgencyColors = getUrgencyColor(request.urgency);
                return (
                  <div key={request.id} className="card">
                    <div className="card-body">
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 'var(--spacing-md)' }}>
                        <div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-sm)', marginBottom: 'var(--spacing-xs)' }}>
                            <h3 style={{ 
                              fontSize: '1.125rem', 
                              fontWeight: '600',
                              color: 'var(--color-gray-900)',
                              margin: 0
                            }}>
                              {request.employeeName}
                            </h3>
                            <span style={{ 
                              fontSize: '0.75rem',
                              color: 'var(--color-gray-500)',
                              backgroundColor: 'var(--color-gray-100)',
                              padding: '0.125rem 0.5rem',
                              borderRadius: '9999px'
                            }}>
                              {request.employeeId}
                            </span>
                          </div>
                          <div style={{ fontSize: '0.875rem', color: 'var(--color-gray-600)' }}>
                            {request.department} • Submitted {formatDateTime(request.submittedAt)}
                          </div>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-sm)' }}>
                          <span style={{
                            backgroundColor: urgencyColors.bg,
                            color: urgencyColors.text,
                            fontSize: '0.75rem',
                            fontWeight: '500',
                            padding: '0.25rem 0.75rem',
                            borderRadius: '9999px',
                            textTransform: 'uppercase',
                            letterSpacing: '0.025em'
                          }}>
                            {request.urgency} priority
                          </span>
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
                            Leave Type
                          </div>
                          <div style={{ fontSize: '0.875rem', color: 'var(--color-gray-900)', display: 'flex', alignItems: 'center', gap: 'var(--spacing-xs)' }}>
                            <span>{getLeaveTypeIcon(request.leaveType)}</span>
                            {request.leaveType.charAt(0).toUpperCase() + request.leaveType.slice(1)} Leave
                          </div>
                        </div>

                        <div>
                          <div style={{ fontSize: '0.75rem', fontWeight: '600', color: 'var(--color-gray-500)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 'var(--spacing-xs)' }}>
                            Duration
                          </div>
                          <div style={{ fontSize: '0.875rem', color: 'var(--color-gray-900)' }}>
                            {formatDate(request.startDate)} - {formatDate(request.endDate)}
                            <span style={{ color: 'var(--color-gray-600)', marginLeft: 'var(--spacing-xs)' }}>
                              ({request.days} {request.days === 1 ? 'day' : 'days'})
                            </span>
                          </div>
                        </div>

                        {request.emergencyContact && (
                          <div>
                            <div style={{ fontSize: '0.75rem', fontWeight: '600', color: 'var(--color-gray-500)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 'var(--spacing-xs)' }}>
                              Emergency Contact
                            </div>
                            <div style={{ fontSize: '0.875rem', color: 'var(--color-gray-900)' }}>
                              {request.emergencyContact}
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
                          {request.reason}
                        </p>
                      </div>

                      {request.handoverNotes && (
                        <div style={{ marginBottom: 'var(--spacing-md)' }}>
                          <div style={{ fontSize: '0.75rem', fontWeight: '600', color: 'var(--color-gray-500)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 'var(--spacing-xs)' }}>
                            Handover Notes
                          </div>
                          <p style={{ 
                            fontSize: '0.875rem', 
                            color: 'var(--color-gray-700)', 
                            backgroundColor: 'var(--color-primary-50)',
                            padding: 'var(--spacing-sm)',
                            borderRadius: 'var(--radius-md)',
                            margin: 0,
                            lineHeight: '1.5'
                          }}>
                            {request.handoverNotes}
                          </p>
                        </div>
                      )}

                      {request.attachments && request.attachments.length > 0 && (
                        <div style={{ marginBottom: 'var(--spacing-md)' }}>
                          <div style={{ fontSize: '0.75rem', fontWeight: '600', color: 'var(--color-gray-500)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 'var(--spacing-xs)' }}>
                            Attachments
                          </div>
                          <div style={{ display: 'flex', gap: 'var(--spacing-xs)', flexWrap: 'wrap' }}>
                            {request.attachments.map((attachment, index) => (
                              <span key={index} style={{
                                fontSize: '0.75rem',
                                backgroundColor: 'var(--color-gray-100)',
                                color: 'var(--color-gray-700)',
                                padding: '0.25rem 0.5rem',
                                borderRadius: 'var(--radius-sm)',
                                display: 'flex',
                                alignItems: 'center',
                                gap: 'var(--spacing-xs)'
                              }}>
                                📎 {attachment}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Actions */}
                      <div style={{ display: 'flex', gap: 'var(--spacing-sm)', justifyContent: 'flex-end' }}>
                        <button 
                          onClick={() => handleApprovalAction(request, 'rejected')}
                          className="btn btn-secondary"
                          style={{ color: 'var(--color-error-600)' }}
                        >
                          Reject
                        </button>
                        <button 
                          onClick={() => handleApprovalAction(request, 'approved')}
                          className="btn btn-success"
                        >
                          Approve
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {activeTab === 'history' && (
        <div>
          {filteredApprovalHistory.length === 0 ? (
            <div className="card">
              <div className="card-body">
                <div className="empty-state">
                  <svg className="empty-state-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                    <polyline points="14,2 14,8 20,8"></polyline>
                  </svg>
                  <div className="empty-state-text">
                    {searchTerm ? 'No history matches your search' : 'No approval history'}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-md)' }}>
              {filteredApprovalHistory.map((request) => (
                <div key={request.id} className="card">
                  <div className="card-body">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 'var(--spacing-md)' }}>
                      <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-sm)', marginBottom: 'var(--spacing-xs)' }}>
                          <h3 style={{ 
                            fontSize: '1.125rem', 
                            fontWeight: '600',
                            color: 'var(--color-gray-900)',
                            margin: 0
                          }}>
                            {request.employeeName}
                          </h3>
                          <span style={{ 
                            fontSize: '0.75rem',
                            color: 'var(--color-gray-500)',
                            backgroundColor: 'var(--color-gray-100)',
                            padding: '0.125rem 0.5rem',
                            borderRadius: '9999px'
                          }}>
                            {request.employeeId}
                          </span>
                        </div>
                        <div style={{ fontSize: '0.875rem', color: 'var(--color-gray-600)' }}>
                          {request.department} • Processed {formatDateTime(request.approvedAt)}
                        </div>
                      </div>
                      <span 
                        className="status-badge"
                        style={{ 
                          backgroundColor: request.status === 'approved' ? '#d1fae5' : '#fee2e2', 
                          color: request.status === 'approved' ? '#065f46' : '#991b1b'
                        }}
                      >
                        {request.status === 'approved' ? '✅' : '❌'} {request.status.charAt(0).toUpperCase() + request.status.slice(1)}
                      </span>
                    </div>

                    <div style={{ 
                      display: 'grid', 
                      gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
                      gap: 'var(--spacing-md)',
                      marginBottom: 'var(--spacing-md)'
                    }}>
                      <div>
                        <div style={{ fontSize: '0.75rem', fontWeight: '600', color: 'var(--color-gray-500)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 'var(--spacing-xs)' }}>
                          Leave Type
                        </div>
                        <div style={{ fontSize: '0.875rem', color: 'var(--color-gray-900)', display: 'flex', alignItems: 'center', gap: 'var(--spacing-xs)' }}>
                          <span>{getLeaveTypeIcon(request.leaveType)}</span>
                          {request.leaveType.charAt(0).toUpperCase() + request.leaveType.slice(1)} Leave
                        </div>
                      </div>

                      <div>
                        <div style={{ fontSize: '0.75rem', fontWeight: '600', color: 'var(--color-gray-500)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 'var(--spacing-xs)' }}>
                          Duration
                        </div>
                        <div style={{ fontSize: '0.875rem', color: 'var(--color-gray-900)' }}>
                          {formatDate(request.startDate)} - {formatDate(request.endDate)} ({request.days} days)
                        </div>
                      </div>
                    </div>

                    {request.managerComments && (
                      <div>
                        <div style={{ fontSize: '0.75rem', fontWeight: '600', color: 'var(--color-gray-500)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 'var(--spacing-xs)' }}>
                          Your Comments
                        </div>
                        <p style={{ 
                          fontSize: '0.875rem', 
                          color: 'var(--color-gray-700)', 
                          backgroundColor: request.status === 'approved' ? 'var(--color-success-50)' : 'var(--color-error-50)',
                          padding: 'var(--spacing-sm)',
                          borderRadius: 'var(--radius-md)',
                          margin: 0,
                          lineHeight: '1.5'
                        }}>
                          {request.managerComments}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Approval Modal */}
      {showApprovalModal && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000,
          padding: 'var(--spacing-md)'
        }}>
          <div className="form-card" style={{ width: '100%', maxWidth: '500px' }}>
            <div className="form-header" style={{ 
              background: approvalData.action === 'approved' ? 
                'linear-gradient(135deg, var(--color-success-500), var(--color-success-600))' :
                'linear-gradient(135deg, var(--color-error-500), var(--color-error-600))'
            }}>
              <h2>{approvalData.action === 'approved' ? 'Approve' : 'Reject'} Leave Request</h2>
              <p>{selectedRequest?.employeeName} - {selectedRequest?.leaveType} leave</p>
            </div>
            <div className="form-body">
              <div className="form-field">
                <label className="form-label required">Comments</label>
                <textarea
                  className="form-textarea"
                  placeholder={approvalData.action === 'approved' ? 
                    'Add any notes or well wishes...' : 
                    'Please explain the reason for rejection...'
                  }
                  value={approvalData.comments}
                  onChange={(e) => setApprovalData(prev => ({ ...prev, comments: e.target.value }))}
                  rows={4}
                  required={approvalData.action === 'rejected'}
                />
                <div className="form-help">
                  {approvalData.action === 'approved' ? 
                    'Optional: Add a message for the employee' :
                    'Required: Provide clear reasoning for rejection'
                  }
                </div>
              </div>

              <div className="form-actions">
                <button 
                  onClick={() => setShowApprovalModal(false)}
                  className="btn btn-secondary"
                  disabled={loading}
                >
                  Cancel
                </button>
                <button 
                  onClick={handleApprovalSubmit}
                  className={`btn ${approvalData.action === 'approved' ? 'btn-success' : 'btn'}`}
                  style={approvalData.action === 'rejected' ? { backgroundColor: 'var(--color-error-500)', color: 'white' } : {}}
                  disabled={loading || (approvalData.action === 'rejected' && !approvalData.comments.trim())}
                >
                  {loading ? (
                    <span style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-sm)' }}>
                      <span className="spinner"></span>
                      Processing...
                    </span>
                  ) : (
                    `${approvalData.action === 'approved' ? 'Approve' : 'Reject'} Request`
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Approvals;
