import React from 'react'

const CustomButton = ({ btnType, title, handleClick, styles, disabled }) => {
  return (
    <button
      type={btnType}
      disabled={disabled}
      className={`
        relative overflow-hidden
        font-semibold text-[15px] leading-[26px] text-white
        min-h-[52px] px-6 rounded-xl
        transition-all duration-300 ease-out
        disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none
        hover:-translate-y-0.5 active:translate-y-0
        ${styles}
      `}
      onClick={handleClick}
    >
      {/* Button shine effect */}
      <span className="
        absolute inset-0
        bg-gradient-to-r from-transparent via-white/10 to-transparent
        -translate-x-full hover:translate-x-full
        transition-transform duration-700
      " />
      
      {/* Button content */}
      <span className="relative z-10">{title}</span>
    </button>
  )
}

export default CustomButton