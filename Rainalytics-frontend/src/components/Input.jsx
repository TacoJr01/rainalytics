import { useState } from 'react';

const Input = ({
  label,
  type = 'text',
  placeholder = '',
  value,
  onChange,
  error = '',
  helperText = '',
  disabled = false,
  className = '',
  ...props
}) => {
  const [isFocused, setIsFocused] = useState(false);
  
  const containerClasses = `relative ${className}`;
  
  const inputClasses = `
    w-full px-4 py-2.5 rounded-lg border bg-blue-900/30 backdrop-blur-sm 
    text-white placeholder-blue-300/70 transition-all duration-200
    ${isFocused 
      ? 'border-blue-400/70 ring-2 ring-blue-500/30 shadow-md' 
      : 'border-blue-700/50 hover:border-blue-600/60'
    }
    ${error ? 'border-red-400/70 ring-2 ring-red-500/30' : ''}
    ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
    focus:outline-none
  `;
  
  const labelClasses = `
    block mb-2 text-sm font-medium transition-colors duration-200
    ${error ? 'text-red-300' : 'text-blue-200'}
  `;
  
  return (
    <div className={containerClasses}>
      {label && (
        <label className={labelClasses}>
          {label}
        </label>
      )}
      
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
        className={inputClasses}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        {...props}
      />
      
      {(error || helperText) && (
        <p className={`mt-1.5 text-sm ${error ? 'text-red-300' : 'text-blue-300/80'}`}>
          {error || helperText}
        </p>
      )}
    </div>
  );
};

export default Input;