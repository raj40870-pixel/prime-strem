import React from 'react';

const OfflineMessage = ({ isOnline, lang }) => {
  if (isOnline) return null;

  const message = lang === 'hi' 
    ? 'आप अभी ऑफलाइन हैं। कृपया अपना इंटरनेट कनेक्शन चेक करें।' 
    : 'You are currently offline. Please check your internet connection.';

  return (
    <div className="offline-banner">
      <p>{message}</p>
    </div>
  );
};

export default OfflineMessage;
