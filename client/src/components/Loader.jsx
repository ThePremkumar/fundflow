import React from 'react'

const Loader = () => {
  return (
    <div className="
      fixed inset-0 z-[9999]
      bg-dark-300/95 backdrop-blur-md
      flex items-center justify-center
    ">
      <div className="flex flex-col items-center">
        {/* Spinner */}
        <div className="relative w-16 h-16">
          {/* Outer ring */}
          <div className="
            absolute inset-0 rounded-full
            border-2 border-primary-500/20
          " />
          
          {/* Spinning ring */}
          <div className="
            absolute inset-0 rounded-full
            border-2 border-transparent border-t-primary-500
            animate-spin
          " />
          
          {/* Inner spinning ring */}
          <div className="
            absolute inset-2 rounded-full
            border-2 border-transparent border-b-purple-500
            animate-spin
          " style={{ animationDirection: 'reverse', animationDuration: '1.5s' }} />
          
          {/* Center dot */}
          <div className="
            absolute inset-0 flex items-center justify-center
          ">
            <div className="w-2 h-2 rounded-full bg-primary-500 animate-pulse" />
          </div>
        </div>
        
        {/* Text */}
        <p className="
          mt-6 text-white font-semibold
        ">
          Processing Transaction
        </p>
        <p className="
          mt-2 text-slate-400 text-sm
        ">
          Please wait while we confirm on the blockchain...
        </p>
        
        {/* Progress dots */}
        <div className="flex gap-1.5 mt-4">
          <div className="w-2 h-2 rounded-full bg-primary-500 animate-bounce" style={{ animationDelay: '0s' }} />
          <div className="w-2 h-2 rounded-full bg-primary-500 animate-bounce" style={{ animationDelay: '0.2s' }} />
          <div className="w-2 h-2 rounded-full bg-primary-500 animate-bounce" style={{ animationDelay: '0.4s' }} />
        </div>
      </div>
    </div>
  )
}

export default Loader