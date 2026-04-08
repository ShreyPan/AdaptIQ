import { forwardRef, useState } from 'react';

const Input = forwardRef(function Input(
  { label, error, className = '', type = 'text', id, showPasswordToggle, ...props },
  ref
) {
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === 'password';
  const inputType = isPassword && showPassword ? 'text' : type;
  const inputId = id || label?.toLowerCase().replace(/\s+/g, '-');

  return (
    <div className="space-y-1.5 relative">
      {label && (
        <label
          htmlFor={inputId}
          className="block text-sm font-medium text-surface-50/80"
        >
          {label}
        </label>
      )}
      <div className="relative group/input">
        <input
          ref={ref}
          id={inputId}
          type={inputType}
          className={`w-full px-4 py-2.5 bg-surface-400/50 border border-surface-200/50 rounded-lg text-surface-50 placeholder:text-surface-50/30 transition-all duration-200 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500/50 hover:border-surface-100/50 ${
            error ? 'border-danger/70 focus:border-danger focus:ring-danger/50' : ''
          } ${isPassword && showPasswordToggle ? 'pr-12' : ''} ${className}`}
          {...props}
        />
        {isPassword && showPasswordToggle && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 rounded-md text-surface-50/30 hover:text-surface-50 hover:bg-surface-300/50 transition-all duration-200 cursor-pointer"
            tabIndex="-1"
          >
            {showPassword ? (
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88" />
              </svg>
            ) : (
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.644C3.483 8.647 6.31 6.31 9.5 6.31s6.017 2.337 7.464 5.368a1.012 1.012 0 010 .644C15.517 15.353 12.69 17.69 9.5 17.69s-6.017-2.337-7.464-5.368z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            )}
          </button>
        )}
      </div>
      {error && (
        <p className="text-sm text-danger flex items-center gap-1 animate-slide-down">
          <svg className="w-3.5 h-3.5 shrink-0" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
          {error}
        </p>
      )}
    </div>
  );
});

export default Input;
