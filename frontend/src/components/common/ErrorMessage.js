import React from 'react';

const ErrorMessage = ({ message, onRetry }) => {
  return (
    <div className="alert alert-error">
      <div className="error-content">
        <p>{message}</p>
        {onRetry && (
          <button onClick={onRetry} className="btn btn-sm btn-outline">
            Try Again
          </button>
        )}
      </div>
    </div>
  );
};

export default ErrorMessage;
