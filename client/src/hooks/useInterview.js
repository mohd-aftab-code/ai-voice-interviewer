// Custom hook for interview logic
import { useState, useEffect, useRef, useCallback } from 'react';
import SpeechRecognition, { useSpeechRecognition } from 'react-speech-recognition';
import { interviewAPI } from '../services/api';
import { getDemoQuestion, getDemoFeedback } from '../constants/demoData';
import { useSpeech } from './useSpeech';

export const useInterview = (role, language, demoMode = false) => {
  const [question, setQuestion] = useState("");
  const [feedback, setFeedback] = useState("");
  const [answer, setAnswer] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [questionCount, setQuestionCount] = useState(0);
  const [isInterviewActive, setIsInterviewActive] = useState(false);
  const [waitingForAnswer, setWaitingForAnswer] = useState(false);
  const silenceTimeoutRef = useRef(null);
  const lastTranscriptRef = useRef("");
  const isInterviewActiveRef = useRef(false);
  const { transcript, listening, resetTranscript } = useSpeechRecognition();
  // Use OpenAI TTS (voice ID comes from server env variable)
  // Always try OpenAI TTS first, fallback to browser TTS if it fails
  const { speak, isSpeaking } = useSpeech(language, null, true);

  useEffect(() => {
    isInterviewActiveRef.current = isInterviewActive;
  }, [isInterviewActive]);

  useEffect(() => {
    if (transcript) {
      lastTranscriptRef.current = transcript;
    }
  }, [transcript]);

  const startAutoListening = useCallback(() => {
    setTimeout(() => {
      const currentlyActive = isInterviewActiveRef.current || question.trim() !== "";
      
      if (currentlyActive || question.trim() !== "") {
        try {
          if (!SpeechRecognition.browserSupportsSpeechRecognition()) {
            return;
          }

          try {
            SpeechRecognition.stopListening();
          } catch (e) {
            console.log("No existing listening to stop");
          }

          navigator.mediaDevices.getUserMedia({ audio: true })
            .then(() => {
              setTimeout(() => {
                try {
                  SpeechRecognition.startListening({ 
                    continuous: true,
                    interimResults: true,
                    language: language === "hi" ? 'hi-IN' : 'en-US'
                  });
                  setWaitingForAnswer(true);
                } catch (startError) {
                  setTimeout(() => {
                    try {
                      SpeechRecognition.startListening({ 
                        continuous: true,
                        interimResults: true,
                        language: language === "hi" ? 'hi-IN' : 'en-US'
                      });
                      setWaitingForAnswer(true);
                    } catch (retryError) {
                      console.error("Retry also failed:", retryError);
                    }
                  }, 500);
                }
              }, 200);
            })
            .catch((error) => {
              console.error("Microphone access error:", error);
            });
        } catch (error) {
          console.error("Error starting speech recognition:", error);
        }
      }
    }, 1200);
  }, [question, language]);

  // Silence detection
  useEffect(() => {
    if (listening && transcript) {
      lastTranscriptRef.current = transcript;
      
      if (silenceTimeoutRef.current) {
        clearTimeout(silenceTimeoutRef.current);
      }
      
      silenceTimeoutRef.current = setTimeout(async () => {
        const currentTranscript = lastTranscriptRef.current;
        if (currentTranscript.trim() && waitingForAnswer) {
          SpeechRecognition.stopListening();
          setWaitingForAnswer(false);
          
          setTimeout(async () => {
            if (!currentTranscript.trim()) return;
            
            if (listening) {
              SpeechRecognition.stopListening();
            }
            
            setIsLoading(true);
            setAnswer(currentTranscript);

            if (demoMode) {
              setTimeout(() => {
                const fb = getDemoFeedback(language);
                setFeedback(fb);
                speak(fb);
                setIsLoading(false);
              }, 1000);
              return;
            }

            try {
              const data = await interviewAPI.evaluateAnswer(question, currentTranscript, language);
              setFeedback(data.feedback);
              speak(data.feedback);
            } catch (error) {
              console.error("Error evaluating answer:", error);
              throw error;
            } finally {
              setIsLoading(false);
            }
          }, 500);
        }
      }, 2500);
    }

    return () => {
      if (silenceTimeoutRef.current) {
        clearTimeout(silenceTimeoutRef.current);
      }
    };
  }, [transcript, listening, waitingForAnswer, demoMode, question, language, speak]);

  // Auto-continue after feedback
  useEffect(() => {
    if (feedback && isInterviewActive) {
      const checkSpeechEnd = setInterval(() => {
        if (!isSpeaking()) {
          clearInterval(checkSpeechEnd);
          setTimeout(() => {
            if (!role.trim()) return;
            
            if (listening) {
              SpeechRecognition.stopListening();
            }
            
            setIsLoading(true);
            setWaitingForAnswer(false);
            
            if (demoMode) {
              setTimeout(() => {
                const q = getDemoQuestion(role, questionCount, language);
                setQuestion(q);
                setFeedback("");
                setQuestionCount(prev => prev + 1);
                resetTranscript();
                setIsLoading(false);
                speak(q, startAutoListening);
              }, 400);
            } else {
              interviewAPI.getNextQuestion(role, answer, language, questionCount)
                .then(data => {
                  setQuestion(data.question);
                  setFeedback("");
                  setQuestionCount(prev => prev + 1);
                  resetTranscript();
                  speak(data.question, startAutoListening);
                })
                .catch(error => {
                  console.error("Error fetching question:", error);
                  throw error;
                })
                .finally(() => {
                  setIsLoading(false);
                });
            }
          }, 800);
        }
      }, 100);
      
      return () => clearInterval(checkSpeechEnd);
    }
  }, [feedback, isInterviewActive, role, demoMode, questionCount, answer, language, listening, resetTranscript, speak, startAutoListening, isSpeaking]);

  const getNextQuestion = async () => {
    if (!role.trim()) {
      throw new Error("Please enter a job role first!");
    }
    
    if (listening) {
      SpeechRecognition.stopListening();
    }
    
    setIsLoading(true);
    setWaitingForAnswer(false);
    
    if (demoMode) {
      setTimeout(() => {
        const q = getDemoQuestion(role, questionCount, language);
        setQuestion(q);
        setFeedback("");
        setQuestionCount(prev => prev + 1);
        resetTranscript();
        setIsLoading(false);
        speak(q, startAutoListening);
      }, 400);
      return;
    }

    try {
      const data = await interviewAPI.getNextQuestion(role, answer, language, questionCount);
      setQuestion(data.question);
      setFeedback("");
      setQuestionCount(prev => prev + 1);
      resetTranscript();
      speak(data.question, startAutoListening);
    } catch (error) {
      console.error("Error fetching question:", error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const endInterview = () => {
    if (listening) {
      SpeechRecognition.stopListening();
    }
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
    setIsInterviewActive(false);
    isInterviewActiveRef.current = false;
    setQuestion("");
    setFeedback("");
    setAnswer("");
    setQuestionCount(0);
    setWaitingForAnswer(false);
    resetTranscript();
    if (silenceTimeoutRef.current) {
      clearTimeout(silenceTimeoutRef.current);
    }
  };

  return {
    question,
    feedback,
    answer,
    isLoading,
    questionCount,
    isInterviewActive,
    setIsInterviewActive,
    waitingForAnswer,
    listening,
    transcript,
    getNextQuestion,
    endInterview
  };
};

