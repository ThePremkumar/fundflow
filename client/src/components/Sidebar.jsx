import React from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useStateContext } from "../context";
import { useTheme } from "../context/ThemeContext";
import { useUserProfile } from "../context/UserProfileContext";
import { navlinks } from "../constants";

const Sidebar = ({ mobile }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { address } = useStateContext();
  const { toggleTheme, isDark } = useTheme();
  const { userProfile } = useUserProfile();

  const getActiveLink = () => {
    const path = location.pathname;
    if (path === '/') return 'dashboard';
    const link = navlinks.find(l => l.link === path);
    return link?.name || 'dashboard';
  };

  // Mobile Bottom Navigation
  if (mobile) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-around', padding: '8px' }}>
        {navlinks.map((link) => {
          const isActive = getActiveLink() === link.name;
          return (
            <button
              key={link.name}
              onClick={() => navigate(link.link)}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '4px',
                padding: '8px 12px',
                borderRadius: '12px',
                background: isActive 
                  ? (isDark ? 'rgba(139, 92, 246, 0.2)' : 'rgba(139, 92, 246, 0.1)')
                  : 'transparent',
                border: 'none',
                cursor: 'pointer'
              }}
            >
              <img 
                src={link.imgUrl} 
                alt={link.name}
                style={{
                  width: '20px',
                  height: '20px',
                  opacity: isActive ? 1 : 0.5,
                  filter: !isDark ? 'invert(1)' : 'none'
                }}
              />
              <span style={{
                fontSize: '10px',
                fontWeight: 500,
                color: isActive ? '#a78bfa' : (isDark ? '#94a3b8' : '#64748b'),
                textTransform: 'capitalize'
              }}>
                {link.name}
              </span>
            </button>
          );
        })}
        
        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '4px',
            padding: '8px 12px',
            borderRadius: '12px',
            background: 'transparent',
            border: 'none',
            cursor: 'pointer'
          }}
        >
          {isDark ? (
            <svg style={{ width: '20px', height: '20px', color: '#fbbf24' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
          ) : (
            <svg style={{ width: '20px', height: '20px', color: '#64748b' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
            </svg>
          )}
          <span style={{ fontSize: '10px', fontWeight: 500, color: isDark ? '#fbbf24' : '#64748b' }}>Theme</span>
        </button>
      </div>
    );
  }

  // Desktop Sidebar - using inline styles for maximum control
  return (
    <div style={{
      height: '100%',
      width: '100%',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      padding: '16px 8px',
      background: isDark ? '#13131a' : 'white',
      borderRight: isDark ? '1px solid rgba(255,255,255,0.05)' : '1px solid #e2e8f0'
    }}>
      {/* Logo */}
      <Link to="/" style={{ marginBottom: '24px', display: 'block' }}>
        <div style={{
          width: '48px',
          height: '48px',
          borderRadius: '12px',
          overflow: 'hidden',
          background: isDark ? '#1a1a24' : '#f1f5f9',
          border: isDark ? '1px solid rgba(255,255,255,0.1)' : '1px solid #e2e8f0',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <span style={{ fontSize: '24px' }}>💎</span>
        </div>
      </Link>

      {/* Navigation Links */}
      <nav style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '8px',
        padding: '12px 4px',
        background: isDark ? 'rgba(26, 26, 36, 0.5)' : '#f8fafc',
        borderRadius: '12px'
      }}>
        {navlinks.map((link) => {
          const isActive = getActiveLink() === link.name;
          return (
            <div key={link.name} style={{ position: 'relative' }}>
              <button
                onClick={() => navigate(link.link)}
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: isActive 
                    ? 'linear-gradient(135deg, #8b5cf6, #06b6d4)'
                    : 'transparent',
                  boxShadow: isActive ? '0 4px 15px rgba(139, 92, 246, 0.3)' : 'none',
                  border: 'none',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease'
                }}
                title={link.name}
              >
                <img 
                  src={link.imgUrl} 
                  alt={link.name}
                  style={{
                    width: '20px',
                    height: '20px',
                    opacity: isActive ? 1 : 0.5,
                    filter: isActive ? 'brightness(2)' : (!isDark ? 'invert(1)' : 'none')
                  }}
                />
              </button>
            </div>
          );
        })}
      </nav>

      {/* Bottom Actions */}
      <div style={{ marginTop: '16px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          style={{
            width: '40px',
            height: '40px',
            borderRadius: '8px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'transparent',
            border: 'none',
            cursor: 'pointer'
          }}
          title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
        >
          {isDark ? (
            <svg style={{ width: '20px', height: '20px', color: '#fbbf24' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
          ) : (
            <svg style={{ width: '20px', height: '20px', color: '#64748b' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
            </svg>
          )}
        </button>

        {/* User Avatar */}
        {address && (
          <Link to="/profile">
            <div style={{
              width: '40px',
              height: '40px',
              borderRadius: '8px',
              background: 'linear-gradient(135deg, #8b5cf6, #06b6d4)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              {userProfile.name ? (
                <span style={{ color: 'white', fontWeight: 'bold', fontSize: '14px' }}>
                  {userProfile.name.charAt(0).toUpperCase()}
                </span>
              ) : (
                <svg style={{ width: '20px', height: '20px', color: 'white' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              )}
            </div>
          </Link>
        )}
      </div>
    </div>
  );
};

export default Sidebar;
