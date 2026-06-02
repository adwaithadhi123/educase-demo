import React, { useState } from 'react';
import FloatingInput from '../components/FloatingInput';
import { ArrowLeft } from 'lucide-react';

const Signup = ({ onNavigate, onSignupSuccess }) => {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [isAgency, setIsAgency] = useState('No'); // Default to 'No'

  // Errors state
  const [errors, setErrors] = useState({});
  const [generalError, setGeneralError] = useState('');

  const validate = () => {
    const tempErrors = {};
    
    if (!fullName.trim()) tempErrors.fullName = 'Full Name is required.';
    
    if (!phone.trim()) {
      tempErrors.phone = 'Phone number is required.';
    } else if (!/^\d{10,12}$/.test(phone.replace(/\D/g, ''))) {
      tempErrors.phone = 'Please enter a valid phone number (10-12 digits).';
    }

    if (!email.trim()) {
      tempErrors.email = 'Email address is required.';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      tempErrors.email = 'Please enter a valid email address.';
    }

    if (!password.trim()) {
      tempErrors.password = 'Password is required.';
    } else if (password.length < 6) {
      tempErrors.password = 'Password must be at least 6 characters.';
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setGeneralError('');

    if (!validate()) {
      return;
    }

    // Check if email already exists
    const users = JSON.parse(localStorage.getItem('popx_users') || '[]');
    const emailExists = users.some(
      (u) => u.email.toLowerCase() === email.trim().toLowerCase()
    );

    if (emailExists) {
      setErrors({ email: 'This email is already registered.' });
      return;
    }

    // Register user profile
    const newUser = {
      id: Date.now().toString(),
      fullName: fullName.trim(),
      phone: phone.trim(),
      email: email.trim(),
      password, // In a real app we'd hash, but for mock client persistence this is standard
      companyName: companyName.trim(),
      isAgency,
    };

    // Store in localStorage
    users.push(newUser);
    localStorage.setItem('popx_users', JSON.stringify(users));

    // Save success and navigate
    onSignupSuccess(newUser);
    onNavigate('profile');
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
        <h1 style={styles.title}>Create your<br />PopX account</h1>

        {generalError && <div style={styles.generalError}>{generalError}</div>}

        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.inputGroup}>
            <FloatingInput
              label="Full Name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
              error={errors.fullName}
            />

            <FloatingInput
              label="Phone number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
              error={errors.phone}
            />

            <FloatingInput
              label="Email address"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              error={errors.email}
            />

            <FloatingInput
              label="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              error={errors.password}
            />

            <FloatingInput
              label="Company name"
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              error={errors.companyName}
            />

            {/* Custom Radio Button Row for Agency */}
            <div style={styles.radioSection}>
              <span style={styles.radioLabel}>Are you a agency? <span style={{ color: '#ff3b30' }}>*</span></span>
              
              <div style={styles.radioRow}>
                <label style={styles.radioOption}>
                  <input
                    type="radio"
                    name="isAgency"
                    value="Yes"
                    checked={isAgency === 'Yes'}
                    onChange={() => setIsAgency('Yes')}
                    style={styles.hiddenRadio}
                  />
                  <span style={{
                    ...styles.customRadio,
                    borderColor: isAgency === 'Yes' ? 'var(--primary)' : 'var(--border-color)',
                  }}>
                    {isAgency === 'Yes' && <span style={styles.radioDot} />}
                  </span>
                  <span style={styles.optionText}>Yes</span>
                </label>

                <label style={styles.radioOption}>
                  <input
                    type="radio"
                    name="isAgency"
                    value="No"
                    checked={isAgency === 'No'}
                    onChange={() => setIsAgency('No')}
                    style={styles.hiddenRadio}
                  />
                  <span style={{
                    ...styles.customRadio,
                    borderColor: isAgency === 'No' ? 'var(--primary)' : 'var(--border-color)',
                  }}>
                    {isAgency === 'No' && <span style={styles.radioDot} />}
                  </span>
                  <span style={styles.optionText}>No</span>
                </label>
              </div>
            </div>
          </div>

          <button type="submit" style={styles.submitBtn}>
            Create Account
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
    marginBottom: '24px',
    textAlign: 'left',
  },
  generalError: {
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
    gap: '18px',
    width: '100%',
  },
  radioSection: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    textAlign: 'left',
    marginTop: '4px',
  },
  radioLabel: {
    fontSize: '13.5px',
    color: 'var(--text-dark)',
    fontWeight: '500',
  },
  radioRow: {
    display: 'flex',
    gap: '24px',
    alignItems: 'center',
    marginTop: '2px',
  },
  radioOption: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    cursor: 'pointer',
    userSelect: 'none',
  },
  hiddenRadio: {
    position: 'absolute',
    opacity: 0,
    width: 0,
    height: 0,
  },
  customRadio: {
    width: '18px',
    height: '18px',
    borderRadius: '50%',
    border: '1.5px solid var(--border-color)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    transition: 'all 0.15s ease',
  },
  radioDot: {
    width: '9px',
    height: '9px',
    borderRadius: '50%',
    backgroundColor: 'var(--primary)',
  },
  optionText: {
    fontSize: '14px',
    fontWeight: '500',
    color: 'var(--text-dark)',
  },
  submitBtn: {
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
    marginTop: '32px',
    marginBottom: '8px',
    boxShadow: '0 4px 12px rgba(108, 37, 233, 0.15)',
  },
};

export default Signup;
