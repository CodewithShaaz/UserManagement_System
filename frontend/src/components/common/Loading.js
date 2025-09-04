import React from 'react';

const Loading = ({ message = 'Loading...' }) => {
  return (
    <div className="loading-container">
      <div className="spinner"></div>
      <div className="loading-text">{message}</div>
    </div>
  );
};

export default Loading;
