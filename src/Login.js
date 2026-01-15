import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Login.css';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  // Hardcoded credentials
  const credentials = {
    citizen: {
      email: 'citizen@emergency.gov',
      password: 'citizen123'
    },
    government: {
      email: 'gov@emergency.gov', 
      password: 'gov123'
    },
    volunteer: {
      email: 'volunteer',
      password: '123'
    }
  };

  const handleLogin = () => {
    setError('');
    
    // Check citizen credentials
    if (email === credentials.citizen.email && password === credentials.citizen.password) {
      localStorage.setItem('userRole', 'Citizen');
      localStorage.setItem('userEmail', email);
      navigate('/citizen-dashboard');
      return;
    }
    
    // Check government credentials
    if (email === credentials.government.email && password === credentials.government.password) {
      localStorage.setItem('userRole', 'Government');
      localStorage.setItem('userEmail', email);
      navigate('/government-dashboard');
      return;
    }
    
    // Check volunteer credentials
    if (email === credentials.volunteer.email && password === credentials.volunteer.password) {
      localStorage.setItem('userRole', 'Volunteer');
      localStorage.setItem('userEmail', email);
      navigate('/volunteer-dashboard');
      return;
    }
    
    setError('Invalid email or password');
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h1>Emergency Response System</h1>
        <h2>Login</h2>
        
        <div className="form-group">
          <label htmlFor="email">Email:</label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            className="form-input"
          />
        </div>

        <div className="form-group">
          <label htmlFor="password">Password:</label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            className="form-input"
          />
        </div>

        {error && <div className="error-message">{error}</div>}

        <button 
          className="login-button" 
          onClick={handleLogin}
          disabled={!email || !password}
        >
          Login
        </button>

        <div className="demo-credentials">
          <h3>Demo Credentials:</h3>
          <div className="credential-item">
            <strong>Citizen:</strong> citizen@emergency.gov / citizen123
          </div>
          <div className="credential-item">
            <strong>Government:</strong> gov@emergency.gov / gov123
          </div>
          <div className="credential-item">
            <strong>Volunteer:</strong> volunteer / 123
          </div>
        </div>

      </div>
    </div>
  );
}

export default Login;
