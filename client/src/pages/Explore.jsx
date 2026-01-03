import React, { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useStateContext } from "../context";
import { useTheme } from "../context/ThemeContext";
import { thirdweb } from "../assets";
import { daysLeft } from "../utils";

const Explore = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { getCampaigns, address, contract } = useStateContext();
  const { isDark } = useTheme();
  
  const [campaigns, setCampaigns] = useState([]);
  const [filteredCampaigns, setFilteredCampaigns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sortOrder, setSortOrder] = useState("highest");
  const [statusFilter, setStatusFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || "");

  // Update search query from URL params
  useEffect(() => {
    const urlSearch = searchParams.get('search');
    if (urlSearch) {
      setSearchQuery(urlSearch);
    }
  }, [searchParams]);

  // Fetch ALL campaigns when contract is ready
  useEffect(() => {
    const fetchData = async () => {
      if (!contract) {
        setLoading(false);
        return;
      }
      
      setLoading(true);
      try {
        const allCampaigns = await getCampaigns();
        const validCampaigns = allCampaigns.filter(
          (campaign) => campaign.owner !== "0x0000000000000000000000000000000000000000"
        );
        setCampaigns(validCampaigns);
      } catch (error) {
        console.error("Error fetching campaigns:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [contract, getCampaigns]);

  // Re-filter
  useEffect(() => {
    if (campaigns.length > 0) {
      let filtered = [...campaigns];

      if (statusFilter === "active") {
        filtered = filtered.filter((c) => new Date(c.deadline).getTime() > Date.now());
      } else if (statusFilter === "expired") {
        filtered = filtered.filter((c) => new Date(c.deadline).getTime() <= Date.now());
      }

      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        filtered = filtered.filter(
          (c) =>
            c.title.toLowerCase().includes(query) ||
            c.description.toLowerCase().includes(query)
        );
      }

      filtered.sort((a, b) => {
        const amountA = parseFloat(a.amountCollected) || 0;
        const amountB = parseFloat(b.amountCollected) || 0;
        return sortOrder === "highest" ? amountB - amountA : amountA - amountB;
      });

      setFilteredCampaigns(filtered);
    } else {
      setFilteredCampaigns([]);
    }
  }, [campaigns, searchQuery, statusFilter, sortOrder]);

  const handleSearch = (query) => {
    setSearchQuery(query);
    if (query.trim()) {
      navigate(`/explore?search=${encodeURIComponent(query)}`, { replace: true });
    } else {
      navigate('/explore', { replace: true });
    }
  };

  const truncateAddress = (addr) => {
    if (!addr) return '';
    return `${addr.slice(0, 6)}...${addr.slice(-4)}`;
  };

  const handleNavigate = (campaign) => {
    navigate(`/campaign-details/${campaign.title}`, { state: campaign });
  };

  // Inline Styles
  const cardStyle = {
    background: isDark 
      ? 'linear-gradient(135deg, rgba(26, 26, 36, 0.8) 0%, rgba(19, 19, 26, 0.9) 100%)'
      : 'white',
    border: isDark ? '1px solid rgba(255, 255, 255, 0.06)' : '1px solid #e2e8f0',
    borderRadius: '20px',
    overflow: 'hidden',
    cursor: 'pointer',
    transition: 'all 0.3s ease'
  };

  const inputContainerStyle = {
    flex: 1,
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '12px 16px',
    borderRadius: '12px',
    background: isDark ? '#1a1a24' : '#f8fafc',
    border: isDark ? '1px solid rgba(255, 255, 255, 0.05)' : '1px solid #e2e8f0'
  };

  const selectStyle = {
    padding: '12px 16px',
    borderRadius: '12px',
    background: isDark ? '#1a1a24' : '#f8fafc',
    color: isDark ? 'white' : '#1e293b',
    border: isDark ? '1px solid rgba(255, 255, 255, 0.05)' : '1px solid #e2e8f0',
    outline: 'none',
    cursor: 'pointer',
    fontWeight: 500,
    minWidth: '160px'
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* Header */}
      <div>
        <h1 style={{ fontSize: '32px', fontWeight: 700, color: isDark ? 'white' : '#1e293b', margin: 0 }}>
          Explore Campaigns
        </h1>
        <p style={{ marginTop: '8px', color: isDark ? '#94a3b8' : '#64748b', fontSize: '16px' }}>
          Discover and support amazing projects
        </p>
      </div>

      {/* Filters Section */}
      <div style={{
        ...cardStyle,
        padding: '24px',
        display: 'flex',
        flexDirection: 'column',
        gap: '20px'
      }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px' }}>
          {/* Search */}
          <div style={inputContainerStyle}>
            <svg style={{ width: '20px', height: '20px', color: '#64748b' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              placeholder="Search campaigns..."
              value={searchQuery}
              onChange={(e) => handleSearch(e.target.value)}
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

          {/* Status Filter */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            style={selectStyle}
          >
            <option value="all">All Campaigns</option>
            <option value="active">Active Only</option>
            <option value="expired">Expired Only</option>
          </select>

          {/* Sort Order */}
          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
            style={selectStyle}
          >
            <option value="highest">Highest Raised</option>
            <option value="lowest">Lowest Raised</option>
          </select>
        </div>

        {/* Results Tag */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontSize: '14px', color: isDark ? '#64748b' : '#94a3b8' }}>Results:</span>
          <span style={{
            fontSize: '12px',
            fontWeight: 600,
            padding: '4px 12px',
            borderRadius: '9999px',
            background: 'rgba(139, 92, 246, 0.1)',
            color: '#a78bfa',
            border: '1px solid rgba(139, 92, 246, 0.2)'
          }}>
            {filteredCampaigns.length} campaigns
          </span>
        </div>
      </div>

      {/* Loading State */}
      {loading && (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '80px 0' }}>
          <div className="spinner" />
          <p style={{ marginTop: '16px', color: isDark ? '#94a3b8' : '#64748b', fontWeight: 500 }}>
            Loading campaigns...
          </p>
        </div>
      )}

      {/* Empty State */}
      {!loading && filteredCampaigns.length === 0 && (
        <div style={{
          ...cardStyle,
          padding: '80px 24px',
          textAlign: 'center',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <div style={{
            width: '80px',
            height: '80px',
            borderRadius: '20px',
            background: isDark ? 'rgba(255, 255, 255, 0.05)' : '#f1f5f9',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '24px'
          }}>
            <svg style={{ width: '40px', height: '40px', color: '#64748b' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <h3 style={{ fontSize: '20px', fontWeight: 600, color: isDark ? 'white' : '#1e293b', marginBottom: '8px' }}>
            No campaigns found
          </h3>
          <p style={{ color: isDark ? '#94a3b8' : '#64748b' }}>
            Try adjusting your search or filters to find what you're looking for.
          </p>
        </div>
      )}

      {/* Grid */}
      {!loading && filteredCampaigns.length > 0 && (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: '24px'
        }}>
          {filteredCampaigns.map((campaign, index) => {
            const remainingDays = daysLeft(campaign.deadline);
            const expired = new Date(campaign.deadline).getTime() <= Date.now();
            const progress = Math.min((parseFloat(campaign.amountCollected) / parseFloat(campaign.target)) * 100, 100);
            const isOwner = address && campaign.owner.toLowerCase() === address.toLowerCase();

            return (
              <div 
                key={campaign.pId || index}
                onClick={() => handleNavigate(campaign)}
                style={cardStyle}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-8px)';
                  e.currentTarget.style.boxShadow = isDark ? '0 12px 30px rgba(0,0,0,0.4)' : '0 12px 30px rgba(0,0,0,0.1)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                {/* Image */}
                <div style={{ position: 'relative', height: '160px' }}>
                  <img 
                    src={campaign.image} 
                    alt={campaign.title}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                  <div style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(to top, rgba(0,0,0,0.7), transparent)'
                  }} />
                  
                  {/* Status Badge */}
                  <div style={{ position: 'absolute', top: '12px', left: '12px' }}>
                    <span style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      padding: '4px 10px',
                      borderRadius: '9999px',
                      fontSize: '11px',
                      fontWeight: 700,
                      background: expired ? 'rgba(239, 68, 68, 0.2)' : 'rgba(16, 185, 129, 0.2)',
                      color: expired ? '#f87171' : '#34d399',
                      border: `1px solid ${expired ? 'rgba(239, 68, 68, 0.3)' : 'rgba(16, 185, 129, 0.3)'}`,
                      backdropFilter: 'blur(4px)'
                    }}>
                      <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: expired ? '#ef4444' : '#10b981' }} />
                      {expired ? 'Ended' : 'Active'}
                    </span>
                  </div>

                  {isOwner && (
                    <div style={{ position: 'absolute', top: '12px', right: '12px' }}>
                      <span style={{
                        fontSize: '10px',
                        fontWeight: 700,
                        padding: '4px 8px',
                        borderRadius: '9999px',
                        background: 'rgba(234, 179, 8, 0.2)',
                        color: '#facc15',
                        border: '1px solid rgba(234, 179, 8, 0.3)',
                        backdropFilter: 'blur(4px)'
                      }}>
                        MY CAMPAIGN
                      </span>
                    </div>
                  )}
                </div>

                {/* Content */}
                <div style={{ padding: '20px' }}>
                  <h3 style={{
                    fontSize: '16px',
                    fontWeight: 700,
                    color: isDark ? 'white' : '#1e293b',
                    marginBottom: '8px',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap'
                  }}>
                    {campaign.title}
                  </h3>
                  <p style={{
                    fontSize: '14px',
                    color: isDark ? '#94a3b8' : '#64748b',
                    marginBottom: '16px',
                    display: '-webkit-box',
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden',
                    height: '40px'
                  }}>
                    {campaign.description}
                  </p>

                  {/* Progress Bar */}
                  <div style={{ marginBottom: '16px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                      <span style={{ fontSize: '12px', fontWeight: 600, color: isDark ? '#64748b' : '#94a3b8' }}>
                        Progress
                      </span>
                      <span style={{ fontSize: '12px', fontWeight: 700, color: isDark ? 'white' : '#1e293b' }}>
                        {progress.toFixed(0)}%
                      </span>
                    </div>
                    <div style={{ height: '6px', background: isDark ? '#0c0c10' : '#f1f5f9', borderRadius: '999px', overflow: 'hidden' }}>
                      <div style={{
                        height: '100%',
                        width: `${progress}%`,
                        background: 'linear-gradient(90deg, #8b5cf6, #06b6d4)',
                        borderRadius: '999px'
                      }} />
                    </div>
                  </div>

                  {/* Stats */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '16px', borderBottom: isDark ? '1px solid rgba(255,255,255,0.05)' : '1px solid #f1f5f9' }}>
                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                      <span style={{ fontSize: '14px', fontWeight: 700, color: isDark ? 'white' : '#1e293b' }}>
                        {campaign.amountCollected} <span style={{ color: '#8b5cf6', fontSize: '12px' }}>ETH</span>
                      </span>
                      <span style={{ fontSize: '11px', color: isDark ? '#64748b' : '#94a3b8' }}>Raised of {campaign.target}</span>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
                      <span style={{ fontSize: '14px', fontWeight: 700, color: expired ? '#ef4444' : (isDark ? 'white' : '#1e293b') }}>
                        {expired ? '0' : remainingDays}
                      </span>
                      <span style={{ fontSize: '11px', color: isDark ? '#64748b' : '#94a3b8' }}>{expired ? 'Ended' : 'Days Left'}</span>
                    </div>
                  </div>

                  {/* Creator */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '16px' }}>
                    <div style={{
                      width: '24px',
                      height: '24px',
                      borderRadius: '6px',
                      background: 'linear-gradient(135deg, #8b5cf6, #06b6d4)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      <img src={thirdweb} alt="T" style={{ width: '12px', height: '12px' }} />
                    </div>
                    <span style={{ fontSize: '12px', color: isDark ? '#94a3b8' : '#64748b', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {truncateAddress(campaign.owner)}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Explore;
