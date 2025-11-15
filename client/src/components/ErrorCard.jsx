import React from 'react';

const ErrorCard = ({ error, onClose, onEnableDemo }) => {
  if (!error) return null;

  const isCritical = error.type === 'quota_exceeded';

  return (
    <div className={`rounded-xl p-5 mb-6 shadow-lg animate-slide-in-down border-2 ${
      isCritical ? 'error-card-critical' : 'error-card-warning'
    }`}>
      <div className="flex items-center gap-3 mb-3">
        <span className="text-2xl">
          {isCritical ? '⚠️' : '❌'}
        </span>
        <h3 className={`text-xl font-semibold flex-1 ${
          isCritical ? 'error-title-critical' : 'error-title-warning'
        }`}>
          {error.title || 'Error'}
        </h3>
        <button
          onClick={onClose}
          className={`text-2xl rounded-full w-8 h-8 flex items-center justify-center transition-all ${
            isCritical ? 'error-close-btn-critical' : 'error-close-btn-warning'
          }`}
        >
          ×
        </button>
      </div>
      <p className={`mb-4 text-base leading-relaxed ${
        isCritical ? 'error-text-critical' : 'error-text-warning'
      }`}>
        {error.message}
      </p>
      {isCritical && (
        <div className="bg-white/70 p-4 rounded-lg mt-4">
          <p className={`font-semibold mb-2 ${isCritical ? 'error-title-critical' : 'error-title-warning'}`}>
            Options:
          </p>
          <ul className={`list-disc pl-5 space-y-2 ${isCritical ? 'error-text-critical' : 'error-text-warning'}`}>
            <li>
              Go to{' '}
              <a
                href="https://platform.openai.com/account/billing"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent font-semibold hover:underline"
              >
                OpenAI Billing
              </a>{' '}
              to add credits
            </li>
            <li>Or use a different API key with available quota</li>
            {error.showDemoOption && (
              <li>
                <strong>Try Demo Mode:</strong> Continue practicing with sample questions (no API needed)
                <button
                  className="btn-demo mt-2 w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-3 px-5 rounded-lg transition-all transform hover:-translate-y-0.5 shadow-md"
                  onClick={onEnableDemo}
                >
                  🎮 Enable Demo Mode
                </button>
              </li>
            )}
          </ul>
        </div>
      )}
    </div>
  );
};

export default ErrorCard;

