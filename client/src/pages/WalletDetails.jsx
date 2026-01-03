import React from "react";
import { useStateContext } from "../context";
import { useTheme } from "../context/ThemeContext";
import { thirdweb } from "../assets";

const WalletDetails = () => {
  const { address, isConnected, connect, disconnect } = useStateContext();
  const { isDark } = useTheme();

  const truncateAddress = (addr) => {
    if (!addr) return '';
    return `${addr.slice(0, 10)}...${addr.slice(-8)}`;
  };

  const copyToClipboard = () => {
    if (address) {
      navigator.clipboard.writeText(address);
      alert("Address copied to clipboard!");
    }
  };

  const cardStyle = {
    background: isDark 
      ? 'linear-gradient(135deg, rgba(26, 26, 36, 0.8) 0%, rgba(19, 19, 26, 0.9) 100%)'
      : 'white',
    border: isDark ? '1px solid rgba(255, 255, 255, 0.06)' : '1px solid #e2e8f0',
    borderRadius: '24px',
    padding: '32px',
    position: 'relative',
    overflow: 'hidden'
  };

  return (
    <div style={{ maxWidth: '640px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '32px' }}>
      {/* Header */}
      <div style={{ textAlign: 'center' }}>
        <h1 style={{ fontSize: '32px', fontWeight: 700, color: isDark ? 'white' : '#1e293b', margin: 0 }}>Wallet Details</h1>
        <p style={{ color: isDark ? '#94a3b8' : '#64748b', marginTop: '8px' }}>Manage your wallet connection</p>
      </div>

      <div style={cardStyle}>
        {/* Decorations */}
        <div style={{ position: 'absolute', top: 0, right: 0, width: '200px', height: '200px', background: 'rgba(139, 92, 246, 0.1)', filter: 'blur(80px)', pointerEvents: 'none' }} />

        {isConnected && address ? (
          <div style={{ position: 'relative', zIndex: 10, display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
            <div style={{
              width: '80px', height: '80px', borderRadius: '20px', background: 'linear-gradient(135deg, #8b5cf6, #06b6d4)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '24px', boxShadow: '0 0 20px rgba(139, 92, 246, 0.4)'
            }}>
              <img src={thirdweb} alt="" style={{ width: '40px', height: '40px' }} />
            </div>

            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '6px 16px', borderRadius: '20px',
              background: 'rgba(16, 185, 129, 0.1)', color: '#34d399', fontSize: '14px', fontWeight: 600, marginBottom: '24px'
            }}>
              <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#10b981' }} />
              Connected to MetaMask
            </div>

            <div style={{ width: '100%', marginBottom: '24px' }}>
              <div style={{ fontSize: '14px', color: '#64748b', marginBottom: '8px' }}>Wallet Address</div>
              <div style={{
                display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', padding: '16px',
                borderRadius: '12px', background: isDark ? '#0c0c10' : '#f8fafc', border: isDark ? '1px solid rgba(255,255,255,0.05)' : '1px solid #e2e8f0'
              }}>
                <span style={{ fontFamily: 'monospace', fontSize: '14px', color: isDark ? 'white' : '#1e293b', overflow: 'hidden', textOverflow: 'ellipsis' }}>{address}</span>
                <button onClick={copyToClipboard} style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: '#64748b' }}>
                  <svg style={{ width: '18px', height: '18px' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                </button>
              </div>
            </div>

            <button
              onClick={disconnect}
              style={{
                width: '100%', padding: '16px', borderRadius: '12px', border: '1px solid rgba(239, 68, 68, 0.2)',
                background: 'rgba(239, 68, 68, 0.1)', color: '#ef4444', fontWeight: 600, cursor: 'pointer'
              }}
            >
              Disconnect Wallet
            </button>
          </div>
        ) : (
          <div style={{ textAlign: 'center' }}>
            <h2 style={{ color: isDark ? 'white' : '#1e293b' }}>Wallet Not Connected</h2>
            <button
              onClick={connect}
              style={{
                marginTop: '24px', padding: '16px 32px', borderRadius: '12px', background: 'linear-gradient(135deg, #8b5cf6, #06b6d4)',
                color: 'white', fontWeight: 700, border: 'none', cursor: 'pointer'
              }}
            >
              Connect MetaMask
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default WalletDetails;
