import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';

// Check if browser supports speech recognition
if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
  console.warn('Speech recognition not supported in this browser');
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

