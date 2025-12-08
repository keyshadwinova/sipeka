import { useState } from 'react';
import { Alert, Button, Form } from 'react-bootstrap';
import { FaEye, FaEyeSlash } from 'react-icons/fa';

const LoginForm = ({ onSubmit, loading, onToggleMode }) => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    // Clear error when user starts typing
    if (error) setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.email || !formData.password) {
      setError('Harap lengkapi semua kolom');
      return;
    }
    
    onSubmit(formData);
  };

  return (
    <div style={{
           width: '300px',
           border: '2px solid #007bff',
           borderRadius: '15px',
           padding: '20px',
           backgroundColor: '#ffffff'
         }}>
      {/* Header */}
      <div className="text-center mb-3">
        <h4 className="fw-bold text-dark mb-2">Hello! Welcome back.</h4>
        <p className="text-muted mb-0">Login with the data you entered during Registration.</p>
      </div>

      {/* Error Alert */}
      {error && (
        <Alert variant="danger" className="py-2 small">
          {error}
        </Alert>
      )}

      {/* Login Form */}
      <Form onSubmit={handleSubmit}>
        {/* Email Field */}
        <Form.Group className="mb-2">
          <Form.Label className="text-primary fw-semibold">Email Address <span className="text-danger">*</span></Form.Label>
          <Form.Control
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="fatima001@gmail.com"
            className="py-2"
            style={{ 
              borderRadius: '8px',
              border: '2px solid #ced4da',
              fontSize: '14px'
            }}
            required
          />
        </Form.Group>

        {/* Password Field */}
        <Form.Group className="mb-2">
          <Form.Label className="text-primary fw-semibold">Password <span className="text-danger">*</span></Form.Label>
          <div className="position-relative">
            <Form.Control
              type={showPassword ? 'text' : 'password'}
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="••••••••••••••••"
              className="py-2 pe-5"
              style={{ 
                borderRadius: '8px',
                border: '2px solid #ced4da',
                fontSize: '14px'
              }}
              required
            />
            <Button
              variant="link"
              className="position-absolute end-0 top-50 translate-middle-y me-2 p-0"
              onClick={() => setShowPassword(!showPassword)}
              style={{ 
                border: 'none',
                background: 'none',
                zIndex: 5
              }}
            >
              {showPassword ? <FaEyeSlash className="text-muted" /> : <FaEye className="text-primary" />}
            </Button>
          </div>
        </Form.Group>

        {/* Forgot Password Link */}
        <div className="text-end mb-2">
          <Button 
            variant="link" 
            className="p-0 text-primary text-decoration-none fw-normal"
            style={{ fontSize: '14px' }}
            onClick={() => alert('Forgot Password feature coming soon')}
          >
            Forgot Password?
          </Button>
        </div>

        {/* Login Button */}
        <Button 
          type="submit" 
          className="w-100 py-2 fw-bold text-white mb-2"
          style={{ 
            backgroundColor: '#007bff',
            borderRadius: '8px',
            border: 'none',
            fontSize: '16px'
          }}
          disabled={loading}
        >
          {loading ? (
            <>
              <span className="spinner-border spinner-border-sm me-2" role="status"></span>
              Logging in...
            </>
          ) : (
            'Login Now'
          )}
        </Button>

        {/* Register Link */}
        <div className="text-center">
          <span className="text-muted" style={{ fontSize: '14px' }}>Don't have an Account? </span>
          <Button 
            variant="link" 
            className="p-0 text-primary text-decoration-none fw-bold"
            style={{ fontSize: '14px' }}
            onClick={() => {
              if (onToggleMode) {
                onToggleMode();
              } else {
                window.history.pushState({}, '', '/register');
                window.location.reload();
              }
            }}
          >
            REGISTER
          </Button>
        </div>
      </Form>
    </div>
  );
};

export default LoginForm;