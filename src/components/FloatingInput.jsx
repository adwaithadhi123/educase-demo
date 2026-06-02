import React, { useState } from 'react';

const FloatingInput = ({ label, type = 'text', value, onChange, required = false, error = '' }) => {
  const [isFocused, setIsFocused] = useState(false);

  // Label floats if the input is focused OR contains value text
  const isFloating = isFocused || (value && value.toString().length > 0);

  return (
    <div style={styles.container}>
      <div style={styles.inputWrapper}>
        <input
          type={type}
          value={value}
          onChange={onChange}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          required={required}
          style={{
            ...styles.input,
            borderColor: error ? '#ff3b30' : isFocused ? 'var(--primary)' : 'var(--border-color)',
            boxShadow: isFocused ? '0 0 0 3px rgba(108, 37, 233, 0.08)' : 'none',
          }}
        />
        
        {/* Floating Label with sliding/scaling animation */}
        <label
          style={{
            ...styles.label,
            top: isFloating ? '-8px' : '15px',
            fontSize: isFloating ? '11px' : '14px',
            color: error ? '#ff3b30' : isFocused ? 'var(--primary)' : 'var(--text-muted)',
            fontWeight: isFloating ? '500' : '400',
            letterSpacing: isFloating ? '0.2px' : 'normal',
            pointerEvents: 'none',
          }}
        >
          {label} {required && <span style={{ color: '#ff3b30' }}>*</span>}
        </label>
      </div>
      
      {/* Error message */}
      {error && <span style={styles.errorText}>{error}</span>}
    </div>
  );
};

const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    width: '100%',
    marginBottom: '4px',
  },
  inputWrapper: {
    position: 'relative',
    width: '100%',
    display: 'flex',
    alignItems: 'center',
  },
  input: {
    width: '100%',
    padding: '14px 14px',
    fontSize: '14px',
    color: 'var(--text-dark)',
    backgroundColor: 'transparent',
    border: '1px solid var(--border-color)',
    borderRadius: 'var(--border-radius)',
    transition: 'border-color 0.2s ease, box-shadow 0.2s ease',
    fontWeight: '500',
  },
  label: {
    position: 'absolute',
    left: '12px',
    padding: '0 4px',
    backgroundColor: '#F8F9FD', // Masks/cuts the border line perfectly!
    transition: 'all 0.15s ease-out',
    userSelect: 'none',
  },
  errorText: {
    color: '#ff3b30',
    fontSize: '11px',
    marginTop: '4px',
    marginLeft: '4px',
    fontWeight: '500',
  },
};

export default FloatingInput;
