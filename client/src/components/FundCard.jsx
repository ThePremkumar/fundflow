import React from "react";
import { thirdweb } from "../assets";
import { daysLeft } from "../utils";
import { useTheme } from "../context/ThemeContext";

const FundCard = ({ owner, title, description, target, deadline, amountCollected, image, category, handleClick }) => {
  const { isDark } = useTheme();
  const remainingDays = daysLeft(deadline);
  const isExpired = remainingDays <= 0;
  const progress = Math.min((parseFloat(amountCollected) / parseFloat(target)) * 100, 100);
  const isGoalReached = progress >= 100;

  const truncateAddress = (addr) => {
    if (!addr) return '';
    return `${addr.slice(0, 6)}...${addr.slice(-4)}`;
  };

  return (
    <div 
      onClick={handleClick}
      className={`
        group relative w-full sm:w-[320px]
        rounded-2xl overflow-hidden cursor-pointer
        transition-all duration-500 ease-out
        hover:-translate-y-2 hover:shadow-elevated hover:shadow-primary-500/10
        ${isDark 
          ? 'bg-gradient-card border-white/5 hover:border-primary-500/30' 
          : 'bg-white border-slate-200 hover:border-primary-500/30 shadow-lg'
        }
        border
      `}
    >
      {/* Image Container */}
      <div className="relative h-[180px] overflow-hidden">
        <img 
          src={image} 
          alt={title}
          className="
            w-full h-full object-cover
            transition-transform duration-700 ease-out
            group-hover:scale-110
          "
        />
        
        {/* Image Overlay Gradient */}
        <div className={`absolute inset-0 bg-gradient-to-t ${isDark ? 'from-dark-300/90' : 'from-slate-900/70'} via-transparent to-transparent`} />
        
        {/* Status Badge */}
        <div className="absolute top-4 left-4">
          <span className={`
            inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold
            backdrop-blur-md border
            ${isExpired 
              ? 'bg-red-500/20 text-red-400 border-red-500/30' 
              : isGoalReached
                ? 'bg-accent-500/20 text-accent-400 border-accent-500/30'
                : 'bg-primary-500/20 text-primary-300 border-primary-500/30'
            }
          `}>
            <span className={`w-1.5 h-1.5 rounded-full ${
              isExpired ? 'bg-red-400' : isGoalReached ? 'bg-accent-400' : 'bg-primary-400 animate-pulse'
            }`} />
            {isExpired ? 'Ended' : isGoalReached ? 'Goal Reached' : 'Active'}
          </span>
        </div>

        {/* Category Badge */}
        <div className="absolute top-4 right-4">
          <span className="
            px-3 py-1.5 rounded-full text-xs font-medium
            bg-white/10 text-white/80 backdrop-blur-md
            border border-white/10
          ">
            {category || "Campaign"}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        {/* Title */}
        <h3 className={`
          text-lg font-bold leading-tight
          line-clamp-1 group-hover:text-primary-400
          transition-colors duration-300
          ${isDark ? 'text-white' : 'text-slate-800'}
        `}>
          {title}
        </h3>
        
        {/* Description */}
        <p className={`
          mt-2 text-sm leading-relaxed line-clamp-2
          ${isDark ? 'text-slate-400' : 'text-slate-500'}
        `}>
          {description}
        </p>

        {/* Progress Section */}
        <div className="mt-5">
          <div className="flex justify-between items-center mb-2">
            <span className={`text-xs font-medium ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              Progress
            </span>
            <span className={`text-xs font-bold ${isDark ? 'text-white' : 'text-slate-800'}`}>
              {progress.toFixed(1)}%
            </span>
          </div>
          
          {/* Progress Bar */}
          <div className={`relative h-2 rounded-full overflow-hidden ${isDark ? 'bg-dark-50' : 'bg-slate-100'}`}>
            <div 
              className={`
                absolute top-0 left-0 h-full rounded-full
                transition-all duration-700 ease-out
                ${isGoalReached 
                  ? 'bg-gradient-success' 
                  : isExpired 
                    ? 'bg-gradient-to-r from-red-500 to-orange-500'
                    : 'bg-gradient-primary'
                }
              `}
              style={{ width: `${progress}%` }}
            >
              {/* Shimmer Effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer" />
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className={`flex justify-between mt-5 pt-4 border-t ${isDark ? 'border-white/5' : 'border-slate-100'}`}>
          <div>
            <p className={`text-lg font-bold ${isDark ? 'text-white' : 'text-slate-800'}`}>
              {amountCollected} <span className="text-sm text-primary-400">ETH</span>
            </p>
            <p className={`text-xs mt-0.5 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              of {target} ETH goal
            </p>
          </div>
          
          <div className="text-right">
            <p className={`text-lg font-bold ${isExpired ? 'text-red-400' : isDark ? 'text-white' : 'text-slate-800'}`}>
              {isExpired ? '0' : remainingDays}
            </p>
            <p className={`text-xs mt-0.5 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              {isExpired ? 'Ended' : 'days left'}
            </p>
          </div>
        </div>

        {/* Creator */}
        <div className={`flex items-center gap-3 mt-5 pt-4 border-t ${isDark ? 'border-white/5' : 'border-slate-100'}`}>
          <div className="
            w-9 h-9 rounded-lg bg-gradient-primary
            flex items-center justify-center
            border border-white/10
          ">
            <img src={thirdweb} alt="creator" className="w-5 h-5 object-contain" />
          </div>
          <div className="flex-1 min-w-0">
            <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Created by</p>
            <p className={`text-sm font-medium truncate ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
              {truncateAddress(owner)}
            </p>
          </div>
          
          {/* Arrow Indicator */}
          <div className={`
            w-8 h-8 rounded-lg flex items-center justify-center
            transition-all duration-300
            group-hover:bg-primary-500/20
            ${isDark ? 'bg-white/5' : 'bg-slate-100'}
          `}>
            <svg className={`w-4 h-4 transition-colors ${isDark ? 'text-slate-400' : 'text-slate-500'} group-hover:text-primary-400`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </div>
      </div>

      {/* Hover Glow Effect */}
      <div className="
        absolute inset-0 opacity-0 group-hover:opacity-100
        transition-opacity duration-500 pointer-events-none
        bg-gradient-to-t from-primary-500/5 to-transparent
      " />
    </div>
  );
};

export default FundCard;
