import React from 'react';

const Header = () => {
  return (
    <header className="text-center mb-8 animate-fade-in-down">
      <div className="bg-accent/15 backdrop-blur-md p-8 rounded-2xl shadow-2xl border-2 border-light/10">
        <div className="flex items-center justify-center gap-4 mb-3">
          <span className="text-5xl animate-pulse">🎙️</span>
          <h1 className="text-4xl font-bold text-light drop-shadow-lg">
            AI Voice Interviewer
          </h1>
        </div>
        <p className="text-light/80 text-base mt-2 font-normal">
          Practice your interview skills with AI-powered voice interaction
        </p>
      </div>
    </header>
  );
};

export default Header;

