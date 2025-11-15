import React from 'react';

const InterviewPanel = ({ 
  type, 
  name, 
  role, 
  status, 
  listening, 
  waitingForAnswer, 
  transcript,
  language 
}) => {
  const isAI = type === 'ai';
  const statusText = {
    ai: {
      listening: language === "hi" ? "आपको सुन रहा है..." : "Listening to you...",
      waiting: language === "hi" ? "आपके जवाब की प्रतीक्षा..." : "Waiting for your answer...",
      speaking: language === "hi" ? "बोल रहा है..." : "Speaking..."
      
    },
    user: {
      speaking: language === "hi" ? "आप बोल रहे हैं..." : "You're speaking...",
      ready: language === "hi" ? "जवाब देने के लिए तैयार..." : "Ready to answer...",
      idle: language === "hi" ? "AI सुन रहा है..." : "Listening to AI..."
    }
  };

  const getStatusText = () => {
    if (isAI) {
      if (listening) return statusText.ai.listening;
      if (waitingForAnswer) return statusText.ai.waiting;
      return statusText.ai.speaking;
    } else {
      if (listening) return statusText.user.speaking;
      if (waitingForAnswer) return statusText.user.ready;
      return statusText.user.idle;
    }
  };

  const getStatusClass = () => {
    if (isAI) {
      if (listening) return 'listening';
      if (waitingForAnswer) return 'waiting';
      return 'speaking';
    } else {
      if (listening) return 'speaking';
      if (waitingForAnswer) return 'ready';
      return 'idle';
    }
  };

  return (
    <div className={`flex flex-col rounded-2xl border-2 shadow-2xl overflow-hidden relative ${
      isAI ? 'panel-ai' : 'panel-user'
    }`}>
      <div className="flex flex-col items-center justify-center p-10 min-h-[70vh] relative">
        <div className={`w-48 h-48 rounded-full flex items-center justify-center text-7xl relative mb-8 transition-all shadow-2xl border-4 ${
          isAI ? 'avatar-ai' : 'avatar-user'
        } ${listening && isAI ? 'animate-pulse' : ''}`}>
          <div className={`absolute inset-0 rounded-full opacity-0 transition-opacity ${
            isAI ? 'avatar-overlay-ai' : 'avatar-overlay-user'
          } ${!listening && !waitingForAnswer && isAI ? 'avatar-overlay-active animate-pulse' : ''}`}></div>
          <span className="relative z-10 drop-shadow-lg">
            {isAI ? '🤖' : '👤'}
          </span>
          {((!listening && !waitingForAnswer && isAI) || (listening && !isAI)) && (
            <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 z-20">
              <div className="flex gap-1 items-center justify-center">
                <span className="audio-bar audio-bar-1"></span>
                <span className="audio-bar audio-bar-2"></span>
                <span className="audio-bar audio-bar-3"></span>
              </div>
            </div>
          )}
        </div>
        <div className="text-center z-10">
          <h2 className="text-3xl font-bold text-light mb-4 drop-shadow-lg">
            {name}
          </h2>
          <div className={`inline-flex items-center gap-2.5 px-6 py-3 rounded-full text-base font-semibold mb-4 border-2 ${
            getStatusClass() === 'speaking' ? 'status-speaking' :
            getStatusClass() === 'listening' ? 'status-listening' :
            getStatusClass() === 'waiting' || getStatusClass() === 'ready' ? 'status-waiting' :
            'status-idle'
          }`}>
            <span className={`w-3 h-3 rounded-full animate-pulse ${
              getStatusClass() === 'speaking' ? 'status-dot-speaking' :
              getStatusClass() === 'listening' ? 'status-dot-listening' :
              getStatusClass() === 'waiting' || getStatusClass() === 'ready' ? 'status-dot-waiting' :
              'status-dot-idle'
            }`}></span>
            {getStatusText()}
          </div>
          <p className={`inline-block px-4 py-1.5 rounded-full text-sm border ${
            isAI ? 'role-badge-ai' : 'role-badge-user'
          }`}>
            {role}
          </p>
        </div>
        {listening && transcript && !isAI && (
          <div className="absolute bottom-5 left-1/2 transform -translate-x-1/2 max-w-[80%] z-20">
            <div className="transcript-bubble animate-bubble-appear">
              {transcript}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default InterviewPanel;

