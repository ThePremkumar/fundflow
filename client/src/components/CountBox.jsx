import React from 'react'

const CountBox = ({ title, value }) => {
  return (
    <div className="
      w-full p-5 rounded-2xl
      bg-gradient-card border border-white/5
      text-center
      transition-all duration-300
      hover:border-primary-500/30 hover:-translate-y-1
    ">
      <p className="
        text-3xl font-bold
        bg-gradient-to-r from-primary-400 to-purple-400
        bg-clip-text text-transparent
      ">
        {value}
      </p>
      <p className="
        text-sm font-medium text-slate-400
        mt-2 capitalize
      ">
        {title}
      </p>
    </div>
  )
}

export default CountBox