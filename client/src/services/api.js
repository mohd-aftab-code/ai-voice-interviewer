// API service functions
import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

export const interviewAPI = {
  getNextQuestion: async (role, prevAnswer, language, questionCount) => {
    const response = await axios.post(`${API_BASE_URL}/next-question`, {
      role,
      prevAnswer,
      language,
      questionCount
    });
    return response.data;
  },

  evaluateAnswer: async (question, answer, language) => {
    const response = await axios.post(`${API_BASE_URL}/evaluate`, {
      question,
      answer,
      language
    });
    return response.data;
  },

  healthCheck: async () => {
    const response = await axios.get(`${API_BASE_URL}/health`);
    return response.data;
  },

  textToSpeech: async (text, language = "en") => {
    const response = await axios.post(
      `${API_BASE_URL}/text-to-speech`,
      { text, language },
      { 
        responseType: 'blob', // Important: receive audio as blob
        timeout: 30000 // 30 seconds timeout for TTS
      }
    );
    return response.data; // Returns blob
  }
};

