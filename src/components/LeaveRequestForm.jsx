import React, { useState } from 'react';

const LeaveRequestForm = ({ onSubmit, onCancel, initialData = null }) => {
  const [formData, setFormData] = useState({
    leaveType: initialData?.leaveType || '',
    startDate: initialData?.startDate || '',
    endDate: initialData?.endDate || '',
    reason: initialData?.reason || '',
    emergencyContact: initialData?.emergencyContact || '',
    handoverNotes: initialData?.handoverNotes || '',
    attachments: []
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);

  const leaveTypes = [
    { value: 'annual', label: 'Annual Leave', icon: '🏖️' },
    { value: 'sick', label: 'Sick Leave', icon: '🏥' },
    { value: 'personal', label: 'Personal Leave', icon: '👤' },
    { value: 'maternity', label: 'Maternity Leave', icon: '👶' },
    { value: 'paternity', label: 'Paternity Leave', icon: '👨‍👶' },
    { value: 'emergency', label: 'Emergency Leave', icon: '🚨' },
    { value: 'bereavement', label: 'Bereavement Leave', icon: '💐' },
    { value: 'study', label: 'Study Leave', icon: '📚' }
  ];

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

  const handleFileUpload = (e) => {
    const files = Array.from(e.target.files);
    setFormData(prev => ({
      ...prev,
      attachments: [...prev.attachments, ...files]
    }));
  };

  const removeFile = (index) => {
    setFormData(prev => ({
      ...prev,
      attachments: prev.attachments.filter((_, i) => i !== index)
    }));
  };

  const calculateDays = () => {
    if (formData.startDate && formData.endDate) {
      const start = new Date(formData.startDate);
      const end = new Date(formData.endDate);
      const diffTime = Math.abs(end - start);
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
      return diffDays;
    }
    return 0;
  };

  const validateStep = (step) => {
    const newErrors = {};

    if (step === 1) {
      if (!formData.leaveType) newErrors.leaveType = 'Please select a leave type';
      if (!formData.startDate) newErrors.startDate = 'Start date is required';
      if (!formData.endDate) newErrors.endDate = 'End date is required';
      
      if (formData.startDate && formData.endDate) {
        if (new Date(formData.startDate) > new Date(formData.endDate)) {
          newErrors.endDate = 'End date must be after start date';
        }
        if (new Date(formData.startDate) < new Date()) {
          newErrors.startDate = 'Start date cannot be in the past';
        }
      }
    }

    if (step === 2) {
      if (!formData.reason.trim()) newErrors.reason = 'Please provide a reason for your leave';
      if (formData.reason.trim().length < 10) newErrors.reason = 'Please provide a more detailed reason (minimum 10 characters)';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => Math.min(prev + 1, 3));
    }
  };

  const handlePrevious = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateStep(2)) return;

    setLoading(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const leaveRequest = {
        ...formData,
        id: Date.now(),
        status: 'pending',
        submittedAt: new Date().toISOString(),
        days: calculateDays()
      };
      
      onSubmit(leaveRequest);
    } catch (error) {
      setErrors({ submit: 'Failed to submit leave request. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  const steps = [
    { number: 1, label: 'Leave Details' },
    { number: 2, label: 'Additional Info' },
    { number: 3, label: 'Review & Submit' }
  ];

  return (
    <div className="form-container">
      <div className="form-card">
        <div className="form-header">
          <h2>Request Leave</h2>
          <p>Fill out the form below to submit your leave request</p>
        </div>

        <div className="form-body">
          {/* Progress Steps */}
          <div className="form-progress">
            {steps.map((step) => (
              <div 
                key={step.number}
                className={`progress-step ${
                  step.number < currentStep ? 'completed' : 
                  step.number === currentStep ? 'active' : ''
                }`}
              >
                <div className="progress-number">
                  {step.number < currentStep ? (
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <polyline points="20,6 9,17 4,12"></polyline>
                    </svg>
                  ) : (
                    step.number
                  )}
                </div>
                <div className="progress-label">{step.label}</div>
              </div>
            ))}
          </div>

          <form onSubmit={handleSubmit} className={loading ? 'form-loading' : ''}>
            {/* Step 1: Leave Details */}
            {currentStep === 1 && (
              <div className="form-section">
                <div className="form-field">
                  <label className="form-label required">Leave Type</label>
                  <div style={{ 
                    display: 'grid', 
                    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
                    gap: 'var(--spacing-sm)' 
                  }}>
                    {leaveTypes.map((type) => (
                      <label key={type.value} className="radio-item">
                        <input
                          type="radio"
                          name="leaveType"
                          value={type.value}
                          checked={formData.leaveType === type.value}
                          onChange={handleChange}
                          className="radio-input"
                        />
                        <span className="radio-label">
                          <span style={{ marginRight: 'var(--spacing-xs)' }}>{type.icon}</span>
                          {type.label}
                        </span>
                      </label>
                    ))}
                  </div>
                  {errors.leaveType && <div className="form-error">{errors.leaveType}</div>}
                </div>

                <div className="form-row two-columns">
                  <div className="form-field">
                    <label className="form-label required">Start Date</label>
                    <input
                      type="date"
                      name="startDate"
                      value={formData.startDate}
                      onChange={handleChange}
                      className={`form-input ${errors.startDate ? 'error' : ''}`}
                      min={new Date().toISOString().split('T')[0]}
                    />
                    {errors.startDate && <div className="form-error">{errors.startDate}</div>}
                  </div>

                  <div className="form-field">
                    <label className="form-label required">End Date</label>
                    <input
                      type="date"
                      name="endDate"
                      value={formData.endDate}
                      onChange={handleChange}
                      className={`form-input ${errors.endDate ? 'error' : ''}`}
                      min={formData.startDate || new Date().toISOString().split('T')[0]}
                    />
                    {errors.endDate && <div className="form-error">{errors.endDate}</div>}
                  </div>
                </div>

                {formData.startDate && formData.endDate && (
                  <div className="card" style={{ 
                    backgroundColor: 'var(--color-primary-50)', 
                    padding: 'var(--spacing-md)',
                    textAlign: 'center'
                  }}>
                    <div style={{ fontSize: '1.25rem', fontWeight: '600', color: 'var(--color-primary-700)' }}>
                      {calculateDays()} {calculateDays() === 1 ? 'day' : 'days'}
                    </div>
                    <div style={{ fontSize: '0.875rem', color: 'var(--color-primary-600)' }}>
                      Total leave duration
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Step 2: Additional Information */}
            {currentStep === 2 && (
              <div className="form-section">
                <div className="form-field">
                  <label className="form-label required">Reason for Leave</label>
                  <textarea
                    name="reason"
                    value={formData.reason}
                    onChange={handleChange}
                    className={`form-textarea ${errors.reason ? 'error' : ''}`}
                    placeholder="Please provide a detailed reason for your leave request..."
                    rows={4}
                  />
                  {errors.reason && <div className="form-error">{errors.reason}</div>}
                  <div className="form-help">
                    Minimum 10 characters. Be specific about why you need this leave.
                  </div>
                </div>

                <div className="form-field">
                  <label className="form-label">Emergency Contact</label>
                  <input
                    type="tel"
                    name="emergencyContact"
                    value={formData.emergencyContact}
                    onChange={handleChange}
                    className="form-input"
                    placeholder="Phone number for emergencies during your leave"
                  />
                  <div className="form-help">
                    Optional: Provide a contact number in case of work emergencies
                  </div>
                </div>

                <div className="form-field">
                  <label className="form-label">Handover Notes</label>
                  <textarea
                    name="handoverNotes"
                    value={formData.handoverNotes}
                    onChange={handleChange}
                    className="form-textarea"
                    placeholder="Brief notes about work handover arrangements..."
                    rows={3}
                  />
                  <div className="form-help">
                    Mention any pending tasks or arrangements made for your absence
                  </div>
                </div>

                <div className="form-field">
                  <label className="form-label">Supporting Documents</label>
                  <div className="file-upload" onClick={() => document.getElementById('file-input').click()}>
                    <svg className="file-upload-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                      <polyline points="17,8 12,3 7,8"></polyline>
                      <line x1="12" y1="3" x2="12" y2="15"></line>
                    </svg>
                    <div className="file-upload-text">Click to upload documents</div>
                    <div className="file-upload-subtext">Medical certificates, approval letters, etc.</div>
                    <input
                      id="file-input"
                      type="file"
                      multiple
                      accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                      onChange={handleFileUpload}
                    />
                  </div>
                  
                  {formData.attachments.length > 0 && (
                    <div style={{ marginTop: 'var(--spacing-md)' }}>
                      {formData.attachments.map((file, index) => (
                        <div key={index} style={{ 
                          display: 'flex', 
                          alignItems: 'center', 
                          justifyContent: 'space-between',
                          padding: 'var(--spacing-sm)',
                          backgroundColor: 'var(--color-gray-50)',
                          borderRadius: 'var(--radius-md)',
                          marginBottom: 'var(--spacing-xs)'
                        }}>
                          <span style={{ fontSize: '0.875rem' }}>{file.name}</span>
                          <button
                            type="button"
                            onClick={() => removeFile(index)}
                            style={{ 
                              background: 'none', 
                              border: 'none', 
                              color: 'var(--color-error-500)',
                              cursor: 'pointer'
                            }}
                          >
                            Remove
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Step 3: Review */}
            {currentStep === 3 && (
              <div className="form-section">
                <h3 className="form-section-title">Review Your Request</h3>
                
                <div className="card">
                  <div className="card-body">
                    <div style={{ display: 'grid', gap: 'var(--spacing-md)' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ fontWeight: '500' }}>Leave Type:</span>
                        <span>{leaveTypes.find(t => t.value === formData.leaveType)?.label}</span>
                      </div>
                      
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ fontWeight: '500' }}>Duration:</span>
                        <span>{formData.startDate} to {formData.endDate} ({calculateDays()} days)</span>
                      </div>
                      
                      <div>
                        <div style={{ fontWeight: '500', marginBottom: 'var(--spacing-xs)' }}>Reason:</div>
                        <p style={{ 
                          backgroundColor: 'var(--color-gray-50)', 
                          padding: 'var(--spacing-sm)',
                          borderRadius: 'var(--radius-md)',
                          fontSize: '0.875rem',
                          margin: 0
                        }}>
                          {formData.reason}
                        </p>
                      </div>

                      {formData.emergencyContact && (
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <span style={{ fontWeight: '500' }}>Emergency Contact:</span>
                          <span>{formData.emergencyContact}</span>
                        </div>
                      )}

                      {formData.attachments.length > 0 && (
                        <div>
                          <div style={{ fontWeight: '500', marginBottom: 'var(--spacing-xs)' }}>Attachments:</div>
                          <div style={{ fontSize: '0.875rem', color: 'var(--color-gray-600)' }}>
                            {formData.attachments.length} file(s) attached
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {errors.submit && (
                  <div className="form-error" style={{ marginTop: 'var(--spacing-md)' }}>
                    {errors.submit}
                  </div>
                )}
              </div>
            )}

            {/* Form Actions */}
            <div className="form-actions space-between">
              <div>
                {currentStep > 1 && (
                  <button
                    type="button"
                    onClick={handlePrevious}
                    className="btn btn-secondary"
                    disabled={loading}
                  >
                    Previous
                  </button>
                )}
              </div>
              
              <div style={{ display: 'flex', gap: 'var(--spacing-sm)' }}>
                <button
                  type="button"
                  onClick={onCancel}
                  className="btn btn-secondary"
                  disabled={loading}
                >
                  Cancel
                </button>
                
                {currentStep < 3 ? (
                  <button
                    type="button"
                    onClick={handleNext}
                    className="btn btn-primary"
                    disabled={loading}
                  >
                    Next
                  </button>
                ) : (
                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={loading}
                  >
                    {loading ? (
                      <span style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-sm)' }}>
                        <span className="spinner"></span>
                        Submitting...
                      </span>
                    ) : (
                      'Submit Request'
                    )}
                  </button>
                )}
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default LeaveRequestForm;
