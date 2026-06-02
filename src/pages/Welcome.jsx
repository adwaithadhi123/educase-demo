import React from 'react';

const Welcome = ({ onNavigate }) => {
  return (
    <div style={styles.container}>
      {/* Top Spacer / Empty Space (approx 60% height) */}
      <div style={styles.topSpacer}></div>

      {/* Content Area (Text & Buttons) */}
      <div style={styles.contentArea}>
        <h1 style={styles.title}>Welcome to PopX</h1>
        
        <p style={styles.description}>
          Lorem ipsum dolor sit amet,<br />
          consectetur adipiscing elit,
        </p>

        {/* Buttons */}
        <div style={styles.buttonGroup}>
          <button 
            onClick={() => onNavigate('signup')} 
            style={styles.createBtn}
          >
            Create Account
          </button>
          
          <button 
            onClick={() => onNavigate('login')} 
            style={styles.loginBtn}
          >
            Already Registered? Login
          </button>
        </div>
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
    padding: '24px',
    justifyContent: 'space-between',
    background: '#F8F9FD',
    userSelect: 'none',
  },
  topSpacer: {
    flex: 1,
  },
  contentArea: {
    display: 'flex',
    flexDirection: 'column',
    marginTop: 'auto',
    width: '100%',
  },
  title: {
    fontSize: '26px',
    fontWeight: '800',
    color: 'var(--text-dark)',
    lineHeight: '1.2',
    letterSpacing: '-0.3px',
    marginBottom: '10px',
    textAlign: 'left',
  },
  description: {
    fontSize: '14.5px',
    color: 'var(--text-muted)',
    lineHeight: '1.45',
    textAlign: 'left',
    marginBottom: '28px',
    fontWeight: '400',
  },
  buttonGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
    width: '100%',
    marginBottom: '8px',
  },
  createBtn: {
    width: '100%',
    height: '46px',
    backgroundColor: 'var(--primary)',
    color: '#ffffff',
    fontSize: '14.5px',
    fontWeight: '600',
    borderRadius: 'var(--border-radius)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    boxShadow: '0 4px 12px rgba(108, 37, 233, 0.15)',
  },
  loginBtn: {
    width: '100%',
    height: '46px',
    backgroundColor: 'var(--secondary)',
    color: 'var(--text-dark)',
    fontSize: '14.5px',
    fontWeight: '600',
    borderRadius: 'var(--border-radius)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
};

export default Welcome;
