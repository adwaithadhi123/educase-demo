import React, { useRef, useState } from 'react';
import { Camera, LogOut, Phone, Building, Briefcase, Mail, User } from 'lucide-react';

const Profile = ({ currentUser, onLogout }) => {
  const fileInputRef = useRef(null);
  const [avatar, setAvatar] = useState(() => {
    return currentUser.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80';
  });

  const handleAvatarClick = () => {
    fileInputRef.current.click();
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64Data = reader.result;
        setAvatar(base64Data);

        // Update in localStorage
        const users = JSON.parse(localStorage.getItem('popx_users') || '[]');
        const updatedUsers = users.map((u) => {
          if (u.email.toLowerCase() === currentUser.email.toLowerCase()) {
            return { ...u, avatar: base64Data };
          }
          return u;
        });
        localStorage.setItem('popx_users', JSON.stringify(updatedUsers));
        
        // Also update local active user state
        currentUser.avatar = base64Data;
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div style={styles.container}>
      {/* Account Settings Header */}
      <div style={styles.header}>
        <span style={styles.headerTitle}>Account Settings</span>
        
        <button onClick={onLogout} style={styles.logoutIconBtn} title="Log Out">
          <LogOut size={18} style={styles.logoutIcon} />
        </button>
      </div>

      {/* Profile Details Container */}
      <div style={styles.content}>
        {/* Profile Card (Avatar + User Name/Email) */}
        <div style={styles.profileCard}>
          {/* Circular Avatar with Camera Badge */}
          <div style={styles.avatarWrapper} onClick={handleAvatarClick}>
            <img src={avatar} alt="Profile" style={styles.avatarImage} />
            <div style={styles.cameraBadge}>
              <Camera size={11} strokeWidth={2.5} style={styles.cameraIcon} />
            </div>
            {/* Hidden Input File */}
            <input 
              type="file" 
              ref={fileInputRef} 
              onChange={handleFileChange} 
              accept="image/*" 
              style={{ display: 'none' }} 
            />
          </div>

          {/* User Basic Info */}
          <div style={styles.userInfo}>
            <h2 style={styles.userName}>{currentUser.fullName}</h2>
            <span style={styles.userEmail}>{currentUser.email}</span>
          </div>
        </div>

        {/* User Biography Description */}
        <p style={styles.bioText}>
          Lorem Ipsum is simply dummy text of the printing and typesetting industry. 
          Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.
        </p>

        {/* Dotted Border Divider */}
        <div style={styles.dottedDivider}></div>

        {/* Detailed User Information List (Dynamic Settings UI) */}
        <div style={styles.detailsList}>
          <div style={styles.detailItem}>
            <Phone size={16} style={styles.detailIcon} />
            <div style={styles.detailContent}>
              <span style={styles.detailLabel}>Phone Number</span>
              <span style={styles.detailValue}>{currentUser.phone}</span>
            </div>
          </div>

          {currentUser.companyName && (
            <div style={styles.detailItem}>
              <Building size={16} style={styles.detailIcon} />
              <div style={styles.detailContent}>
                <span style={styles.detailLabel}>Company Name</span>
                <span style={styles.detailValue}>{currentUser.companyName}</span>
              </div>
            </div>
          )}

          <div style={styles.detailItem}>
            <Briefcase size={16} style={styles.detailIcon} />
            <div style={styles.detailContent}>
              <span style={styles.detailLabel}>Is Agency?</span>
              <span style={styles.detailValue}>{currentUser.isAgency}</span>
            </div>
          </div>
        </div>

        {/* Footer Log Out Button */}
        <button onClick={onLogout} style={styles.logoutBtn}>
          <LogOut size={16} style={{ marginRight: '6px' }} /> Log Out
        </button>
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
  },
  header: {
    height: '52px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '0 20px',
    borderBottom: '1px solid #ECECF1',
    backgroundColor: '#ffffff',
    userSelect: 'none',
  },
  headerTitle: {
    fontSize: '15px',
    fontWeight: '700',
    color: 'var(--text-dark)',
  },
  logoutIconBtn: {
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    padding: '6px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoutIcon: {
    color: '#ff3b30',
  },
  content: {
    display: 'flex',
    flexDirection: 'column',
    padding: '24px 20px',
    flex: 1,
  },
  profileCard: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    marginBottom: '20px',
  },
  avatarWrapper: {
    position: 'relative',
    width: '68px',
    height: '68px',
    cursor: 'pointer',
    borderRadius: '50%',
  },
  avatarImage: {
    width: '100%',
    height: '100%',
    borderRadius: '50%',
    objectFit: 'cover',
    border: '1.5px solid #ffffff',
    boxShadow: '0 4px 10px rgba(0,0,0,0.08)',
  },
  cameraBadge: {
    position: 'absolute',
    bottom: '0',
    right: '0',
    width: '20px',
    height: '20px',
    borderRadius: '50%',
    backgroundColor: 'var(--primary)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    border: '1.5px solid #ffffff',
    boxShadow: '0 2px 5px rgba(0,0,0,0.15)',
  },
  cameraIcon: {
    color: '#ffffff',
  },
  userInfo: {
    display: 'flex',
    flexDirection: 'column',
    gap: '3px',
    textAlign: 'left',
  },
  userName: {
    fontSize: '15.5px',
    fontWeight: '700',
    color: 'var(--text-dark)',
  },
  userEmail: {
    fontSize: '12.5px',
    color: 'var(--text-muted)',
    fontWeight: '400',
  },
  bioText: {
    fontSize: '13px',
    color: 'var(--text-dark)',
    lineHeight: '1.55',
    textAlign: 'left',
    marginBottom: '20px',
    fontWeight: '400',
  },
  dottedDivider: {
    borderTop: '1.5px dashed #D6D6D6',
    width: '100%',
    margin: '4px 0 20px 0',
  },
  detailsList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
    textAlign: 'left',
    marginBottom: '32px',
  },
  detailItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '14px',
    padding: '10px 12px',
    borderRadius: '8px',
    backgroundColor: '#ffffff',
    border: '1px solid #ECECF1',
  },
  detailIcon: {
    color: 'var(--primary)',
    opacity: 0.8,
  },
  detailContent: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2px',
  },
  detailLabel: {
    fontSize: '11px',
    color: 'var(--text-muted)',
    fontWeight: '500',
    textTransform: 'uppercase',
    letterSpacing: '0.3px',
  },
  detailValue: {
    fontSize: '13.5px',
    color: 'var(--text-dark)',
    fontWeight: '600',
  },
  logoutBtn: {
    width: '100%',
    height: '42px',
    backgroundColor: 'rgba(255, 59, 48, 0.08)',
    color: '#ff3b30',
    fontSize: '13.5px',
    fontWeight: '600',
    borderRadius: 'var(--border-radius)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 'auto',
    border: '1px solid rgba(255, 59, 48, 0.15)',
    transition: 'background-color 0.2s',
    '&:hover': {
      backgroundColor: 'rgba(255, 59, 48, 0.12)',
    },
  },
};

export default Profile;
