import React, { useState, useEffect } from 'react';

const Dashboard = ({ user }) => {
  const [stats, setStats] = useState({
    totalLeaves: 25,
    usedLeaves: 12,
    pendingRequests: 3,
    approvedRequests: 9
  });

  const [recentActivities, setRecentActivities] = useState([
    {
      id: 1,
      type: 'leave_approved',
      message: 'Your sick leave request for March 15-16 was approved',
      time: '2 hours ago',
      icon: 'check'
    },
    {
      id: 2,
      type: 'leave_submitted',
      message: 'Leave request submitted for March 20-22',
      time: '1 day ago',
      icon: 'calendar'
    },
    {
      id: 3,
      type: 'leave_rejected',
      message: 'Your vacation request was declined - conflicts with project deadline',
      time: '3 days ago',
      icon: 'x'
    }
  ]);

  const [upcomingLeaves, setUpcomingLeaves] = useState([
    {
      id: 1,
      date: 'Mar 15',
      type: 'Sick Leave',
      duration: '2 days'
    },
    {
      id: 2,
      date: 'Mar 20',
      type: 'Vacation',
      duration: '3 days'
    }
  ]);

  const remainingLeaves = stats.totalLeaves - stats.usedLeaves;
  const leaveUsagePercentage = (stats.usedLeaves / stats.totalLeaves) * 100;

  const getActivityIcon = (type) => {
    switch (type) {
      case 'check':
        return (
          <div className="activity-icon" style={{ backgroundColor: '#d1fae5', color: '#059669' }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <polyline points="20,6 9,17 4,12"></polyline>
            </svg>
          </div>
        );
      case 'calendar':
        return (
          <div className="activity-icon" style={{ backgroundColor: '#dbeafe', color: '#2563eb' }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
              <line x1="16" y1="2" x2="16" y2="6"></line>
              <line x1="8" y1="2" x2="8" y2="6"></line>
              <line x1="3" y1="10" x2="21" y2="10"></line>
            </svg>
          </div>
        );
      case 'x':
        return (
          <div className="activity-icon" style={{ backgroundColor: '#fee2e2', color: '#dc2626' }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </div>
        );
      default:
        return (
          <div className="activity-icon">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <circle cx="12" cy="12" r="10"></circle>
            </svg>
          </div>
        );
    }
  };

  return (
    <div className="dashboard-container">
      {/* Dashboard Header */}
      <div className="dashboard-header">
        <div className="dashboard-title">
          <h1>Good {new Date().getHours() < 12 ? 'morning' : new Date().getHours() < 17 ? 'afternoon' : 'evening'}, {user?.name?.split(' ')[0]}!</h1>
          <p className="dashboard-subtitle">Here's what's happening with your leaves today</p>
        </div>
        <div className="dashboard-actions">
          <button className="btn btn-primary">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <line x1="12" y1="5" x2="12" y2="19"></line>
              <line x1="5" y1="12" x2="19" y2="12"></line>
            </svg>
            Request Leave
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-content">
            <div className="stat-info">
              <div className="stat-label">Total Leave Balance</div>
              <div className="stat-value">{stats.totalLeaves}</div>
              <div className="stat-change positive">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <line x1="12" y1="19" x2="12" y2="5"></line>
                  <polyline points="5,12 12,5 19,12"></polyline>
                </svg>
                Annual allocation
              </div>
            </div>
            <div className="stat-icon primary">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                <line x1="16" y1="2" x2="16" y2="6"></line>
                <line x1="8" y1="2" x2="8" y2="6"></line>
                <line x1="3" y1="10" x2="21" y2="10"></line>
              </svg>
            </div>
          </div>
        </div>

        <div className="stat-card success">
          <div className="stat-content">
            <div className="stat-info">
              <div className="stat-label">Used Leaves</div>
              <div className="stat-value">{stats.usedLeaves}</div>
              <div className="stat-change positive">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <line x1="12" y1="19" x2="12" y2="5"></line>
                  <polyline points="5,12 12,5 19,12"></polyline>
                </svg>
                {leaveUsagePercentage.toFixed(1)}% utilized
              </div>
            </div>
            <div className="stat-icon success">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <polyline points="20,6 9,17 4,12"></polyline>
              </svg>
            </div>
          </div>
        </div>

        <div className="stat-card warning">
          <div className="stat-content">
            <div className="stat-info">
              <div className="stat-label">Pending Requests</div>
              <div className="stat-value">{stats.pendingRequests}</div>
              <div className="stat-change">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <circle cx="12" cy="12" r="10"></circle>
                  <line x1="12" y1="8" x2="12" y2="12"></line>
                  <line x1="12" y1="16" x2="12.01" y2="16"></line>
                </svg>
                Awaiting approval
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

        <div className="stat-card">
          <div className="stat-content">
            <div className="stat-info">
              <div className="stat-label">Remaining Balance</div>
              <div className="stat-value">{remainingLeaves}</div>
              <div className="stat-change positive">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <line x1="12" y1="19" x2="12" y2="5"></line>
                  <polyline points="5,12 12,5 19,12"></polyline>
                </svg>
                Available to use
              </div>
            </div>
            <div className="stat-icon primary">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M22 12h-4l-3 9L9 3l-3 9H2"></path>
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Dashboard Grid */}
      <div className="dashboard-grid">
        <div className="dashboard-main">
          {/* Recent Activities */}
          <div className="recent-activities">
            <div className="recent-activities-header">
              <h3 className="recent-activities-title">Recent Activities</h3>
              <button className="btn btn-secondary btn-sm">View All</button>
            </div>
            <div className="activity-list">
              {recentActivities.length > 0 ? (
                recentActivities.map(activity => (
                  <div key={activity.id} className="activity-item">
                    {getActivityIcon(activity.icon)}
                    <div className="activity-content">
                      <div className="activity-text">{activity.message}</div>
                      <div className="activity-time">{activity.time}</div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="empty-state">
                  <svg className="empty-state-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <circle cx="12" cy="12" r="10"></circle>
                    <line x1="12" y1="8" x2="12" y2="12"></line>
                    <line x1="12" y1="16" x2="12.01" y2="16"></line>
                  </svg>
                  <div className="empty-state-text">No recent activities</div>
                </div>
              )}
            </div>
          </div>

          {/* Leave Usage Chart Placeholder */}
          <div className="card">
            <div className="card-header">
              <h3>Leave Usage Overview</h3>
            </div>
            <div className="card-body">
              <div style={{ 
                height: '200px', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                backgroundColor: 'var(--color-gray-50)',
                borderRadius: 'var(--radius-md)',
                border: '2px dashed var(--color-gray-300)'
              }}>
                <div style={{ textAlign: 'center', color: 'var(--color-gray-500)' }}>
                  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" style={{ margin: '0 auto 8px' }}>
                    <line x1="18" y1="20" x2="18" y2="10"></line>
                    <line x1="12" y1="20" x2="12" y2="4"></line>
                    <line x1="6" y1="20" x2="6" y2="14"></line>
                  </svg>
                  <div>Chart will be implemented with backend integration</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="dashboard-sidebar">
          {/* Quick Actions */}
          <div className="quick-actions">
            <div className="quick-actions-header">
              <h3 className="quick-actions-title">Quick Actions</h3>
            </div>
            <div className="quick-actions-grid">
              <button className="quick-action-btn">
                <svg className="quick-action-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <line x1="12" y1="5" x2="12" y2="19"></line>
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                </svg>
                New Leave Request
              </button>
              
              <button className="quick-action-btn">
                <svg className="quick-action-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                  <polyline points="14,2 14,8 20,8"></polyline>
                  <line x1="16" y1="13" x2="8" y2="13"></line>
                  <line x1="16" y1="17" x2="8" y2="17"></line>
                  <polyline points="10,9 9,9 8,9"></polyline>
                </svg>
                View Leave History
              </button>
              
              <button className="quick-action-btn">
                <svg className="quick-action-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                  <circle cx="12" cy="7" r="4"></circle>
                </svg>
                Update Profile
              </button>

              {user?.role === 'manager' && (
                <button className="quick-action-btn">
                  <svg className="quick-action-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <polyline points="20,6 9,17 4,12"></polyline>
                  </svg>
                  Review Requests
                </button>
              )}
            </div>
          </div>

          {/* Upcoming Leaves */}
          <div className="calendar-widget">
            <div className="calendar-header">
              <h3 className="calendar-title">Upcoming Leaves</h3>
              <div className="calendar-nav">
                <button className="calendar-nav-btn">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <polyline points="15,18 9,12 15,6"></polyline>
                  </svg>
                </button>
                <button className="calendar-nav-btn">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <polyline points="9,18 15,12 9,6"></polyline>
                  </svg>
                </button>
              </div>
            </div>
            <div className="calendar-content">
              <div className="upcoming-leaves">
                {upcomingLeaves.length > 0 ? (
                  upcomingLeaves.map(leave => (
                    <div key={leave.id} className="leave-item">
                      <div className="leave-date">{leave.date}</div>
                      <div className="leave-info">
                        <div style={{ fontWeight: '500' }}>{leave.type}</div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--color-gray-500)' }}>
                          {leave.duration}
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="empty-state">
                    <svg className="empty-state-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                      <line x1="16" y1="2" x2="16" y2="6"></line>
                      <line x1="8" y1="2" x2="8" y2="6"></line>
                      <line x1="3" y1="10" x2="21" y2="10"></line>
                    </svg>
                    <div className="empty-state-text">No upcoming leaves</div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
