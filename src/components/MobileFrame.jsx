import React from 'react';

const MobileFrame = ({ children }) => {
  return (
    <div style={styles.outerWrapper} className="page-wrapper">
      {/* Centered Clean App Viewport (No hardware frame bezel, notch, status bar) */}
      <div style={styles.appContainer} className="app-container">
        {children}
      </div>
    </div>
  );
};

const styles = {
  outerWrapper: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    minHeight: '100vh',
    background: '#F0F2F5', // Soft, modern web page background color
    padding: '20px 0',
  },
  appContainer: {
    width: '100%',
    maxWidth: '375px',
    height: '720px',
    background: '#F8F9FD', // Pure app screen background
    borderRadius: '16px', // Clean subtle border radius for centered card look on desktop
    boxShadow: '0 8px 30px rgba(0, 0, 0, 0.05), 0 0 1px rgba(0, 0, 0, 0.05)',
    position: 'relative',
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden',
    border: '1px solid #E4E8F0',
    
    // Responsive overrides handled in index.css for pure full-screen mobile look
  },
};

export default MobileFrame;
