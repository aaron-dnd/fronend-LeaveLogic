import React from 'react';

const Home = ({ user }) => {
  const currentDate = new Date();
  const currentMonth = currentDate.toLocaleString('default', { month: 'long' });
  const currentYear = currentDate.getFullYear();

  const features = [
    {
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
          <line x1="16" y1="2" x2="16" y2="6"></line>
          <line x1="8" y1="2" x2="8" y2="6"></line>
          <line x1="3" y1="10" x2="21" y2="10"></line>
        </svg>
      ),
      title: 'Easy Leave Requests',
      description: 'Submit leave requests with just a few clicks. Track status in real-time.'
    },
    {
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <polyline points="20,6 9,17 4,12"></polyline>
        </svg>
      ),
      title: 'Quick Approvals',
      description: 'Managers can approve or reject requests instantly with detailed feedback.'
    },
    {
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <line x1="18" y1="20" x2="18" y2="10"></line>
          <line x1="12" y1="20" x2="12" y2="4"></line>
          <line x1="6" y1="20" x2="6" y2="14"></line>
        </svg>
      ),
      title: 'Analytics & Reports',
      description: 'Get insights into leave patterns and team availability.'
    },
    {
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"></path>
          <rect x="8" y="2" width="8" height="4" rx="1" ry="1"></rect>
        </svg>
      ),
      title: 'Smart Notifications',
      description: 'Stay updated with email and in-app notifications for all leave activities.'
    }
  ];

  const recentUpdates = [
    {
      date: 'March 2025',
      title: 'Enhanced Dashboard',
      description: 'New analytics and improved user experience'
    },
    {
      date: 'February 2025',
      title: 'Mobile App Launch',
      description: 'Manage leaves on-the-go with our new mobile app'
    },
    {
      date: 'January 2025',
      title: 'Integration Updates',
      description: 'Better integration with HR systems and calendar apps'
    }
  ];

  return (
    <div className="dashboard-container">
      {/* Welcome Section */}
      <div style={{ 
        background: 'linear-gradient(135deg, var(--color-primary-600), var(--color-primary-700))',
        borderRadius: 'var(--radius-xl)',
        color: 'white',
        padding: 'var(--spacing-2xl)',
        marginBottom: 'var(--spacing-xl)',
        textAlign: 'center'
      }}>
        <div style={{ maxWidth: '600px', margin: '0 auto' }}>
          <h1 style={{ 
            fontSize: '2.5rem', 
            fontWeight: '700', 
            marginBottom: 'var(--spacing-md)',
            color: 'white'
          }}>
            Welcome to LeaveLogic
          </h1>
          <p style={{ 
            fontSize: '1.125rem', 
            opacity: 0.9,
            marginBottom: 'var(--spacing-xl)',
            color: 'white'
          }}>
            Streamline your leave management process with our modern, intuitive platform designed for teams of all sizes.
          </p>
          <div style={{ display: 'flex', gap: 'var(--spacing-md)', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button className="btn" style={{ 
              backgroundColor: 'white', 
              color: 'var(--color-primary-700)',
              border: 'none'
            }}>
              Get Started
            </button>
            <button className="btn" style={{ 
              backgroundColor: 'transparent', 
              color: 'white',
              border: '2px solid white'
            }}>
              Learn More
            </button>
          </div>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="stats-grid" style={{ marginBottom: 'var(--spacing-2xl)' }}>
        <div className="card" style={{ textAlign: 'center', padding: 'var(--spacing-xl)' }}>
          <div style={{ fontSize: '3rem', fontWeight: '700', color: 'var(--color-primary-600)', marginBottom: 'var(--spacing-sm)' }}>
            99.9%
          </div>
          <div style={{ fontSize: '1.125rem', fontWeight: '600', color: 'var(--color-gray-900)', marginBottom: 'var(--spacing-xs)' }}>
            Uptime
          </div>
          <div style={{ fontSize: '0.875rem', color: 'var(--color-gray-600)' }}>
            Reliable service you can count on
          </div>
        </div>

        <div className="card" style={{ textAlign: 'center', padding: 'var(--spacing-xl)' }}>
          <div style={{ fontSize: '3rem', fontWeight: '700', color: 'var(--color-success-500)', marginBottom: 'var(--spacing-sm)' }}>
            10k+
          </div>
          <div style={{ fontSize: '1.125rem', fontWeight: '600', color: 'var(--color-gray-900)', marginBottom: 'var(--spacing-xs)' }}>
            Happy Users
          </div>
          <div style={{ fontSize: '0.875rem', color: 'var(--color-gray-600)' }}>
            Trusted by companies worldwide
          </div>
        </div>

        <div className="card" style={{ textAlign: 'center', padding: 'var(--spacing-xl)' }}>
          <div style={{ fontSize: '3rem', fontWeight: '700', color: 'var(--color-warning-500)', marginBottom: 'var(--spacing-sm)' }}>
            24/7
          </div>
          <div style={{ fontSize: '1.125rem', fontWeight: '600', color: 'var(--color-gray-900)', marginBottom: 'var(--spacing-xs)' }}>
            Support
          </div>
          <div style={{ fontSize: '0.875rem', color: 'var(--color-gray-600)' }}>
            Always here to help you
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="card" style={{ marginBottom: 'var(--spacing-2xl)' }}>
        <div className="card-header" style={{ textAlign: 'center' }}>
          <h2 style={{ fontSize: '2rem', fontWeight: '700', marginBottom: 'var(--spacing-sm)' }}>
            Why Choose LeaveLogic?
          </h2>
          <p style={{ fontSize: '1.125rem', color: 'var(--color-gray-600)' }}>
            Powerful features designed to make leave management effortless
          </p>
        </div>
        <div className="card-body">
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', 
            gap: 'var(--spacing-xl)' 
          }}>
            {features.map((feature, index) => (
              <div key={index} style={{ 
                textAlign: 'center',
                padding: 'var(--spacing-lg)'
              }}>
                <div style={{ 
                  width: '64px', 
                  height: '64px', 
                  backgroundColor: 'var(--color-primary-100)', 
                  color: 'var(--color-primary-600)',
                  borderRadius: 'var(--radius-xl)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto var(--spacing-md)'
                }}>
                  {feature.icon}
                </div>
                <h3 style={{ 
                  fontSize: '1.25rem', 
                  fontWeight: '600', 
                  marginBottom: 'var(--spacing-sm)',
                  color: 'var(--color-gray-900)'
                }}>
                  {feature.title}
                </h3>
                <p style={{ 
                  color: 'var(--color-gray-600)',
                  lineHeight: '1.6'
                }}>
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Updates */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: 'var(--spacing-xl)' }}>
        {/* What's New */}
        <div className="card">
          <div className="card-header">
            <h3 style={{ fontSize: '1.25rem', fontWeight: '600' }}>What's New</h3>
          </div>
          <div className="card-body">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-lg)' }}>
              {recentUpdates.map((update, index) => (
                <div key={index} style={{ 
                  display: 'flex', 
                  gap: 'var(--spacing-md)',
                  paddingBottom: 'var(--spacing-lg)',
                  borderBottom: index < recentUpdates.length - 1 ? '1px solid var(--color-gray-200)' : 'none'
                }}>
                  <div style={{ 
                    minWidth: '80px',
                    fontSize: '0.75rem',
                    fontWeight: '600',
                    color: 'var(--color-primary-600)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em'
                  }}>
                    {update.date}
                  </div>
                  <div>
                    <h4 style={{ 
                      fontSize: '1rem', 
                      fontWeight: '600',
                      marginBottom: 'var(--spacing-xs)',
                      color: 'var(--color-gray-900)'
                    }}>
                      {update.title}
                    </h4>
                    <p style={{ 
                      fontSize: '0.875rem',
                      color: 'var(--color-gray-600)',
                      lineHeight: '1.5'
                    }}>
                      {update.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Getting Started */}
        <div className="card">
          <div className="card-header">
            <h3 style={{ fontSize: '1.25rem', fontWeight: '600' }}>Getting Started</h3>
          </div>
          <div className="card-body">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-md)' }}>
              <div style={{ 
                display: 'flex', 
                alignItems: 'center',
                gap: 'var(--spacing-sm)',
                padding: 'var(--spacing-md)',
                backgroundColor: 'var(--color-gray-50)',
                borderRadius: 'var(--radius-md)'
              }}>
                <div style={{ 
                  width: '32px', 
                  height: '32px',
                  backgroundColor: 'var(--color-primary-600)',
                  color: 'white',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '0.875rem',
                  fontWeight: '600'
                }}>
                  1
                </div>
                <div>
                  <div style={{ fontWeight: '500', fontSize: '0.875rem' }}>Complete your profile</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--color-gray-600)' }}>Add your details and preferences</div>
                </div>
              </div>

              <div style={{ 
                display: 'flex', 
                alignItems: 'center',
                gap: 'var(--spacing-sm)',
                padding: 'var(--spacing-md)',
                backgroundColor: 'var(--color-gray-50)',
                borderRadius: 'var(--radius-md)'
              }}>
                <div style={{ 
                  width: '32px', 
                  height: '32px',
                  backgroundColor: 'var(--color-primary-600)',
                  color: 'white',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '0.875rem',
                  fontWeight: '600'
                }}>
                  2
                </div>
                <div>
                  <div style={{ fontWeight: '500', fontSize: '0.875rem' }}>Submit your first leave</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--color-gray-600)' }}>Try out the leave request process</div>
                </div>
              </div>

              <div style={{ 
                display: 'flex', 
                alignItems: 'center',
                gap: 'var(--spacing-sm)',
                padding: 'var(--spacing-md)',
                backgroundColor: 'var(--color-gray-50)',
                borderRadius: 'var(--radius-md)'
              }}>
                <div style={{ 
                  width: '32px', 
                  height: '32px',
                  backgroundColor: 'var(--color-primary-600)',
                  color: 'white',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '0.875rem',
                  fontWeight: '600'
                }}>
                  3
                </div>
                <div>
                  <div style={{ fontWeight: '500', fontSize: '0.875rem' }}>Explore the dashboard</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--color-gray-600)' }}>Get familiar with all features</div>
                </div>
              </div>
            </div>

            <div style={{ marginTop: 'var(--spacing-lg)' }}>
              <button className="btn btn-primary" style={{ width: '100%' }}>
                Start Your Journey
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
