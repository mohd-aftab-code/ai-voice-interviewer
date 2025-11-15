import React from 'react';

const DemoBanner = ({ onClose }) => {
  return (
    <div className="bg-gradient-to-r from-green-500 to-green-600 text-white p-4 rounded-xl mb-6 flex items-center gap-3 shadow-lg animate-slide-in-down">
      <span className="text-2xl">🎮</span>
      <span className="flex-1 text-sm">
        <strong>Demo Mode Active:</strong> Using sample questions and feedback (No API required)
      </span>
      <button
        onClick={onClose}
        className="bg-white/20 hover:bg-white/30 text-white text-2xl rounded-full w-7 h-7 flex items-center justify-center transition-all"
      >
        ×
      </button>
    </div>
  );
};

export default DemoBanner;

