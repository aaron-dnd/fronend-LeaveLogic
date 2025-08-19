import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';

const Navbar = ({ user, onToggleSidebar, onToggleMobileMenu, onLogout }) => {
  const location = useLocation();
  const [searchQuery, setSearchQuery] = useState('');
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const getPageTitle = () => {
    switch (location.pathname) {
      case '/dashboard':
        return 'Dashboard';
      case '/leaves':
        return 'My Leaves';
      case '/approvals':
        return 'Approvals';
      case '/profile':
        return 'Profile';
      case '/home':
        return 'Home';
      default:
        return 'LeaveLogic';
    }
  };

  const getBreadcrumb = () => {
    const paths = location.pathname.split('/').filter(Boolean);
    return paths.map(path => path.charAt(0).toUpperCase() + path.slice(1)).join(' > ');
  };

  const handleSearch = (e) => {
    e.preventDefault();
    // Implement search functionality
    console.log('Searching for:', searchQuery);
  };

  const handleProfileMenuToggle = () => {
    setShowProfileMenu(!showProfileMenu);
  };

  return (
    <nav className="navbar">
      <div className="navbar-left">
        {/* Mobile menu button */}
        <button 
          className="mobile-menu-button"
          onClick={onToggleMobileMenu}
          aria-label="Toggle mobile menu"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M3 12H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M3 6H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M3 18H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>

        <div className="navbar-title">
          <h1>{getPageTitle()}</h1>
          <div className="navbar-breadcrumb">
            <span>LeaveLogic</span>
            <span className="breadcrumb-separator">›</span>
            <span>{getBreadcrumb()}</span>
          </div>
        </div>
      </div>

      <div className="navbar-right">
        {/* Search */}
        <form className="navbar-search" onSubmit={handleSearch}>
          <svg className="navbar-search-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            placeholder="Search leaves, approvals..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </form>

        <div className="navbar-actions">
          {/* Notifications */}
          <button className="navbar-notification" aria-label="Notifications">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
            </svg>
            <span className="notification-badge"></span>
          </button>

          {/* User Profile */}
          <div className="user-profile-container" style={{ position: 'relative' }}>
            <div 
              className="user-profile"
              onClick={handleProfileMenuToggle}
            >
              <div className="user-avatar">
                {user?.name ? user.name.charAt(0).toUpperCase() : 'U'}
              </div>
              <div className="user-info">
                <div className="user-name">{user?.name || 'User'}</div>
                <div className="user-role">{user?.role || 'Employee'}</div>
              </div>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <polyline points="6,9 12,15 18,9"></polyline>
              </svg>
            </div>

            {/* Profile Dropdown */}
            {showProfileMenu && (
              <div 
                className="profile-dropdown"
                style={{
                  position: 'absolute',
                  top: '100%',
                  right: 0,
                  marginTop: '8px',
                  minWidth: '200px',
                  backgroundColor: 'white',
                  borderRadius: 'var(--radius-lg)',
                  boxShadow: 'var(--shadow-xl)',
                  border: '1px solid var(--color-gray-200)',
                  zIndex: 50,
                  padding: 'var(--spacing-sm) 0'
                }}
              >
                <div style={{ padding: '0 var(--spacing-md) var(--spacing-sm)', borderBottom: '1px solid var(--color-gray-100)' }}>
                  <div className="text-sm font-medium text-gray-900">{user?.name}</div>
                  <div className="text-sm text-gray-500">{user?.email}</div>
                </div>
                
                <button
                  className="profile-menu-item"
                  style={{
                    width: '100%',
                    padding: 'var(--spacing-sm) var(--spacing-md)',
                    textAlign: 'left',
                    fontSize: '0.875rem',
                    color: 'var(--color-gray-700)',
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    transition: 'background-color 0.15s'
                  }}
                  onMouseOver={(e) => e.target.style.backgroundColor = 'var(--color-gray-50)'}
                  onMouseOut={(e) => e.target.style.backgroundColor = 'transparent'}
                >
                  View Profile
                </button>
                
                <button
                  className="profile-menu-item"
                  style={{
                    width: '100%',
                    padding: 'var(--spacing-sm) var(--spacing-md)',
                    textAlign: 'left',
                    fontSize: '0.875rem',
                    color: 'var(--color-gray-700)',
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    transition: 'background-color 0.15s'
                  }}
                  onMouseOver={(e) => e.target.style.backgroundColor = 'var(--color-gray-50)'}
                  onMouseOut={(e) => e.target.style.backgroundColor = 'transparent'}
                >
                  Settings
                </button>
                
                <div style={{ height: '1px', backgroundColor: 'var(--color-gray-100)', margin: 'var(--spacing-sm) 0' }}></div>
                
                <button
                  onClick={onLogout}
                  style={{
                    width: '100%',
                    padding: 'var(--spacing-sm) var(--spacing-md)',
                    textAlign: 'left',
                    fontSize: '0.875rem',
                    color: 'var(--color-error-500)',
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    transition: 'background-color 0.15s'
                  }}
                  onMouseOver={(e) => e.target.style.backgroundColor = 'var(--color-gray-50)'}
                  onMouseOut={(e) => e.target.style.backgroundColor = 'transparent'}
                >
                  Sign out
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
