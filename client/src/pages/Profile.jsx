import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom';

import { useStateContext } from '../context'
import { useTheme } from '../context/ThemeContext';
import { useUserProfile } from '../context/UserProfileContext';
import { thirdweb } from '../assets';
import { daysLeft } from '../utils';

const Profile = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [campaigns, setCampaigns] = useState([]);
  const [filteredCampaigns, setFilteredCampaigns] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [isEditingName, setIsEditingName] = useState(false);
  const [tempName, setTempName] = useState("");
  const { isDark } = useTheme();
  const { userProfile, updateName } = useUserProfile();

  const { address, contract, getUserCampaigns } = useStateContext();

  const fetchCampaigns = async () => {
    setIsLoading(true);
    try {
      const data = await getUserCampaigns();
      setCampaigns(data);
      setFilteredCampaigns(data);
    } catch (error) {
      console.error("Error fetching user campaigns:", error);
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    if(contract) fetchCampaigns();
  }, [address, contract]);

  useEffect(() => {
    setTempName(userProfile.name || "");
  }, [userProfile.name]);

  // Handle search
  useEffect(() => {
    if (searchQuery.trim() === "") {
      setFilteredCampaigns(campaigns);
    } else {
      const query = searchQuery.toLowerCase();
      const filtered = campaigns.filter(
        (campaign) =>
          campaign.title.toLowerCase().includes(query) ||
          campaign.description.toLowerCase().includes(query)
      );
      setFilteredCampaigns(filtered);
    }
  }, [searchQuery, campaigns]);

  const handleSaveName = () => {
    updateName(tempName.trim());
    setIsEditingName(false);
  };

  const truncateAddress = (addr) => {
    if (!addr) return '';
    return `${addr.slice(0, 8)}...${addr.slice(-6)}`;
  };

  const handleNavigate = (campaign) => {
    navigate(`/campaign-details/${campaign.title}`, { state: campaign });
  };

  // Stats
  const totalRaised = campaigns.reduce((acc, c) => acc + parseFloat(c.amountCollected || 0), 0);
  const activeCampaignsCount = campaigns.filter(c => new Date(c.deadline).getTime() > Date.now()).length;
  const completedCampaigns = campaigns.length - activeCampaignsCount;

  // Inline Styles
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

  const statItemStyle = {
    padding: '24px',
    borderRadius: '20px',
    background: isDark ? 'rgba(26, 26, 36, 0.6)' : '#f8fafc',
    border: isDark ? '1px solid rgba(255, 255, 255, 0.06)' : '1px solid #e2e8f0',
    flex: 1,
    minWidth: '140px'
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
      {/* Profile Header */}
      <section style={cardStyle}>
        {/* Decorative Elements */}
        <div style={{
          position: 'absolute',
          top: 0,
          right: 0,
          width: '320px',
          height: '320px',
          borderRadius: '50%',
          background: 'rgba(139, 92, 246, 0.1)',
          filter: 'blur(100px)',
          pointerEvents: 'none'
        }} />
        
        <div style={{ position: 'relative', zIndex: 10 }}>
          {address ? (
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '24px' }}>
              {/* Avatar */}
              <div style={{ position: 'relative' }}>
                <div style={{
                  width: '96px',
                  height: '96px',
                  borderRadius: '20px',
                  background: 'linear-gradient(135deg, #8b5cf6, #06b6d4)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  border: '4px solid rgba(255,255,255,0.1)',
                  boxShadow: '0 0 20px rgba(139, 92, 246, 0.4)'
                }}>
                  {userProfile.name ? (
                    <span style={{ color: 'white', fontWeight: 'bold', fontSize: '36px' }}>
                      {userProfile.name.charAt(0).toUpperCase()}
                    </span>
                  ) : (
                    <img src={thirdweb} alt="avatar" style={{ width: '48px', height: '48px' }} />
                  )}
                </div>
              </div>

              {/* User Info */}
              <div style={{ flex: 1 }}>
                <div style={{ marginBottom: '12px' }}>
                  {isEditingName ? (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <input
                        type="text"
                        value={tempName}
                        onChange={(e) => setTempName(e.target.value)}
                        style={{
                          padding: '8px 16px',
                          borderRadius: '12px',
                          border: isDark ? '1px solid rgba(255,255,255,0.1)' : '1px solid #e2e8f0',
                          background: isDark ? '#0c0c10' : 'white',
                          color: isDark ? 'white' : '#1e293b',
                          outline: 'none'
                        }}
                        autoFocus
                      />
                      <button
                        onClick={handleSaveName}
                        style={{
                          padding: '8px 16px',
                          borderRadius: '12px',
                          background: '#10b981',
                          color: 'white',
                          border: 'none',
                          cursor: 'pointer',
                          fontWeight: 600
                        }}
                      >
                        Save
                      </button>
                      <button
                        onClick={() => setIsEditingName(false)}
                        style={{
                          padding: '8px 16px',
                          borderRadius: '12px',
                          background: 'transparent',
                          color: isDark ? '#94a3b8' : '#64748b',
                          border: isDark ? '1px solid rgba(255,255,255,0.1)' : '1px solid #e2e8f0',
                          cursor: 'pointer'
                        }}
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <h1 style={{ fontSize: '28px', fontWeight: 700, color: isDark ? 'white' : '#1e293b', margin: 0 }}>
                        {userProfile.name || 'Anonymous User'}
                      </h1>
                      <button
                        onClick={() => setIsEditingName(true)}
                        style={{
                          background: 'transparent',
                          border: 'none',
                          cursor: 'pointer',
                          color: '#64748b'
                        }}
                      >
                        <svg style={{ width: '16px', height: '16px' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                        </svg>
                      </button>
                    </div>
                  )}
                </div>

                <div style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '8px 16px',
                  borderRadius: '12px',
                  background: isDark ? 'rgba(12, 12, 18, 0.4)' : '#f1f5f9',
                  border: isDark ? '1px solid rgba(255,255,255,0.05)' : '1px solid #e2e8f0'
                }}>
                  <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#10b981' }} />
                  <span style={{ fontSize: '14px', fontFamily: 'monospace', color: isDark ? '#cbd5e1' : '#475569' }}>
                    {truncateAddress(address)}
                  </span>
                </div>
              </div>

              <button
                onClick={() => navigate('/create-campaign')}
                style={{
                  padding: '12px 24px',
                  borderRadius: '16px',
                  background: 'linear-gradient(135deg, #8b5cf6, #06b6d4)',
                  color: 'white',
                  fontWeight: 600,
                  border: 'none',
                  cursor: 'pointer',
                  boxShadow: '0 4px 20px rgba(139, 92, 246, 0.3)'
                }}
              >
                + New Campaign
              </button>
            </div>
          ) : (
            <div style={{ textAlign: 'center', padding: '24px 0' }}>
              <h2 style={{ color: isDark ? 'white' : '#1e293b' }}>Please Connect Wallet</h2>
            </div>
          )}
        </div>
      </section>

      {/* Stats Row */}
      {address && (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px' }}>
          <div style={statItemStyle}>
            <span style={{ fontSize: '14px', color: isDark ? '#94a3b8' : '#64748b' }}>Total Campaigns</span>
            <div style={{ fontSize: '32px', fontWeight: 700, color: isDark ? 'white' : '#1e293b', marginTop: '8px' }}>
              {campaigns.length}
            </div>
          </div>
          <div style={statItemStyle}>
            <span style={{ fontSize: '14px', color: isDark ? '#94a3b8' : '#64748b' }}>ETH Raised</span>
            <div style={{ fontSize: '32px', fontWeight: 700, color: isDark ? 'white' : '#1e293b', marginTop: '8px' }}>
              {totalRaised.toFixed(2)}
            </div>
          </div>
          <div style={statItemStyle}>
            <span style={{ fontSize: '14px', color: isDark ? '#94a3b8' : '#64748b' }}>Active</span>
            <div style={{ fontSize: '32px', fontWeight: 700, color: isDark ? 'white' : '#1e293b', marginTop: '8px' }}>
              {activeCampaignsCount}
            </div>
          </div>
          <div style={statItemStyle}>
            <span style={{ fontSize: '14px', color: isDark ? '#94a3b8' : '#64748b' }}>Completed</span>
            <div style={{ fontSize: '32px', fontWeight: 700, color: isDark ? 'white' : '#1e293b', marginTop: '8px' }}>
              {completedCampaigns}
            </div>
          </div>
        </div>
      )}

      {/* My Campaigns Section */}
      {address && (
        <div>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '16px', marginBottom: '24px' }}>
            <h2 style={{ fontSize: '24px', fontWeight: 700, color: isDark ? 'white' : '#1e293b', margin: 0 }}>
              My Campaigns
            </h2>
            
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              padding: '8px 16px',
              borderRadius: '12px',
              background: isDark ? '#1a1a24' : 'white',
              border: isDark ? '1px solid rgba(255,255,255,0.05)' : '1px solid #e2e8f0',
              width: '100%',
              maxWidth: '320px'
            }}>
              <svg style={{ width: '18px', height: '18px', color: '#64748b' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{
                  flex: 1,
                  background: 'transparent',
                  border: 'none',
                  outline: 'none',
                  color: isDark ? 'white' : '#1e293b',
                  fontSize: '14px'
                }}
              />
            </div>
          </div>

          {!isLoading && filteredCampaigns.length === 0 && (
            <div style={{ ...cardStyle, textAlign: 'center', padding: '64px 24px' }}>
              <p style={{ color: isDark ? '#94a3b8' : '#64748b' }}>No campaigns found.</p>
            </div>
          )}

          {/* Grid */}
          {!isLoading && filteredCampaigns.length > 0 && (
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
              gap: '24px'
            }}>
              {filteredCampaigns.map((campaign, index) => {
                const remainingDays = daysLeft(campaign.deadline);
                const expired = new Date(campaign.deadline).getTime() <= Date.now();
                const progress = Math.min((parseFloat(campaign.amountCollected) / parseFloat(campaign.target)) * 100, 100);

                return (
                  <div 
                    key={campaign.pId || index}
                    onClick={() => handleNavigate(campaign)}
                    style={{
                      background: isDark ? 'rgba(26, 26, 36, 0.8)' : 'white',
                      border: isDark ? '1px solid rgba(255, 255, 255, 0.06)' : '1px solid #e2e8f0',
                      borderRadius: '20px',
                      overflow: 'hidden',
                      cursor: 'pointer'
                    }}
                  >
                    <div style={{ height: '160px', overflow: 'hidden' }}>
                      <img src={campaign.image} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>
                    <div style={{ padding: '20px' }}>
                      <h3 style={{ fontSize: '16px', fontWeight: 700, color: isDark ? 'white' : '#1e293b', margin: '0 0 8px 0' }}>{campaign.title}</h3>
                      <p style={{ fontSize: '14px', color: isDark ? '#94a3b8' : '#64748b', marginBottom: '16px', height: '40px', overflow: 'hidden' }}>{campaign.description}</p>
                      
                      <div style={{ height: '6px', background: isDark ? '#0c0c10' : '#f1f5f9', borderRadius: '999px', overflow: 'hidden', marginBottom: '16px' }}>
                        <div style={{ height: '100%', width: `${progress}%`, background: 'linear-gradient(90deg, #8b5cf6, #06b6d4)' }} />
                      </div>

                      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <div>
                          <div style={{ fontWeight: 700, color: isDark ? 'white' : '#1e293b' }}>{campaign.amountCollected} ETH</div>
                          <div style={{ fontSize: '12px', color: '#8b5cf6' }}>Raised of {campaign.target}</div>
                        </div>
                        <div style={{ textAlign: 'right' }}>
                          <div style={{ fontWeight: 700, color: expired ? '#ef4444' : (isDark ? 'white' : '#1e293b') }}>{expired ? '0' : remainingDays}</div>
                          <div style={{ fontSize: '12px', color: isDark ? '#64748b' : '#94a3b8' }}>{expired ? 'Ended' : 'Days Left'}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Profile;