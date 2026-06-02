import React, { useState } from 'react';
import FloatingInput from '../components/FloatingInput';
import { ArrowLeft } from 'lucide-react';

const Login = ({ onNavigate, onLoginSuccess }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Please fill in all fields.');
      return;
    }

    // Retrieve registered users from localStorage
    const users = JSON.parse(localStorage.getItem('popx_users') || '[]');
    
    // Find matching user
    const matchedUser = users.find(
      (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    );

    if (matchedUser) {
      onLoginSuccess(matchedUser);
      onNavigate('profile');
    } else {
      setError('Invalid email or password.');
    }
  };

  return (
    <div style={styles.container}>
      {/* Top Header Row with Back Arrow */}
      <div style={styles.header}>
        <button onClick={() => onNavigate('welcome')} style={styles.backBtn} aria-label="Go Back">
          <ArrowLeft size={20} strokeWidth={2.5} style={styles.arrow} />
        </button>
      </div>

      {/* Main Form content */}
      <div style={styles.content}>
        <h1 style={styles.title}>Signin to your PopX account</h1>
        <p style={styles.subtitle}>
          Lorem ipsum dolor sit amet,<br />
          consectetur adipiscing elit,
        </p>

        {error && <div style={styles.errorAlert}>{error}</div>}

        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.inputGroup}>
            <FloatingInput
              label="Email address"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            
            <FloatingInput
              label="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button 
            type="submit" 
            style={{
              ...styles.loginBtn,
              opacity: (email && password) ? 1 : 0.7,
            }}
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    height: '100%',
    width: '100%',
    background: '#F8F9FD',
    padding: '32px 20px 24px 20px',
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    height: '40px',
    marginBottom: '8px',
  },
  backBtn: {
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    padding: '4px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'background-color 0.2s',
    outline: 'none',
    '&:hover': {
      backgroundColor: 'rgba(0, 0, 0, 0.05)',
    },
  },
  arrow: {
    color: 'var(--text-dark)',
  },
  content: {
    display: 'flex',
    flexDirection: 'column',
    flex: 1,
    marginTop: '4px',
  },
  title: {
    fontSize: '20px',
    fontWeight: '800',
    color: 'var(--text-dark)',
    lineHeight: '1.25',
    letterSpacing: '-0.2px',
    marginBottom: '8px',
    textAlign: 'left',
  },
  subtitle: {
    fontSize: '14px',
    color: 'var(--text-muted)',
    lineHeight: '1.4',
    textAlign: 'left',
    marginBottom: '26px',
    fontWeight: '400',
  },
  errorAlert: {
    backgroundColor: 'rgba(255, 59, 48, 0.08)',
    border: '1px solid rgba(255, 59, 48, 0.15)',
    color: '#ff3b30',
    fontSize: '13px',
    fontWeight: '500',
    padding: '10px 12px',
    borderRadius: '6px',
    marginBottom: '16px',
    textAlign: 'left',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    flex: 1,
  },
  inputGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
    width: '100%',
  },
  loginBtn: {
    width: '100%',
    height: '46px',
    backgroundColor: 'var(--primary)',
    color: '#ffffff',
    fontSize: '14px',
    fontWeight: '600',
    borderRadius: 'var(--border-radius)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 'auto',
    marginBottom: '8px',
    boxShadow: '0 4px 12px rgba(108, 37, 233, 0.15)',
  },
};

export default Login;
