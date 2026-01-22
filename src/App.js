import React, { useState, useEffect } from "react";
import axios from "axios";
import "./App.css"; // We'll create this CSS file

const API = "http://localhost:5000";

function App() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [user, setUser] = useState(null);
  const [error, setError] = useState("");

  const login = async () => {
    setIsLoading(true);
    setError("");
    try {
      const res = await axios.post(`${API}/login`, { 
        email: email.trim(), 
        password: password.trim() 
      });
      
      localStorage.setItem("token", res.data.token);
      setToken(res.data.token);
    } catch (err) {
      setError(err.response?.data?.message || "Invalid email or password");
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    setToken(null);
    setUser(null);
  };

  const getProfile = async () => {
    try {
      const res = await axios.get(`${API}/profile`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setUser(res.data);
    } catch {
      logout();
    }
  };

  useEffect(() => {
    if (token) getProfile();
  }, [token]);

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && email && password) {
      login();
    }
  };

  // Login Screen
  if (!token) {
    return (
      <div className="app-container login-screen">
        <div className="login-card">
          {/* Decorative Header */}
          <div className="login-header">
            <div className="logo-icon">
              <svg className="shield-icon" viewBox="0 0 24 24">
                <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z"/>
              </svg>
            </div>
            <h1 className="login-title">Secure Access</h1>
            <p className="login-subtitle">Sign in to your dashboard</p>
          </div>

          {/* Login Form */}
          <div className="login-form">
            {error && (
              <div className="error-alert">
                <div className="error-icon">!</div>
                <p className="error-message">{error}</p>
              </div>
            )}

            <div className="form-group">
              <label className="form-label">Email Address</label>
              <div className="input-group">
                <svg className="input-icon" viewBox="0 0 24 24">
                  <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                </svg>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="you@example.com"
                  className="form-input"
                />
              </div>
            </div>

            <div className="form-group">
              <div className="form-label-row">
                <label className="form-label">Password</label>
                <button className="forgot-password">Forgot password?</button>
              </div>
              <div className="input-group">
                <svg className="input-icon" viewBox="0 0 24 24">
                  <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z"/>
                </svg>
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Enter your password"
                  className="form-input"
                />
                <button
                  onClick={() => setShowPassword(!showPassword)}
                  className="password-toggle"
                >
                  <svg className="eye-icon" viewBox="0 0 24 24">
                    {showPassword ? (
                      <>
                        <path d="M12 7c2.76 0 5 2.24 5 5 0 .65-.13 1.26-.36 1.83l2.92 2.92c1.51-1.26 2.7-2.89 3.43-4.75-1.73-4.39-6-7.5-11-7.5-1.4 0-2.74.25-3.98.7l2.16 2.16C10.74 7.13 11.35 7 12 7zM2 4.27l2.28 2.28.46.46C3.08 8.3 1.78 10.02 1 12c1.73 4.39 6 7.5 11 7.5 1.55 0 3.03-.3 4.38-.84l.42.42L19.73 22 21 20.73 3.27 3 2 4.27zM7.53 9.8l1.55 1.55c-.05.21-.08.43-.08.65 0 1.66 1.34 3 3 3 .22 0 .44-.03.65-.08l1.55 1.55c-.67.33-1.41.53-2.2.53-2.76 0-5-2.24-5-5 0-.79.2-1.53.53-2.2zm4.31-.78l3.15 3.15.02-.16c0-1.66-1.34-3-3-3l-.17.01z"/>
                      </>
                    ) : (
                      <>
                        <path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/>
                      </>
                    )}
                  </svg>
                </button>
              </div>
            </div>

            <button
              onClick={login}
              disabled={isLoading || !email || !password}
              className="login-button"
            >
              {isLoading ? (
                <>
                  <svg className="spinner" viewBox="0 0 50 50">
                    <circle cx="25" cy="25" r="20" fill="none" strokeWidth="5"></circle>
                  </svg>
                  Signing in...
                </>
              ) : (
                <>
                  Sign In
                  <svg className="arrow-icon" viewBox="0 0 24 24">
                    <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/>
                  </svg>
                </>
              )}
            </button>

            <div className="demo-hint">
              <p>Use your registered credentials to access the dashboard</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Dashboard Screen
  return (
    <div className="app-container dashboard-screen">
      {/* Navigation */}
      <nav className="dashboard-nav">
        <div className="nav-content">
          <div className="nav-logo">
            <div className="nav-icon">
              <svg className="shield-icon" viewBox="0 0 24 24">
                <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z"/>
              </svg>
            </div>
            <h1 className="nav-title">SecureDashboard</h1>
          </div>
          <button
            onClick={logout}
            className="logout-button"
          >
            <svg className="logout-icon" viewBox="0 0 24 24">
              <path d="M17 7l-1.41 1.41L18.17 11H8v2h10.17l-2.58 2.58L17 17l5-5zM4 5h8V3H4c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h8v-2H4V5z"/>
            </svg>
            <span>Logout</span>
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <main className="dashboard-main">
        {/* Welcome Section */}
        <div className="welcome-section">
          <h2 className="welcome-title">
            Welcome back, <span className="welcome-name">{user?.name || "User"}</span>!
          </h2>
          <p className="welcome-subtitle">Here's your profile information</p>
        </div>

        {/* Dashboard Cards */}
        <div className="dashboard-grid">
          {/* Profile Card */}
          <div className="dashboard-card profile-card">
            <div className="card-header">
              <div className="avatar-container">
                <svg className="user-icon" viewBox="0 0 24 24">
                  <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                </svg>
              </div>
              <div className="header-text">
                <h3 className="card-title">Profile Details</h3>
                <p className="card-subtitle">Personal information</p>
              </div>
            </div>
            
            <div className="card-content">
              <div className="info-row">
                <label className="info-label">Full Name</label>
                <p className="info-value">{user?.name || "N/A"}</p>
              </div>
              
              <div className="info-row">
                <label className="info-label">Email Address</label>
                <p className="info-value email-value">
                  <svg className="info-icon" viewBox="0 0 24 24">
                    <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                  </svg>
                  {user?.email || "N/A"}
                </p>
              </div>
              
              <div className="info-row">
                <label className="info-label">Account Status</label>
                <div className="status-indicator">
                  <div className="status-dot"></div>
                  <span className="status-text">Active</span>
                </div>
              </div>
            </div>
          </div>

          {/* Security Status Card */}
          <div className="dashboard-card security-card">
            <div className="card-header">
              <h3 className="card-title">Security Status</h3>
              <svg className="security-icon" viewBox="0 0 24 24">
                <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z"/>
              </svg>
            </div>
            
            <div className="card-content">
              <div className="security-row">
                <span className="security-label">Session Active</span>
                <div className="security-indicator"></div>
              </div>
              
              <div className="security-row">
                <span className="security-label">Last Login</span>
                <span className="security-value">Just now</span>
              </div>
              
              <div className="security-progress">
                <div className="progress-bar">
                  <div className="progress-fill"></div>
                </div>
                <p className="progress-text">Security score: 85%</p>
              </div>
            </div>
          </div>

          {/* Quick Actions Card */}
          <div className="dashboard-card actions-card">
            <h3 className="card-title">Quick Actions</h3>
            
            <div className="actions-list">
              <button className="action-button">
                <div className="action-icon-container">
                  <svg className="action-icon" viewBox="0 0 24 24">
                    <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                  </svg>
                </div>
                <span className="action-text">Update Profile</span>
                <svg className="arrow-icon" viewBox="0 0 24 24">
                  <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/>
                </svg>
              </button>
              
              <button className="action-button">
                <div className="action-icon-container">
                  <svg className="action-icon" viewBox="0 0 24 24">
                    <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z"/>
                  </svg>
                </div>
                <span className="action-text">Change Password</span>
                <svg className="arrow-icon" viewBox="0 0 24 24">
                  <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/>
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-content">
              <div>
                <p className="stat-label">Days Active</p>
                <p className="stat-value">7</p>
              </div>
              <div className="stat-icon">
                <span>✓</span>
              </div>
            </div>
          </div>
          
          <div className="stat-card">
            <div className="stat-content">
              <div>
                <p className="stat-label">Security Events</p>
                <p className="stat-value">0</p>
              </div>
              <div className="stat-icon">
                <span>✓</span>
              </div>
            </div>
          </div>
          
          <div className="stat-card">
            <div className="stat-content">
              <div>
                <p className="stat-label">Data Privacy</p>
                <p className="stat-value">100%</p>
              </div>
              <div className="stat-icon">
                <span>✓</span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;