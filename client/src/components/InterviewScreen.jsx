import React from 'react';
import InterviewPanel from './InterviewPanel';

const InterviewScreen = ({
  formData,
  role,
  listening,
  waitingForAnswer,
  transcript,
  language,
  onEndInterview
}) => {
  return (
    <>
      {onEndInterview && (
        <div className="flex justify-center mb-5 animate-fade-in">
          <button
            onClick={onEndInterview}
            className="end-interview-btn"
          >
            <span>⏹️</span>
            {language === "hi" ? "इंटरव्यू समाप्त करें" : "End Interview"}
          </button>
        </div>
      )}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_2px_1fr] gap-5 mt-5 min-h-[70vh] animate-fade-in">
        <InterviewPanel
          type="ai"
          name="AI Interviewer"
          role={role}
          status="speaking"
          listening={listening}
          waitingForAnswer={waitingForAnswer}
          language={language}
        />
        <div className="hidden lg:block w-0.5 bg-gradient-to-b from-transparent via-light/30 to-transparent"></div>
        <InterviewPanel
          type="user"
          name={formData.name || "You"}
          role={formData.currentRole || "Candidate"}
          status="idle"
          listening={listening}
          waitingForAnswer={waitingForAnswer}
          transcript={transcript}
          language={language}
        />
      </div>
    </>
  );
};

export default InterviewScreen;

