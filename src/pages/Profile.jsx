import React, { useState } from 'react';

const Profile = ({ user }) => {
  const [activeTab, setActiveTab] = useState('personal');
  const [editing, setEditing] = useState(false);
  const [profileData, setProfileData] = useState({
    name: user?.name || 'John Doe',
    email: user?.email || 'john.doe@company.com',
    phone: '+1-555-0123',
    department: user?.department || 'Engineering',
    position: 'Senior Software Developer',
    employeeId: 'EMP001',
    manager: 'Sarah Johnson',
    joinDate: '2023-01-15',
    workLocation: 'New York Office',
    emergencyContact: {
      name: 'Jane Doe',
      relationship: 'Spouse',
      phone: '+1-555-0124'
    }
  });

  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  const [leaveBalance, setLeaveBalance] = useState({
    annual: { total: 25, used: 12, remaining: 13 },
    sick: { total: 10, used: 3, remaining: 7 },
    personal: { total: 5, used: 1, remaining: 4 }
  });

  const [preferences, setPreferences] = useState({
    emailNotifications: true,
    leaveReminders: true,
    weeklyReports: false,
    language: 'en',
    timeZone: 'America/New_York'
  });

  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState('');

  const handleProfileChange = (e) => {
    const { name, value } = e.target;
    if (name.includes('emergencyContact.')) {
      const field = name.split('.')[1];
      setProfileData(prev => ({
        ...prev,
        emergencyContact: {
          ...prev.emergencyContact,
          [field]: value
        }
      }));
    } else {
      setProfileData(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };

  const handlePasswordChange = (e) => {
    const { name, value } = e.target;
    setPasswordData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handlePreferenceChange = (e) => {
    const { name, value, type, checked } = e.target;
    setPreferences(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const validatePassword = () => {
    const newErrors = {};
    
    if (!passwordData.currentPassword) {
      newErrors.currentPassword = 'Current password is required';
    }
    
    if (!passwordData.newPassword) {
      newErrors.newPassword = 'New password is required';
    } else if (passwordData.newPassword.length < 8) {
      newErrors.newPassword = 'Password must be at least 8 characters';
    }
    
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSaveProfile = async () => {
    setLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      setEditing(false);
      setSuccessMessage('Profile updated successfully');
      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (error) {
      setErrors({ general: 'Failed to update profile' });
    } finally {
      setLoading(false);
    }
  };

  const handleChangePassword = async () => {
    if (!validatePassword()) return;
    
    setLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
      setSuccessMessage('Password changed successfully');
      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (error) {
      setErrors({ password: 'Failed to change password' });
    } finally {
      setLoading(false);
    }
  };

  const handleSavePreferences = async () => {
    setLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      setSuccessMessage('Preferences saved successfully');
      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (error) {
      setErrors({ preferences: 'Failed to save preferences' });
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <div className="dashboard-container">
      {/* Header */}
      <div className="dashboard-header">
        <div className="dashboard-title">
          <h1>Profile Settings</h1>
          <p className="dashboard-subtitle">Manage your personal information and preferences</p>
        </div>
      </div>

      {/* Success Message */}
      {successMessage && (
        <div style={{
          backgroundColor: 'var(--color-success-50)',
          color: 'var(--color-success-700)',
          padding: 'var(--spacing-md)',
          borderRadius: 'var(--radius-md)',
          border: '1px solid var(--color-success-200)',
          marginBottom: 'var(--spacing-lg)',
          display: 'flex',
          alignItems: 'center',
          gap: 'var(--spacing-sm)'
        }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <polyline points="20,6 9,17 4,12"></polyline>
          </svg>
          {successMessage}
        </div>
      )}

      {/* Profile Header */}
      <div className="card" style={{ marginBottom: 'var(--spacing-xl)' }}>
        <div className="card-body">
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-lg)' }}>
            <div className="user-avatar" style={{ 
              width: '80px', 
              height: '80px',
              fontSize: '2rem',
              backgroundColor: 'var(--color-primary-600)'
            }}>
              {profileData.name.charAt(0).toUpperCase()}
            </div>
            <div>
              <h2 style={{ fontSize: '1.5rem', fontWeight: '600', marginBottom: 'var(--spacing-xs)' }}>
                {profileData.name}
              </h2>
              <p style={{ fontSize: '1rem', color: 'var(--color-gray-600)', marginBottom: 'var(--spacing-xs)' }}>
                {profileData.position}
              </p>
              <div style={{ display: 'flex', gap: 'var(--spacing-md)', fontSize: '0.875rem', color: 'var(--color-gray-500)' }}>
                <span>{profileData.department}</span>
                <span>•</span>
                <span>{profileData.employeeId}</span>
                <span>•</span>
                <span>Joined {formatDate(profileData.joinDate)}</span>
              </div>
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
          {[
            { key: 'personal', label: 'Personal Info' },
            { key: 'balance', label: 'Leave Balance' },
            { key: 'security', label: 'Security' },
            { key: 'preferences', label: 'Preferences' }
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              style={{
                padding: 'var(--spacing-md) var(--spacing-lg)',
                border: 'none',
                background: 'none',
                fontSize: '0.875rem',
                fontWeight: '500',
                color: activeTab === tab.key ? 'var(--color-primary-600)' : 'var(--color-gray-600)',
                borderBottom: activeTab === tab.key ? '2px solid var(--color-primary-600)' : '2px solid transparent',
                cursor: 'pointer',
                transition: 'all 0.15s ease-in-out'
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      {activeTab === 'personal' && (
        <div className="card">
          <div className="card-header">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ fontSize: '1.125rem', fontWeight: '600' }}>Personal Information</h3>
              <button
                onClick={() => editing ? handleSaveProfile() : setEditing(true)}
                className="btn btn-primary btn-sm"
                disabled={loading}
              >
                {loading ? (
                  <span style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-sm)' }}>
                    <span className="spinner"></span>
                    Saving...
                  </span>
                ) : editing ? 'Save Changes' : 'Edit Profile'}
              </button>
            </div>
          </div>
          <div className="card-body">
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 'var(--spacing-lg)' }}>
              <div>
                <div className="form-field">
                  <label className="form-label">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    value={profileData.name}
                    onChange={handleProfileChange}
                    className="form-input"
                    disabled={!editing}
                  />
                </div>

                <div className="form-field">
                  <label className="form-label">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={profileData.email}
                    onChange={handleProfileChange}
                    className="form-input"
                    disabled={!editing}
                  />
                </div>

                <div className="form-field">
                  <label className="form-label">Phone</label>
                  <input
                    type="tel"
                    name="phone"
                    value={profileData.phone}
                    onChange={handleProfileChange}
                    className="form-input"
                    disabled={!editing}
                  />
                </div>

                <div className="form-field">
                  <label className="form-label">Work Location</label>
                  <input
                    type="text"
                    name="workLocation"
                    value={profileData.workLocation}
                    onChange={handleProfileChange}
                    className="form-input"
                    disabled={!editing}
                  />
                </div>
              </div>

              <div>
                <div className="form-field">
                  <label className="form-label">Department</label>
                  <input
                    type="text"
                    name="department"
                    value={profileData.department}
                    className="form-input"
                    disabled={true}
                  />
                </div>

                <div className="form-field">
                  <label className="form-label">Position</label>
                  <input
                    type="text"
                    name="position"
                    value={profileData.position}
                    className="form-input"
                    disabled={true}
                  />
                </div>

                <div className="form-field">
                  <label className="form-label">Manager</label>
                  <input
                    type="text"
                    name="manager"
                    value={profileData.manager}
                    className="form-input"
                    disabled={true}
                  />
                </div>

                <div className="form-field">
                  <label className="form-label">Employee ID</label>
                  <input
                    type="text"
                    name="employeeId"
                    value={profileData.employeeId}
                    className="form-input"
                    disabled={true}
                  />
                </div>
              </div>
            </div>

            <div style={{ marginTop: 'var(--spacing-xl)' }}>
              <h4 style={{ fontSize: '1rem', fontWeight: '600', marginBottom: 'var(--spacing-md)' }}>
                Emergency Contact
              </h4>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 'var(--spacing-md)' }}>
                <div className="form-field">
                  <label className="form-label">Name</label>
                  <input
                    type="text"
                    name="emergencyContact.name"
                    value={profileData.emergencyContact.name}
                    onChange={handleProfileChange}
                    className="form-input"
                    disabled={!editing}
                  />
                </div>

                <div className="form-field">
                  <label className="form-label">Relationship</label>
                  <input
                    type="text"
                    name="emergencyContact.relationship"
                    value={profileData.emergencyContact.relationship}
                    onChange={handleProfileChange}
                    className="form-input"
                    disabled={!editing}
                  />
                </div>

                <div className="form-field">
                  <label className="form-label">Phone</label>
                  <input
                    type="tel"
                    name="emergencyContact.phone"
                    value={profileData.emergencyContact.phone}
                    onChange={handleProfileChange}
                    className="form-input"
                    disabled={!editing}
                  />
                </div>
              </div>
            </div>

            {editing && (
              <div style={{ marginTop: 'var(--spacing-lg)', display: 'flex', gap: 'var(--spacing-sm)', justifyContent: 'flex-end' }}>
                <button
                  onClick={() => setEditing(false)}
                  className="btn btn-secondary"
                  disabled={loading}
                >
                  Cancel
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {activeTab === 'balance' && (
        <div className="card">
          <div className="card-header">
            <h3 style={{ fontSize: '1.125rem', fontWeight: '600' }}>Leave Balance</h3>
          </div>
          <div className="card-body">
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 'var(--spacing-lg)' }}>
              {Object.entries(leaveBalance).map(([type, balance]) => (
                <div key={type} className="card" style={{ border: '1px solid var(--color-gray-200)' }}>
                  <div className="card-body">
                    <h4 style={{ fontSize: '1rem', fontWeight: '600', marginBottom: 'var(--spacing-md)', textTransform: 'capitalize' }}>
                      {type} Leave
                    </h4>
                    
                    <div style={{ marginBottom: 'var(--spacing-md)' }}>
                      <div style={{ 
                        display: 'flex', 
                        justifyContent: 'space-between', 
                        fontSize: '0.875rem',
                        color: 'var(--color-gray-600)',
                        marginBottom: 'var(--spacing-xs)'
                      }}>
                        <span>Used</span>
                        <span>{balance.used} / {balance.total}</span>
                      </div>
                      <div style={{
                        width: '100%',
                        height: '8px',
                        backgroundColor: 'var(--color-gray-200)',
                        borderRadius: '4px',
                        overflow: 'hidden'
                      }}>
                        <div style={{
                          width: `${(balance.used / balance.total) * 100}%`,
                          height: '100%',
                          backgroundColor: balance.used / balance.total > 0.8 ? 'var(--color-error-500)' : 
                                         balance.used / balance.total > 0.6 ? 'var(--color-warning-500)' : 'var(--color-primary-500)',
                          transition: 'width 0.3s ease-in-out'
                        }} />
                      </div>
                    </div>

                    <div style={{ 
                      display: 'grid', 
                      gridTemplateColumns: '1fr 1fr', 
                      gap: 'var(--spacing-sm)',
                      fontSize: '0.875rem'
                    }}>
                      <div>
                        <div style={{ color: 'var(--color-gray-500)', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                          Remaining
                        </div>
                        <div style={{ fontWeight: '600', color: 'var(--color-gray-900)' }}>
                          {balance.remaining} days
                        </div>
                      </div>
                      <div>
                        <div style={{ color: 'var(--color-gray-500)', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                          Total
                        </div>
                        <div style={{ fontWeight: '600', color: 'var(--color-gray-900)' }}>
                          {balance.total} days
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ marginTop: 'var(--spacing-xl)', padding: 'var(--spacing-lg)', backgroundColor: 'var(--color-primary-50)', borderRadius: 'var(--radius-md)' }}>
              <h4 style={{ fontSize: '1rem', fontWeight: '600', marginBottom: 'var(--spacing-sm)', color: 'var(--color-primary-800)' }}>
                Leave Policy Information
              </h4>
              <ul style={{ fontSize: '0.875rem', color: 'var(--color-primary-700)', lineHeight: '1.6', margin: 0, paddingLeft: 'var(--spacing-lg)' }}>
                <li>Annual leave resets on January 1st each year</li>
                <li>Unused annual leave can be carried over (max 5 days)</li>
                <li>Sick leave accumulates at 1 day per month</li>
                <li>Personal leave is allocated annually and doesn't carry over</li>
                <li>All leave requests require manager approval</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'security' && (
        <div className="card">
          <div className="card-header">
            <h3 style={{ fontSize: '1.125rem', fontWeight: '600' }}>Security Settings</h3>
          </div>
          <div className="card-body">
            <div style={{ maxWidth: '400px' }}>
              <div className="form-field">
                <label className="form-label required">Current Password</label>
                <input
                  type="password"
                  name="currentPassword"
                  value={passwordData.currentPassword}
                  onChange={handlePasswordChange}
                  className={`form-input ${errors.currentPassword ? 'error' : ''}`}
                  placeholder="Enter your current password"
                />
                {errors.currentPassword && <div className="form-error">{errors.currentPassword}</div>}
              </div>

              <div className="form-field">
                <label className="form-label required">New Password</label>
                <input
                  type="password"
                  name="newPassword"
                  value={passwordData.newPassword}
                  onChange={handlePasswordChange}
                  className={`form-input ${errors.newPassword ? 'error' : ''}`}
                  placeholder="Enter your new password"
                />
                {errors.newPassword && <div className="form-error">{errors.newPassword}</div>}
                <div className="form-help">Password must be at least 8 characters long</div>
              </div>

              <div className="form-field">
                <label className="form-label required">Confirm New Password</label>
                <input
                  type="password"
                  name="confirmPassword"
                  value={passwordData.confirmPassword}
                  onChange={handlePasswordChange}
                  className={`form-input ${errors.confirmPassword ? 'error' : ''}`}
                  placeholder="Confirm your new password"
                />
                {errors.confirmPassword && <div className="form-error">{errors.confirmPassword}</div>}
              </div>

              <div style={{ marginTop: 'var(--spacing-lg)' }}>
                <button
                  onClick={handleChangePassword}
                  className="btn btn-primary"
                  disabled={loading || !passwordData.currentPassword || !passwordData.newPassword || !passwordData.confirmPassword}
                >
                  {loading ? (
                    <span style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-sm)' }}>
                      <span className="spinner"></span>
                      Changing Password...
                    </span>
                  ) : (
                    'Change Password'
                  )}
                </button>
              </div>

              {errors.password && (
                <div className="form-error" style={{ marginTop: 'var(--spacing-sm)' }}>
                  {errors.password}
                </div>
              )}
            </div>

            <div style={{ marginTop: 'var(--spacing-2xl)', padding: 'var(--spacing-lg)', backgroundColor: 'var(--color-gray-50)', borderRadius: 'var(--radius-md)' }}>
              <h4 style={{ fontSize: '1rem', fontWeight: '600', marginBottom: 'var(--spacing-sm)' }}>
                Security Tips
              </h4>
              <ul style={{ fontSize: '0.875rem', color: 'var(--color-gray-600)', lineHeight: '1.6', margin: 0, paddingLeft: 'var(--spacing-lg)' }}>
                <li>Use a strong password with mix of letters, numbers, and symbols</li>
                <li>Don't share your password with anyone</li>
                <li>Change your password regularly</li>
                <li>Log out from shared devices</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'preferences' && (
        <div className="card">
          <div className="card-header">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ fontSize: '1.125rem', fontWeight: '600' }}>Preferences</h3>
              <button
                onClick={handleSavePreferences}
                className="btn btn-primary btn-sm"
                disabled={loading}
              >
                {loading ? (
                  <span style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-sm)' }}>
                    <span className="spinner"></span>
                    Saving...
                  </span>
                ) : (
                  'Save Preferences'
                )}
              </button>
            </div>
          </div>
          <div className="card-body">
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 'var(--spacing-xl)' }}>
              <div>
                <h4 style={{ fontSize: '1rem', fontWeight: '600', marginBottom: 'var(--spacing-md)' }}>
                  Notifications
                </h4>
                <div className="checkbox-group">
                  <label className="checkbox-item">
                    <input
                      type="checkbox"
                      name="emailNotifications"
                      checked={preferences.emailNotifications}
                      onChange={handlePreferenceChange}
                      className="checkbox-input"
                    />
                    <span className="checkbox-label">
                      Email notifications for leave status updates
                    </span>
                  </label>

                  <label className="checkbox-item">
                    <input
                      type="checkbox"
                      name="leaveReminders"
                      checked={preferences.leaveReminders}
                      onChange={handlePreferenceChange}
                      className="checkbox-input"
                    />
                    <span className="checkbox-label">
                      Reminders for upcoming leaves
                    </span>
                  </label>

                  <label className="checkbox-item">
                    <input
                      type="checkbox"
                      name="weeklyReports"
                      checked={preferences.weeklyReports}
                      onChange={handlePreferenceChange}
                      className="checkbox-input"
                    />
                    <span className="checkbox-label">
                      Weekly leave balance reports
                    </span>
                  </label>
                </div>
              </div>

              <div>
                <h4 style={{ fontSize: '1rem', fontWeight: '600', marginBottom: 'var(--spacing-md)' }}>
                  Regional Settings
                </h4>
                <div className="form-field">
                  <label className="form-label">Language</label>
                  <select
                    name="language"
                    value={preferences.language}
                    onChange={handlePreferenceChange}
                    className="form-select"
                  >
                    <option value="en">English</option>
                    <option value="es">Spanish</option>
                    <option value="fr">French</option>
                    <option value="de">German</option>
                  </select>
                </div>

                <div className="form-field">
                  <label className="form-label">Time Zone</label>
                  <select
                    name="timeZone"
                    value={preferences.timeZone}
                    onChange={handlePreferenceChange}
                    className="form-select"
                  >
                    <option value="America/New_York">Eastern Time (UTC-5)</option>
                    <option value="America/Chicago">Central Time (UTC-6)</option>
                    <option value="America/Denver">Mountain Time (UTC-7)</option>
                    <option value="America/Los_Angeles">Pacific Time (UTC-8)</option>
                    <option value="Europe/London">London (UTC+0)</option>
                    <option value="Europe/Paris">Paris (UTC+1)</option>
                  </select>
                </div>
              </div>
            </div>

            {errors.preferences && (
              <div className="form-error" style={{ marginTop: 'var(--spacing-md)' }}>
                {errors.preferences}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Profile;
