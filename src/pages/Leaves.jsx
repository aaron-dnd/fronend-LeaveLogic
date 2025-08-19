import React, { useState, useEffect } from 'react';
import LeaveRequestForm from '../components/LeaveRequestForm';
import LeaveStatusList from '../components/LeaveStatusList';

const Leaves = ({ user }) => {
  const [activeTab, setActiveTab] = useState('list');
  const [leaves, setLeaves] = useState([]);
  const [editingLeave, setEditingLeave] = useState(null);
  const [showForm, setShowForm] = useState(false);

  // Mock data - in real app, this would come from API
  useEffect(() => {
    const mockLeaves = [
      {
        id: 1,
        leaveType: 'annual',
        startDate: '2025-03-15',
        endDate: '2025-03-16',
        days: 2,
        reason: 'Need time off for personal matters and family time.',
        status: 'approved',
        submittedAt: '2025-03-01T10:00:00Z',
        approvedBy: 'Sarah Johnson',
        emergencyContact: '+1-555-0123',
        handoverNotes: 'All pending tasks assigned to Tom',
        managerComments: 'Approved. Have a great time off!'
      },
      {
        id: 2,
        leaveType: 'sick',
        startDate: '2025-03-20',
        endDate: '2025-03-22',
        days: 3,
        reason: 'Feeling unwell with flu symptoms and need rest to recover.',
        status: 'pending',
        submittedAt: '2025-03-18T14:30:00Z',
        emergencyContact: '+1-555-0124',
        handoverNotes: 'Daily standup notes shared with team lead'
      },
      {
        id: 3,
        leaveType: 'personal',
        startDate: '2025-02-10',
        endDate: '2025-02-12',
        days: 3,
        reason: 'Moving to a new apartment and need time to settle in.',
        status: 'rejected',
        submittedAt: '2025-02-05T09:15:00Z',
        approvedBy: 'Sarah Johnson',
        managerComments: 'Unfortunately, this conflicts with the project deadline. Please reschedule.',
        emergencyContact: '+1-555-0125'
      }
    ];
    
    setLeaves(mockLeaves);
  }, []);

  const handleFormSubmit = (leaveData) => {
    if (editingLeave) {
      // Update existing leave
      setLeaves(prev => prev.map(leave => 
        leave.id === editingLeave.id ? { ...leaveData, id: editingLeave.id } : leave
      ));
      setEditingLeave(null);
    } else {
      // Add new leave
      setLeaves(prev => [...prev, leaveData]);
    }
    
    setShowForm(false);
    setActiveTab('list');
  };

  const handleFormCancel = () => {
    setShowForm(false);
    setEditingLeave(null);
    if (activeTab === 'request') {
      setActiveTab('list');
    }
  };

  const handleEditLeave = (leave) => {
    setEditingLeave(leave);
    setShowForm(true);
    setActiveTab('request');
  };

  const handleCancelLeave = (leave) => {
    if (window.confirm('Are you sure you want to cancel this leave request?')) {
      setLeaves(prev => prev.map(l => 
        l.id === leave.id ? { ...l, status: 'cancelled' } : l
      ));
    }
  };

  const handleNewRequest = () => {
    setEditingLeave(null);
    setShowForm(true);
    setActiveTab('request');
  };

  const leaveStats = {
    total: leaves.length,
    pending: leaves.filter(l => l.status === 'pending').length,
    approved: leaves.filter(l => l.status === 'approved').length,
    rejected: leaves.filter(l => l.status === 'rejected').length
  };

  return (
    <div className="dashboard-container">
      {/* Header */}
      <div className="dashboard-header">
        <div className="dashboard-title">
          <h1>My Leaves</h1>
          <p className="dashboard-subtitle">Manage your leave requests and track their status</p>
        </div>
        <div className="dashboard-actions">
          <button 
            className="btn btn-primary"
            onClick={handleNewRequest}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <line x1="12" y1="5" x2="12" y2="19"></line>
              <line x1="5" y1="12" x2="19" y2="12"></line>
            </svg>
            New Leave Request
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="stats-grid" style={{ marginBottom: 'var(--spacing-xl)' }}>
        <div className="stat-card">
          <div className="stat-content">
            <div className="stat-info">
              <div className="stat-label">Total Requests</div>
              <div className="stat-value">{leaveStats.total}</div>
            </div>
            <div className="stat-icon primary">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                <polyline points="14,2 14,8 20,8"></polyline>
              </svg>
            </div>
          </div>
        </div>

        <div className="stat-card warning">
          <div className="stat-content">
            <div className="stat-info">
              <div className="stat-label">Pending</div>
              <div className="stat-value">{leaveStats.pending}</div>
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
              <div className="stat-label">Approved</div>
              <div className="stat-value">{leaveStats.approved}</div>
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
              <div className="stat-label">Rejected</div>
              <div className="stat-value">{leaveStats.rejected}</div>
            </div>
            <div className="stat-icon error">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </div>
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
            onClick={() => setActiveTab('list')}
            style={{
              padding: 'var(--spacing-md) var(--spacing-lg)',
              border: 'none',
              background: 'none',
              fontSize: '0.875rem',
              fontWeight: '500',
              color: activeTab === 'list' ? 'var(--color-primary-600)' : 'var(--color-gray-600)',
              borderBottom: activeTab === 'list' ? '2px solid var(--color-primary-600)' : '2px solid transparent',
              cursor: 'pointer',
              transition: 'all 0.15s ease-in-out'
            }}
          >
            Leave History
          </button>
          <button
            onClick={() => setActiveTab('request')}
            style={{
              padding: 'var(--spacing-md) var(--spacing-lg)',
              border: 'none',
              background: 'none',
              fontSize: '0.875rem',
              fontWeight: '500',
              color: activeTab === 'request' ? 'var(--color-primary-600)' : 'var(--color-gray-600)',
              borderBottom: activeTab === 'request' ? '2px solid var(--color-primary-600)' : '2px solid transparent',
              cursor: 'pointer',
              transition: 'all 0.15s ease-in-out'
            }}
          >
            {editingLeave ? 'Edit Request' : 'New Request'}
          </button>
        </div>
      </div>

      {/* Tab Content */}
      {activeTab === 'list' && !showForm && (
        <LeaveStatusList 
          leaves={leaves}
          onEdit={handleEditLeave}
          onCancel={handleCancelLeave}
        />
      )}

      {(activeTab === 'request' || showForm) && (
        <LeaveRequestForm
          initialData={editingLeave}
          onSubmit={handleFormSubmit}
          onCancel={handleFormCancel}
        />
      )}
    </div>
  );
};

export default Leaves;
