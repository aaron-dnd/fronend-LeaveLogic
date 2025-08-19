import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';

const Sidebar = ({ collapsed, mobileOpen, onClose, user }) => {
  const location = useLocation();

  const navigationItems = [
    {
      section: 'Main',
      items: [
        {
          name: 'Dashboard',
          path: '/dashboard',
          icon: (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <rect x="3" y="3" width="7" height="9"></rect>
              <rect x="14" y="3" width="7" height="5"></rect>
              <rect x="14" y="12" width="7" height="9"></rect>
              <rect x="3" y="16" width="7" height="5"></rect>
            </svg>
          )
        },
        {
          name: 'My Leaves',
          path: '/leaves',
          icon: (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
              <line x1="16" y1="2" x2="16" y2="6"></line>
              <line x1="8" y1="2" x2="8" y2="6"></line>
              <line x1="3" y1="10" x2="21" y2="10"></line>
            </svg>
          ),
          badge: '3' // Example: number of pending leaves
        }
      ]
    },
    {
      section: 'Management',
      items: [
        {
          name: 'Approvals',
          path: '/approvals',
          icon: (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M9 11l3 3l8-8"></path>
              <path d="M21 12c0 4.97-4.03 9-9 9s-9-4.03-9-9s4.03-9 9-9c1.51 0 2.93.37 4.18 1.03"></path>
            </svg>
          ),
          badge: user?.role === 'manager' ? '5' : null // Only show for managers
        }
      ]
    },
    {
      section: 'Account',
      items: [
        {
          name: 'Profile',
          path: '/profile',
          icon: (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
              <circle cx="12" cy="7" r="4"></circle>
            </svg>
          )
        }
      ]
    }
  ];

  const handleItemClick = () => {
    if (window.innerWidth <= 768) {
      onClose();
    }
  };

  return (
    <div className={`sidebar ${collapsed ? 'collapsed' : ''} ${mobileOpen ? 'mobile-open' : ''}`}>
      {/* Sidebar Header */}
      <div className="sidebar-header">
        <div className="sidebar-logo">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2L2 7v10c0 5.55 3.84 12 9 12s9-6.45 9-12V7L12 2z"/>
          </svg>
          <span>LeaveLogic</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="sidebar-nav">
        {navigationItems.map((section, sectionIndex) => (
          <div key={sectionIndex} className="nav-section">
            <div className="nav-section-title">{section.section}</div>
            {section.items.map((item, itemIndex) => {
              // Only show approvals for managers
              if (item.name === 'Approvals' && user?.role !== 'manager') {
                return null;
              }

              return (
                <NavLink
                  key={itemIndex}
                  to={item.path}
                  className={({ isActive }) => 
                    `nav-item ${isActive ? 'active' : ''}`
                  }
                  onClick={handleItemClick}
                >
                  <span className="nav-item-icon">{item.icon}</span>
                  <span>{item.name}</span>
                  {item.badge && (
                    <span className="nav-item-badge">{item.badge}</span>
                  )}
                </NavLink>
              );
            })}
          </div>
        ))}
      </nav>

      {/* User info at bottom */}
      <div style={{ 
        marginTop: 'auto', 
        padding: 'var(--spacing-lg)', 
        borderTop: '1px solid var(--color-gray-200)'
      }}>
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          gap: 'var(--spacing-sm)' 
        }}>
          <div className="user-avatar" style={{ width: '36px', height: '36px' }}>
            {user?.name ? user.name.charAt(0).toUpperCase() : 'U'}
          </div>
          <div>
            <div className="text-sm font-medium text-gray-900">{user?.name || 'User'}</div>
            <div className="text-sm text-gray-500">{user?.department || 'Employee'}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
