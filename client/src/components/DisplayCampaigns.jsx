import React from 'react';
import { useNavigate } from 'react-router-dom';
import { v4 as uuidv4 } from "uuid";
import FundCard from './FundCard';
import { useTheme } from '../context/ThemeContext';

const DisplayCampaigns = ({ title, isLoading, campaigns }) => {
  const navigate = useNavigate();
  const { isDark } = useTheme();

  const handleNavigate = (campaign) => {
    navigate(`/campaign-details/${campaign.title}`, { state: campaign })
  }
  
  return (
    <div className="animate-fade-in-up">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className={`text-2xl sm:text-3xl font-bold ${isDark ? 'text-white' : 'text-slate-800'}`}>
            {title}
          </h1>
          <p className={`mt-2 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
            {campaigns.length === 0 
              ? 'No campaigns found' 
              : `Showing ${campaigns.length} campaign${campaigns.length > 1 ? 's' : ''}`
            }
          </p>
        </div>
        
        {/* Campaign Count Badge */}
        <div className={`
          hidden sm:flex items-center gap-2 px-4 py-2
          ${isDark ? 'bg-gradient-card border-white/5' : 'bg-white border-slate-200 shadow-md'}
          rounded-xl border
        `}>
          <div className="w-2 h-2 rounded-full bg-primary-500 animate-pulse" />
          <span className={`text-sm font-semibold ${isDark ? 'text-white' : 'text-slate-800'}`}>
            {campaigns.length}
          </span>
          <span className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Total</span>
        </div>
      </div>

      {/* Loading State */}
      {isLoading && (
        <div className="flex flex-col items-center justify-center py-20">
          <div className="relative">
            {/* Loader Animation */}
            <div className="
              w-16 h-16 rounded-full 
              border-2 border-primary-500/20 border-t-primary-500
              animate-spin
            " />
            <div className="
              absolute inset-2 rounded-full
              border-2 border-primary-400/20 border-b-primary-400
              animate-spin
            " style={{ animationDirection: 'reverse', animationDuration: '1.5s' }} />
          </div>
          <p className={`mt-6 font-medium animate-pulse ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
            Loading campaigns...
          </p>
        </div>
      )}

      {/* Empty State */}
      {!isLoading && campaigns.length === 0 && (
        <div className={`
          flex flex-col items-center justify-center py-20
          ${isDark ? 'bg-gradient-card border-white/5' : 'bg-white border-slate-200 shadow-lg'}
          rounded-2xl border
        `}>
          {/* Empty Icon */}
          <div className={`
            w-20 h-20 rounded-2xl
            ${isDark ? 'bg-primary-500/10' : 'bg-primary-50'}
            flex items-center justify-center mb-6
          `}>
            <svg className="w-10 h-10 text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} 
                d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" 
              />
            </svg>
          </div>
          
          <h3 className={`text-xl font-semibold mb-2 ${isDark ? 'text-white' : 'text-slate-800'}`}>
            No campaigns yet
          </h3>
          <p className={`text-center max-w-md mb-6 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
            Be the first to create a campaign and start raising funds for your project!
          </p>
          
          <button
            onClick={() => navigate('/create-campaign')}
            className="
              flex items-center gap-2 px-6 py-3
              bg-gradient-primary rounded-xl
              text-white font-semibold text-sm
              transition-all duration-300
              hover:shadow-glow hover:-translate-y-0.5
            "
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Create Your First Campaign
          </button>
        </div>
      )}

      {/* Campaigns Grid */}
      {!isLoading && campaigns.length > 0 && (
        <div className="
          grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4
          gap-6
        ">
          {campaigns.map((campaign, index) => (
            <div 
              key={uuidv4()}
              className="animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <FundCard 
                {...campaign}
                handleClick={() => handleNavigate(campaign)}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default DisplayCampaigns