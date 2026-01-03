import React from 'react';
import { Routes, Route } from 'react-router-dom';

import { Sidebar, Navbar } from './components';
import { Home, Profile, CreateCampaign, CampaignDetails, Explore, WalletDetails } from './pages';
import { useTheme } from './context/ThemeContext';

const App = () => {
  const { isDark } = useTheme();
  
  // Check if we're at desktop size (1024px or more)
  const [isDesktop, setIsDesktop] = React.useState(window.innerWidth >= 1024);
  
  React.useEffect(() => {
    const handleResize = () => {
      setIsDesktop(window.innerWidth >= 1024);
    };
    
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div style={{
      minHeight: '100vh',
      position: 'relative',
      background: isDark ? '#0c0c0f' : '#f8fafc'
    }}>
      {/* Background Effects */}
      <div style={{
        position: 'fixed',
        inset: 0,
        overflow: 'hidden',
        pointerEvents: 'none',
        zIndex: 0
      }}>
        <div style={{
          position: 'absolute',
          top: '-160px',
          right: '-160px',
          width: '320px',
          height: '320px',
          borderRadius: '50%',
          background: isDark ? 'rgba(139, 92, 246, 0.15)' : 'rgba(139, 92, 246, 0.08)',
          filter: 'blur(120px)'
        }} />
        <div style={{
          position: 'absolute',
          bottom: '-160px',
          left: '-160px',
          width: '320px',
          height: '320px',
          borderRadius: '50%',
          background: isDark ? 'rgba(6, 182, 212, 0.1)' : 'rgba(6, 182, 212, 0.08)',
          filter: 'blur(120px)'
        }} />
      </div>

      {/* Main Layout */}
      <div style={{
        position: 'relative',
        zIndex: 10,
        display: 'flex',
        minHeight: '100vh'
      }}>
        {/* Sidebar - Desktop Only */}
        {isDesktop && (
          <div style={{
            position: 'fixed',
            left: 0,
            top: 0,
            height: '100vh',
            width: '80px',
            zIndex: 50
          }}>
            <Sidebar />
          </div>
        )}

        {/* Main Content */}
        <div style={{
          flex: 1,
          width: '100%',
          marginLeft: isDesktop ? '80px' : 0
        }}>
          {/* Header */}
          <header style={{
            position: 'sticky',
            top: 0,
            zIndex: 40,
            padding: '12px 24px',
            background: isDark ? 'rgba(12, 12, 15, 0.9)' : 'rgba(255, 255, 255, 0.9)',
            backdropFilter: 'blur(12px)',
            borderBottom: isDark ? '1px solid rgba(255, 255, 255, 0.05)' : '1px solid #e2e8f0'
          }}>
            <Navbar isDesktop={isDesktop} />
          </header>

          {/* Page Content */}
          <main style={{
            padding: '24px',
            maxWidth: '1280px',
            margin: '0 auto',
            paddingBottom: isDesktop ? '24px' : '80px'
          }}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/create-campaign" element={<CreateCampaign />} />
              <Route path="/campaign-details/:id" element={<CampaignDetails />} />
              <Route path="/explore" element={<Explore />} />
              <Route path="/wallet-details" element={<WalletDetails />} />
            </Routes>
          </main>
        </div>
      </div>

      {/* Mobile Bottom Navigation - Only show on mobile */}
      {!isDesktop && (
        <div style={{
          position: 'fixed',
          bottom: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          background: isDark ? 'rgba(19, 19, 26, 0.95)' : 'rgba(255, 255, 255, 0.95)',
          backdropFilter: 'blur(12px)',
          borderTop: isDark ? '1px solid rgba(255, 255, 255, 0.1)' : '1px solid #e2e8f0'
        }}>
          <Sidebar mobile />
        </div>
      )}
    </div>
  );
};

export default App;
