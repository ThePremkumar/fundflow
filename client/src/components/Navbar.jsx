import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useStateContext } from '../context';
import { useTheme } from '../context/ThemeContext';
import { useUserProfile } from '../context/UserProfileContext';

const Navbar = ({ isDesktop }) => {
  const navigate = useNavigate();
  const { connect, disconnect, address } = useStateContext();
  const { isDark, toggleTheme } = useTheme();
  const { userProfile } = useUserProfile();

  const handleConnect = async () => {
    if (!window.ethereum) {
      alert('Please install MetaMask to connect.');
      return;
    }
    try {
      await connect();
    } catch (error) {
      console.error('Connection failed:', error);
    }
  };

  const truncateAddress = (addr) => {
    if (!addr) return '';
    return `${addr.slice(0, 6)}...${addr.slice(-4)}`;
  };

  return (
    <nav style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '16px' }}>
      {/* Mobile Logo - Only show on mobile */}
      {!isDesktop && (
        <Link to="/" style={{ flexShrink: 0 }}>
          <div style={{
            width: '40px',
            height: '40px',
            borderRadius: '12px',
            overflow: 'hidden',
            background: isDark ? '#1a1a24' : 'white',
            border: isDark ? '1px solid rgba(255,255,255,0.1)' : '1px solid #e2e8f0',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: isDark ? 'none' : '0 2px 8px rgba(0,0,0,0.1)'
          }}>
            <span style={{ fontSize: '20px' }}>💎</span>
          </div>
        </Link>
      )}

      {/* Spacer */}
      <div style={{ flex: 1 }} />

      {/* Right Actions */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        {address ? (
          <>
            {/* Create Button - Desktop only */}
            {isDesktop && (
              <button
                onClick={() => navigate('/create-campaign')}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '10px 20px',
                  borderRadius: '12px',
                  fontWeight: 600,
                  fontSize: '14px',
                  border: 'none',
                  cursor: 'pointer',
                  background: 'linear-gradient(135deg, #8b5cf6, #06b6d4)',
                  color: 'white',
                  boxShadow: '0 4px 20px rgba(139, 92, 246, 0.3)'
                }}
              >
                <svg style={{ width: '16px', height: '16px' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                Create
              </button>
            )}

            {/* Profile Badge */}
            <Link to="/profile" style={{ textDecoration: 'none' }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                padding: '8px 12px',
                borderRadius: '12px',
                background: isDark ? '#1a1a24' : 'white',
                border: isDark ? '1px solid rgba(255,255,255,0.1)' : '1px solid #e2e8f0',
                cursor: 'pointer',
                boxShadow: isDark ? 'none' : '0 2px 8px rgba(0,0,0,0.05)'
              }}>
                <div style={{
                  width: '32px',
                  height: '32px',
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
                    <svg style={{ width: '16px', height: '16px', color: 'white' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  )}
                </div>
                {isDesktop && (
                  <div>
                    <p style={{ 
                      fontSize: '14px', 
                      fontWeight: 600, 
                      color: isDark ? 'white' : '#1e293b',
                      margin: 0
                    }}>
                      {userProfile.name || 'Set Name'}
                    </p>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <div style={{ 
                        width: '6px', 
                        height: '6px', 
                        borderRadius: '50%', 
                        background: '#4ade80'
                      }} />
                      <span style={{ fontSize: '12px', color: isDark ? '#94a3b8' : '#64748b' }}>
                        {truncateAddress(address)}
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </Link>

            {/* Disconnect */}
            <button
              onClick={disconnect}
              style={{
                padding: '10px',
                borderRadius: '12px',
                background: isDark ? 'rgba(239, 68, 68, 0.1)' : '#fef2f2',
                border: isDark ? '1px solid rgba(239, 68, 68, 0.2)' : '1px solid #fecaca',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
              title="Disconnect"
            >
              <svg style={{ width: '20px', height: '20px', color: '#ef4444' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
            </button>
          </>
        ) : (
          <button
            onClick={handleConnect}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '10px 20px',
              borderRadius: '12px',
              fontWeight: 600,
              fontSize: '14px',
              border: 'none',
              cursor: 'pointer',
              background: 'linear-gradient(135deg, #8b5cf6, #06b6d4)',
              color: 'white',
              boxShadow: '0 4px 20px rgba(139, 92, 246, 0.3)'
            }}
          >
            <svg style={{ width: '20px', height: '20px' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            Connect Wallet
          </button>
        )}

        {/* Theme Toggle - Desktop only */}
        {isDesktop && (
          <button
            onClick={toggleTheme}
            style={{
              width: '40px',
              height: '40px',
              borderRadius: '12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: isDark ? '#1a1a24' : 'white',
              border: isDark ? '1px solid rgba(255,255,255,0.1)' : '1px solid #e2e8f0',
              cursor: 'pointer',
              boxShadow: isDark ? 'none' : '0 2px 8px rgba(0,0,0,0.05)'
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
        )}
      </div>
    </nav>
  );
};

export default Navbar;
