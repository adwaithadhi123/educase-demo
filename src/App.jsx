import React, { useState, useEffect } from 'react';
import MobileFrame from './components/MobileFrame';
import Welcome from './pages/Welcome';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Profile from './pages/Profile';
import './App.css';

function App() {
  const [currentPage, setCurrentPage] = useState(() => {
    // Persist current page on reload for seamless debugging/experience!
    return localStorage.getItem('popx_current_page') || 'welcome';
  });

  const [currentUser, setCurrentUser] = useState(() => {
    // Persist currently active user on reload!
    const savedUser = localStorage.getItem('popx_current_user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  // Keep localStorage in sync with current navigation page
  useEffect(() => {
    localStorage.setItem('popx_current_page', currentPage);
  }, [currentPage]);

  // Keep localStorage in sync with logged-in user profile
  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('popx_current_user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('popx_current_user');
    }
  }, [currentUser]);

  const handleNavigate = (page) => {
    setCurrentPage(page);
  };

  const handleLoginSuccess = (user) => {
    setCurrentUser(user);
  };

  const handleSignupSuccess = (user) => {
    setCurrentUser(user);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setCurrentPage('welcome');
  };

  // Prevent routing to profile if not logged in
  useEffect(() => {
    if (currentPage === 'profile' && !currentUser) {
      setCurrentPage('welcome');
    }
  }, [currentPage, currentUser]);

  const renderActivePage = () => {
    switch (currentPage) {
      case 'welcome':
        return <Welcome onNavigate={handleNavigate} />;
      case 'login':
        return (
          <Login 
            onNavigate={handleNavigate} 
            onLoginSuccess={handleLoginSuccess} 
          />
        );
      case 'signup':
        return (
          <Signup 
            onNavigate={handleNavigate} 
            onSignupSuccess={handleSignupSuccess} 
          />
        );
      case 'profile':
        return currentUser ? (
          <Profile 
            currentUser={currentUser} 
            onLogout={handleLogout} 
          />
        ) : (
          <Welcome onNavigate={handleNavigate} />
        );
      default:
        return <Welcome onNavigate={handleNavigate} />;
    }
  };

  return (
    <MobileFrame>
      {renderActivePage()}
    </MobileFrame>
  );
}

export default App;
