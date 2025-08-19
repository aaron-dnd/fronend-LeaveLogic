import React, { useState } from 'react';

const Login = ({ onLogin }) => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validate()) return;

    setLoading(true);

    // Simulate API call
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Mock user data - in real app, this would come from API
      const mockUser = {
        id: 1,
        name: 'John Doe',
        email: formData.email,
        role: formData.email.includes('manager') ? 'manager' : 'employee',
        department: 'Engineering',
        avatar: null
      };

      const mockToken = 'mock-jwt-token-' + Date.now();
      
      onLogin(mockUser, mockToken);
    } catch (error) {
      setErrors({ submit: 'Login failed. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  // Inline styles to ensure proper centering
  const containerStyle = {
    minHeight: '100vh',
    width: '100vw',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'linear-gradient(135deg, var(--color-primary-600), var(--color-primary-700))',
    padding: 'var(--spacing-md)',
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0
  };

  const formCardStyle = {
    width: '100%',
    maxWidth: '400px',
    backgroundColor: 'white',
    borderRadius: 'var(--radius-lg)',
    boxShadow: 'var(--shadow-xl)',
    border: 'none',
    overflow: 'hidden'
  };

  return (
    <div style={containerStyle}>
      <div className="form-card" style={formCardStyle}>
        <div className="form-header">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 'var(--spacing-md)' }}>
            <svg width="48" height="48" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2L2 7v10c0 5.55 3.84 12 9 12s9-6.45 9-12V7L12 2z"/>
            </svg>
          </div>
          <h2>Welcome to LeaveLogic</h2>
          <p>Sign in to manage your leaves and approvals</p>
        </div>

        <div className="form-body">
          <form onSubmit={handleSubmit} className={loading ? 'form-loading' : ''}>
            <div className="form-field">
              <label className="form-label required">Email Address</label>
              <input
                type="email"
                name="email"
                className={`form-input ${errors.email ? 'error' : ''}`}
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                disabled={loading}
              />
              {errors.email && <div className="form-error">{errors.email}</div>}
            </div>

            <div className="form-field">
              <label className="form-label required">Password</label>
              <input
                type="password"
                name="password"
                className={`form-input ${errors.password ? 'error' : ''}`}
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleChange}
                disabled={loading}
              />
              {errors.password && <div className="form-error">{errors.password}</div>}
            </div>

            {errors.submit && (
              <div className="form-error" style={{ marginBottom: 'var(--spacing-md)' }}>
                {errors.submit}
              </div>
            )}

            <button 
              type="submit" 
              className={`btn btn-primary btn-lg ${loading ? 'loading' : ''}`}
              style={{ width: '100%' }}
              disabled={loading}
            >
              {loading ? (
                <span style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-sm)' }}>
                  <span className="spinner"></span>
                  Signing in...
                </span>
              ) : (
                'Sign In'
              )}
            </button>
          </form>

          {/* Demo credentials */}
          <div style={{ 
            marginTop: 'var(--spacing-xl)', 
            padding: 'var(--spacing-md)', 
            backgroundColor: 'var(--color-gray-50)', 
            borderRadius: 'var(--radius-md)',
            fontSize: '0.75rem',
            color: 'var(--color-gray-600)'
          }}>
            <div style={{ fontWeight: '600', marginBottom: 'var(--spacing-xs)' }}>Demo Credentials:</div>
            <div>Employee: employee@company.com / password123</div>
            <div>Manager: manager@company.com / password123</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
