import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ethers } from 'ethers';

import { useStateContext } from '../context';
import { useTheme } from '../context/ThemeContext';
import { daysLeft } from '../utils';
import { thirdweb } from '../assets';

const CampaignDetails = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  const { donate, getDonations, deleteCampaign, contract, address } = useStateContext();
  const { isDark } = useTheme();

  const [isLoading, setIsLoading] = useState(false);
  const [amount, setAmount] = useState('');
  const [donators, setDonators] = useState([]);

  const remainingDays = daysLeft(state.deadline);
  const isCampaignExpired = remainingDays <= 0;
  const progress = Math.min((parseFloat(state.amountCollected) / parseFloat(state.target)) * 100, 100);
  const isGoalReached = parseFloat(state.amountCollected) >= parseFloat(state.target);
  const isOwner = address && state.owner?.toLowerCase() === address.toLowerCase();

  useEffect(() => {
    if (contract) fetchDonators();
  }, [contract, address]);

  const fetchDonators = async () => {
    if (!contract) return;
    try {
      const data = await getDonations(state.pId);
      setDonators(data);
    } catch (error) {
      console.error("Error fetching donators:", error);
    }
  };

  const handleDonate = async () => {
    if (!contract) return;
    if (!amount || isNaN(amount) || parseFloat(amount) <= 0) {
      alert("Please enter a valid amount");
      return;
    }

    setIsLoading(true);
    try {
      await donate(state.pId, amount);
      navigate('/');
    } catch (error) {
      console.error("Donation failed", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!isOwner) return;
    if (!window.confirm("Are you sure?")) return;

    try {
      setIsLoading(true);
      await deleteCampaign(state.pId);
      navigate('/');
    } catch (error) {
      console.error("Delete failed", error);
    } finally {
      setIsLoading(false);
    }
  };

  const truncateAddress = (addr) => {
    if (!addr) return '';
    return `${addr.slice(0, 6)}...${addr.slice(-4)}`;
  };

  const cardStyle = {
    background: isDark 
      ? 'linear-gradient(135deg, rgba(26, 26, 36, 0.8) 0%, rgba(19, 19, 26, 0.9) 100%)'
      : 'white',
    border: isDark ? '1px solid rgba(255, 255, 255, 0.06)' : '1px solid #e2e8f0',
    borderRadius: '24px',
    padding: '32px'
  };

  const inputStyle = {
    width: '100%',
    padding: '12px 16px',
    borderRadius: '12px',
    background: isDark ? '#0c0c10' : '#f8fafc',
    border: isDark ? '1px solid rgba(255, 255, 255, 0.1)' : '1px solid #e2e8f0',
    color: isDark ? 'white' : '#1e293b',
    outline: 'none',
    boxSizing: 'border-box'
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
      {isLoading && (
        <div style={{
          position: 'fixed', inset: 0, zIndex: 100, background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(8px)',
          display: 'flex', alignItems: 'center', justifyContent: 'center'
        }}>
          <div className="spinner" />
        </div>
      )}

      {/* Back */}
      <button onClick={() => navigate(-1)} style={{ background: 'transparent', border: 'none', color: '#64748b', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}>
        <svg style={{ width: '16px', height: '16px' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        Back
      </button>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '32px' }}>
        {/* Left Column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
          {/* Image */}
          <div style={{ borderRadius: '24px', overflow: 'hidden', height: '320px', position: 'relative' }}>
            <img src={state.image} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            <div style={{ position: 'absolute', top: '20px', left: '20px' }}>
              <span style={{
                padding: '6px 12px', borderRadius: '20px', background: isCampaignExpired ? 'rgba(239, 68, 68, 0.8)' : 'rgba(16, 185, 129, 0.8)',
                color: 'white', fontSize: '12px', fontWeight: 700, backdropFilter: 'blur(4px)'
              }}>
                {isCampaignExpired ? 'ENDED' : 'ACTIVE'}
              </span>
            </div>
          </div>

          {/* Story */}
          <div style={cardStyle}>
            <h2 style={{ fontSize: '20px', fontWeight: 700, color: isDark ? 'white' : '#1e293b', marginTop: 0 }}>Campaign Story</h2>
            <p style={{ color: isDark ? '#94a3b8' : '#64748b', lineHeight: 1.6, whiteSpace: 'pre-line' }}>{state.description}</p>
          </div>

          {/* Donators */}
          <div style={cardStyle}>
            <h2 style={{ fontSize: '20px', fontWeight: 700, color: isDark ? 'white' : '#1e293b', marginTop: 0 }}>Backers ({donators.length})</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {donators.length > 0 ? donators.map((item, i) => (
                <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ color: isDark ? '#cbd5e1' : '#475569', fontSize: '14px' }}>{truncateAddress(item.donator)}</span>
                  <span style={{ color: isDark ? 'white' : '#1e293b', fontWeight: 600 }}>{item.donation} ETH</span>
                </div>
              )) : (
                <p style={{ color: '#64748b' }}>No backers yet. Be the first!</p>
              )}
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {/* Title and Creator */}
          <div style={cardStyle}>
            <h1 style={{ fontSize: '28px', fontWeight: 700, color: isDark ? 'white' : '#1e293b', margin: '0 0 16px 0' }}>{state.title}</h1>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'linear-gradient(135deg, #8b5cf6, #06b6d4)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <img src={thirdweb} alt="" style={{ width: '20px', height: '20px' }} />
              </div>
              <div>
                <div style={{ fontSize: '12px', color: '#64748b' }}>Created by</div>
                <div style={{ fontSize: '14px', fontWeight: 600, color: isDark ? 'white' : '#1e293b' }}>{truncateAddress(state.owner)}</div>
              </div>
            </div>
          </div>

          {/* Progress */}
          <div style={cardStyle}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
              <span style={{ color: '#64748b' }}>Raised: {state.amountCollected} ETH</span>
              <span style={{ color: isDark ? 'white' : '#1e293b', fontWeight: 700 }}>{progress.toFixed(1)}%</span>
            </div>
            <div style={{ height: '10px', background: isDark ? '#0c0c10' : '#f1f5f9', borderRadius: '999px', overflow: 'hidden', marginBottom: '12px' }}>
              <div style={{ height: '100%', width: `${progress}%`, background: 'linear-gradient(90deg, #8b5cf6, #06b6d4)' }} />
            </div>
            <div style={{ color: '#64748b', fontSize: '14px' }}>Goal: {state.target} ETH</div>
          </div>

          {/* Action */}
          <div style={cardStyle}>
            <h3 style={{ margin: '0 0 16px 0', color: isDark ? 'white' : '#1e293b' }}>Fund Campaign</h3>
            {!isOwner && !isCampaignExpired ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <input type="number" step="0.001" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="0.001 ETH" style={inputStyle} />
                <button
                  onClick={handleDonate}
                  disabled={!address}
                  style={{
                    padding: '16px', borderRadius: '12px', background: 'linear-gradient(135deg, #8b5cf6, #06b6d4)',
                    color: 'white', fontWeight: 700, border: 'none', cursor: address ? 'pointer' : 'not-allowed'
                  }}
                >
                  {address ? 'Fund Now' : 'Connect Wallet'}
                </button>
              </div>
            ) : (
              <div style={{ padding: '12px', borderRadius: '12px', background: isOwner ? 'rgba(234, 179, 8, 0.1)' : 'rgba(239, 68, 68, 0.1)', color: isOwner ? '#eab308' : '#ef4444', textAlign: 'center' }}>
                {isOwner ? "You can't fund your own campaign" : "Campaign has ended"}
              </div>
            )}

            {isOwner && (
              <button 
                onClick={handleDelete}
                style={{
                  width: '100%', marginTop: '16px', padding: '12px', borderRadius: '12px', background: 'rgba(239, 68, 68, 0.1)',
                  color: '#ef4444', border: '1px solid rgba(239, 68, 68, 0.2)', fontWeight: 600, cursor: 'pointer'
                }}
              >
                Delete Campaign
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CampaignDetails;
