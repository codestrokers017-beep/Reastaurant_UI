import React, { useState, useEffect } from 'react';
import { ThemeProvider } from './contexts/ThemeContext';
import { AuthProvider } from './contexts/AuthContext';
import { StaffProvider } from './contexts/StaffContext';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import RoleSwitcher from './components/RoleSwitcher';
import './App.css';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [showRoleSwitcher, setShowRoleSwitcher] = useState(true);

  useEffect(() => {
    // Check if user is already logged in (from localStorage)
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
      setCurrentUser(JSON.parse(savedUser));
      setIsAuthenticated(true);
    }
  }, []);

  const handleLogin = (user: any) => {
    setCurrentUser(user);
    setIsAuthenticated(true);
    localStorage.setItem('currentUser', JSON.stringify(user));
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setIsAuthenticated(false);
    setShowRoleSwitcher(true);
    localStorage.removeItem('currentUser');
  };

  const handleRoleSwitch = (user: any) => {
    setCurrentUser(user);
    setIsAuthenticated(true);
    setShowRoleSwitcher(false);
    localStorage.setItem('currentUser', JSON.stringify(user));
  };

  return (
    <ThemeProvider>
      <AuthProvider>
        <StaffProvider>
          <div className="min-h-screen bg-background-light dark:bg-background-dark transition-colors duration-200">
            {!isAuthenticated ? (
              showRoleSwitcher ? (
                <RoleSwitcher onRoleSwitch={handleRoleSwitch} />
              ) : (
                <Login onLogin={handleLogin} />
              )
            ) : (
              <Dashboard 
                currentUser={currentUser} 
                onLogout={handleLogout} 
              />
            )}
          </div>
        </StaffProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
