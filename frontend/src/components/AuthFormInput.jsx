// src/components/AuthFormInput.jsx
import React from 'react';

const AuthFormInput = React.forwardRef(({ label, type = 'text', id, placeholder, error, ...rest }, ref) => {
  return (
    <div className="form-group">
      <label htmlFor={id} className="form-label">
        {label}
      </label>
      <input
        ref={ref}
        type={type}
        id={id}
        className={`form-input ${error ? 'input-error' : ''}`}
        placeholder={placeholder}
        {...rest}
      />
      {error && <span className="error-text">{error}</span>}
    </div>
  );
});

AuthFormInput.displayName = 'AuthFormInput';

export default AuthFormInput;
