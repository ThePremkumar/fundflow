import React from 'react'

const FormField = ({ labelName, placeholder, inputType, isTextArea, value, handleChange }) => {
  const inputClasses = `
    w-full py-4 px-5
    bg-dark-50 border border-white/10
    rounded-xl
    text-white text-[14px] font-medium
    placeholder:text-slate-500
    outline-none
    transition-all duration-300
    focus:border-primary-500/50 focus:shadow-[0_0_0_3px_rgba(99,102,241,0.15)]
    hover:border-white/20
  `;

  return (
    <label className="flex-1 w-full flex flex-col">
      {labelName && (
        <span className="
          font-medium text-[14px] leading-[22px]
          text-slate-300 mb-3
        ">
          {labelName}
        </span>
      )}
      {isTextArea ? (
        <textarea 
          required
          value={value}
          onChange={handleChange}
          rows={6}
          placeholder={placeholder}
          className={`${inputClasses} resize-none min-h-[140px]`}
        />
      ) : (
        <input 
          required
          value={value}
          onChange={handleChange}
          type={inputType}
          step="0.01"
          placeholder={placeholder}
          className={inputClasses}
        />
      )}
    </label>
  )
}

export default FormField