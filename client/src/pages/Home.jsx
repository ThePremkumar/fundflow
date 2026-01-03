import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useStateContext } from "../context";
import { useTheme } from "../context/ThemeContext";
import { useUserProfile } from "../context/UserProfileContext";
import { thirdweb } from "../assets";
import { daysLeft } from "../utils";
import { categories } from "../constants";

const Home = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [campaigns, setCampaigns] = useState([]);
  const { isDark } = useTheme();
  const { userProfile } = useUserProfile();
  const { address, contract, getCampaigns } = useStateContext();

  const fetchCampaigns = async () => {
    if (!getCampaigns) return;
    setIsLoading(true);
    try {
      const data = await getCampaigns();
      const activeCampaigns = data.filter(
        (campaign) => campaign.owner !== "0x0000000000000000000000000000000000000000"
      );
      setCampaigns(activeCampaigns);
    } catch (error) {
      console.error("Error fetching campaigns:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (contract) fetchCampaigns();
  }, [address, contract]); 

  // Stats
  const totalRaised = campaigns.reduce((acc, c) => acc + parseFloat(c.amountCollected || 0), 0);
  const activeCampaignsCount = campaigns.filter(c => new Date(c.deadline) > new Date()).length;
  const successfulCampaigns = campaigns.filter(c => parseFloat(c.amountCollected) >= parseFloat(c.target)).length;
  const successRate = campaigns.length > 0 ? ((successfulCampaigns / campaigns.length) * 100).toFixed(0) : 0;

  // Featured campaigns
  const featuredCampaigns = [...campaigns]
    .filter(c => new Date(c.deadline) > new Date())
    .sort((a, b) => parseFloat(b.amountCollected) - parseFloat(a.amountCollected))
    .slice(0, 6);

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good Morning";
    if (hour < 18) return "Good Afternoon";
    return "Good Evening";
  };

  const truncateAddress = (addr) => {
    if (!addr) return '';
    return `${addr.slice(0, 6)}...${addr.slice(-4)}`;
  };

  const handleNavigate = (campaign) => {
    navigate(`/campaign-details/${campaign.title}`, { state: campaign });
  };

  const stats = [
    { label: "Total Campaigns", value: campaigns.length, icon: "📊" },
    { label: "ETH Raised", value: totalRaised.toFixed(2), icon: "💎" },
    { label: "Active Now", value: activeCampaignsCount, icon: "⚡" },
    { label: "Success Rate", value: `${successRate}%`, icon: "🎯" },
  ];

  // Styles
  const cardStyle = {
    background: isDark 
      ? 'linear-gradient(135deg, rgba(26, 26, 36, 0.8) 0%, rgba(19, 19, 26, 0.9) 100%)'
      : 'white',
    border: isDark ? '1px solid rgba(255, 255, 255, 0.06)' : '1px solid #e2e8f0',
    boxShadow: isDark ? 'none' : '0 10px 40px rgba(0, 0, 0, 0.1)',
    borderRadius: '24px'
  };

  const buttonPrimaryStyle = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    padding: '12px 24px',
    borderRadius: '12px',
    fontWeight: 600,
    fontSize: '14px',
    color: 'white',
    background: 'linear-gradient(135deg, #8b5cf6 0%, #06b6d4 100%)',
    boxShadow: '0 4px 20px rgba(139, 92, 246, 0.3)',
    border: 'none',
    cursor: 'pointer',
    transition: 'transform 0.2s ease'
  };

  const buttonSecondaryStyle = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    padding: '12px 24px',
    borderRadius: '12px',
    fontWeight: 600,
    fontSize: '14px',
    color: isDark ? 'white' : '#0f172a',
    background: 'transparent',
    border: isDark ? '1px solid rgba(255, 255, 255, 0.1)' : '1px solid #e2e8f0',
    cursor: 'pointer',
    transition: 'transform 0.2s ease'
  };

  const iconStyle = {
    width: '20px',
    height: '20px',
    flexShrink: 0
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
      {/* Hero Section */}
      <section style={{ ...cardStyle, padding: '32px 40px', position: 'relative', overflow: 'hidden' }}>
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
        <div style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          width: '240px',
          height: '240px',
          borderRadius: '50%',
          background: 'rgba(6, 182, 212, 0.1)',
          filter: 'blur(80px)',
          pointerEvents: 'none'
        }} />
        
        <div style={{ position: 'relative', zIndex: 10 }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '24px' }}>
            {/* Left Content */}
            <div style={{ maxWidth: '560px' }}>
              <span style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '4px 12px',
                borderRadius: '9999px',
                fontSize: '12px',
                fontWeight: 500,
                marginBottom: '16px',
                background: 'rgba(139, 92, 246, 0.1)',
                color: '#a78bfa',
                border: '1px solid rgba(139, 92, 246, 0.2)'
              }}>
                <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#a78bfa' }} />
                Web3 Crowdfunding
              </span>
              
              <h1 style={{ 
                fontSize: '36px', 
                fontWeight: 700, 
                marginBottom: '16px',
                color: isDark ? 'white' : '#0f172a'
              }}>
                {getGreeting()}, {userProfile.name || 'Explorer'} 👋
              </h1>
              
              <p style={{ 
                fontSize: '18px', 
                color: isDark ? '#94a3b8' : '#64748b',
                marginBottom: '24px'
              }}>
                Discover and fund innovative projects powered by blockchain technology
              </p>

              {/* CTA Buttons */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                <button onClick={() => navigate('/create-campaign')} style={buttonPrimaryStyle}>
                  <svg style={iconStyle} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                  Start a Campaign
                </button>
                <button onClick={() => navigate('/explore')} style={buttonSecondaryStyle}>
                  <svg style={iconStyle} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                  Explore All
                </button>
              </div>
            </div>

            {/* Right - Quick Stats */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '12px' }}>
              {stats.map((stat, i) => (
                <div 
                  key={i}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    padding: '16px',
                    borderRadius: '16px',
                    background: isDark ? 'rgba(26, 26, 36, 0.6)' : '#f8fafc',
                    border: isDark ? '1px solid rgba(255, 255, 255, 0.06)' : '1px solid #e2e8f0',
                    minWidth: '120px'
                  }}
                >
                  <span style={{ fontSize: '24px', marginBottom: '8px' }}>{stat.icon}</span>
                  <span style={{ 
                    fontSize: '24px', 
                    fontWeight: 700,
                    color: isDark ? 'white' : '#0f172a'
                  }}>
                    {stat.value}
                  </span>
                  <span style={{ fontSize: '12px', color: isDark ? '#94a3b8' : '#64748b' }}>
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section>
        <h2 style={{ 
          fontSize: '18px', 
          fontWeight: 600, 
          marginBottom: '16px',
          color: isDark ? 'white' : '#0f172a'
        }}>
          Browse Categories
        </h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
          {categories.slice(0, 6).map((cat) => (
            <button
              key={cat.id}
              onClick={() => navigate(`/explore?category=${cat.id}`)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '8px 16px',
                borderRadius: '12px',
                background: isDark ? 'rgba(26, 26, 36, 0.8)' : 'white',
                border: isDark ? '1px solid rgba(255, 255, 255, 0.06)' : '1px solid #e2e8f0',
                boxShadow: isDark ? 'none' : '0 2px 8px rgba(0, 0, 0, 0.05)',
                cursor: 'pointer',
                transition: 'transform 0.2s'
              }}
            >
              <span>{cat.icon}</span>
              <span style={{ 
                fontSize: '14px', 
                fontWeight: 500,
                color: isDark ? 'white' : '#334155'
              }}>
                {cat.name}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Featured Campaigns */}
      <section>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '20px' }}>🔥</span>
            <h2 style={{ 
              fontSize: '18px', 
              fontWeight: 600,
              color: isDark ? 'white' : '#0f172a'
            }}>
              Featured Campaigns
            </h2>
          </div>
          <button
            onClick={() => navigate('/explore')}
            style={{ 
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
              fontSize: '14px', 
              fontWeight: 500, 
              color: '#8b5cf6',
              background: 'none',
              border: 'none',
              cursor: 'pointer'
            }}
          >
            View All
            <svg style={{ width: '16px', height: '16px' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        {/* Loading */}
        {isLoading && (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '64px 0' }}>
            <div className="spinner" />
            <p style={{ marginTop: '16px', color: isDark ? '#94a3b8' : '#64748b' }}>
              Loading campaigns...
            </p>
          </div>
        )}

        {/* Empty State */}
        {!isLoading && campaigns.length === 0 && (
          <div style={{
            ...cardStyle,
            textAlign: 'center',
            padding: '64px 24px'
          }}>
            <div style={{
              width: '64px',
              height: '64px',
              margin: '0 auto 16px',
              borderRadius: '16px',
              background: 'rgba(139, 92, 246, 0.1)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <span style={{ fontSize: '32px' }}>🚀</span>
            </div>
            <h3 style={{ 
              fontSize: '18px', 
              fontWeight: 600, 
              marginBottom: '8px',
              color: isDark ? 'white' : '#0f172a'
            }}>
              No campaigns yet
            </h3>
            <p style={{ 
              marginBottom: '16px',
              color: isDark ? '#94a3b8' : '#64748b'
            }}>
              Be the first to launch a campaign!
            </p>
            <button onClick={() => navigate('/create-campaign')} style={buttonPrimaryStyle}>
              Create Campaign
            </button>
          </div>
        )}

        {/* Campaign Grid */}
        {!isLoading && featuredCampaigns.length > 0 && (
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', 
            gap: '20px' 
          }}>
            {featuredCampaigns.map((campaign, index) => {
              const remainingDays = daysLeft(campaign.deadline);
              const progress = Math.min((parseFloat(campaign.amountCollected) / parseFloat(campaign.target)) * 100, 100);
              const isGoalReached = progress >= 100;

              return (
                <div 
                  key={campaign.pId || index}
                  onClick={() => handleNavigate(campaign)}
                  style={{
                    ...cardStyle,
                    cursor: 'pointer',
                    overflow: 'hidden',
                    transition: 'transform 0.3s ease, box-shadow 0.3s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-6px)';
                    e.currentTarget.style.boxShadow = '0 20px 40px rgba(139, 92, 246, 0.15)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = isDark ? 'none' : '0 4px 20px rgba(0, 0, 0, 0.08)';
                  }}
                >
                  {/* Image */}
                  <div style={{ position: 'relative', height: '160px', overflow: 'hidden' }}>
                    <img 
                      src={campaign.image} 
                      alt={campaign.title}
                      style={{ 
                        width: '100%', 
                        height: '100%', 
                        objectFit: 'cover',
                        transition: 'transform 0.5s ease'
                      }}
                    />
                    <div style={{
                      position: 'absolute',
                      inset: 0,
                      background: 'linear-gradient(to top, rgba(0,0,0,0.6), transparent)'
                    }} />
                    
                    {/* Ranking Badge */}
                    {index < 3 && (
                      <div style={{ position: 'absolute', top: '12px', left: '12px' }}>
                        <span style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '4px',
                          padding: '4px 8px',
                          borderRadius: '9999px',
                          fontSize: '12px',
                          fontWeight: 700,
                          color: 'white',
                          background: 'linear-gradient(135deg, #f59e0b, #ef4444)'
                        }}>
                          🔥 #{index + 1}
                        </span>
                      </div>
                    )}
                    
                    {/* Status Badge */}
                    <div style={{ position: 'absolute', top: '12px', right: '12px' }}>
                      <span style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        padding: '4px 10px',
                        borderRadius: '9999px',
                        fontSize: '12px',
                        fontWeight: 600,
                        background: isGoalReached ? 'rgba(16, 185, 129, 0.15)' : 'rgba(139, 92, 246, 0.15)',
                        color: isGoalReached ? '#34d399' : '#a78bfa',
                        border: isGoalReached ? '1px solid rgba(16, 185, 129, 0.25)' : '1px solid rgba(139, 92, 246, 0.25)'
                      }}>
                        <span style={{
                          width: '6px',
                          height: '6px',
                          borderRadius: '50%',
                          background: isGoalReached ? '#34d399' : '#a78bfa'
                        }} />
                        {isGoalReached ? 'Funded' : 'Active'}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div style={{ padding: '16px' }}>
                    <h3 style={{ 
                      fontWeight: 600,
                      marginBottom: '4px',
                      color: isDark ? 'white' : '#0f172a',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap'
                    }}>
                      {campaign.title}
                    </h3>
                    <p style={{ 
                      fontSize: '14px',
                      color: isDark ? '#94a3b8' : '#64748b',
                      marginBottom: '12px',
                      display: '-webkit-box',
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: 'vertical',
                      overflow: 'hidden'
                    }}>
                      {campaign.description}
                    </p>
                    
                    {/* Progress Bar */}
                    <div className="progress-bar-container" style={{ marginBottom: '8px' }}>
                      <div 
                        className="progress-bar-fill"
                        style={{ 
                          width: `${progress}%`,
                          background: isGoalReached 
                            ? 'linear-gradient(90deg, #10b981, #059669)'
                            : 'linear-gradient(90deg, #8b5cf6, #06b6d4)'
                        }}
                      />
                    </div>
                    
                    <div style={{ 
                      display: 'flex', 
                      justifyContent: 'space-between', 
                      alignItems: 'center', 
                      fontSize: '14px' 
                    }}>
                      <span style={{ 
                        fontWeight: 600,
                        color: isDark ? 'white' : '#0f172a'
                      }}>
                        {campaign.amountCollected} <span style={{ color: '#8b5cf6' }}>ETH</span>
                      </span>
                      <span style={{ color: isDark ? '#94a3b8' : '#64748b' }}>
                        {remainingDays} days left
                      </span>
                    </div>

                    {/* Creator */}
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      marginTop: '12px',
                      paddingTop: '12px',
                      borderTop: isDark ? '1px solid rgba(255,255,255,0.05)' : '1px solid #f1f5f9'
                    }}>
                      <div style={{
                        width: '24px',
                        height: '24px',
                        borderRadius: '6px',
                        background: 'linear-gradient(135deg, #8b5cf6, #06b6d4)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}>
                        <img src={thirdweb} alt="" style={{ width: '12px', height: '12px' }} />
                      </div>
                      <span style={{ fontSize: '12px', color: isDark ? '#94a3b8' : '#64748b' }}>
                        {truncateAddress(campaign.owner)}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};

export default Home;
