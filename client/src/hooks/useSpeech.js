// Custom hook for speech synthesis
import { useCallback, useRef } from 'react';
import { getBestVoice, addNaturalPauses } from '../utils/speechUtils';
import { interviewAPI } from '../services/api';

export const useSpeech = (language, voiceId = null, useOpenAITTS = true) => {
  const currentAudioRef = useRef(null);
  const isSpeakingRef = useRef(false);

  // Fallback to browser TTS if OpenAI TTS fails
  const speakWithBrowser = useCallback((text, onEndCallback) => {
    try {
      if (window.speechSynthesis) {
        window.speechSynthesis.cancel();
        
        setTimeout(() => {
          const textWithPauses = addNaturalPauses(text);
          const speech = new SpeechSynthesisUtterance(textWithPauses);
          speech.lang = language === "hi" ? "hi-IN" : "en-US";
          
          const voices = window.speechSynthesis.getVoices();
          if (voices.length > 0) {
            const bestVoice = getBestVoice(language);
            if (bestVoice) {
              speech.voice = bestVoice;
            }
          }
          
          speech.rate = 0.88 + Math.random() * 0.12;
          speech.pitch = 0.96 + Math.random() * 0.06;
          speech.volume = 1;
          
          speech.onerror = (event) => {
            console.error("Speech synthesis error:", event);
          };
          
          speech.onend = () => {
            isSpeakingRef.current = false;
            if (onEndCallback) {
              const pauseTime = 500 + Math.random() * 300;
              setTimeout(() => {
                onEndCallback();
              }, pauseTime);
            }
          };

          speech.onstart = () => {
            isSpeakingRef.current = true;
          };
          
          if (window.speechSynthesis.onvoiceschanged !== undefined) {
            window.speechSynthesis.onvoiceschanged = () => {
              const bestVoice = getBestVoice(language);
              if (bestVoice) {
                speech.voice = bestVoice;
              }
            };
          }
          
          window.speechSynthesis.speak(speech);
        }, 100);
      }
    } catch (error) {
      console.error("Error in browser TTS:", error);
    }
  }, [language]);

  // Main speak function - uses OpenAI TTS API with fallback to browser TTS
  const speak = useCallback(async (text, onEndCallback) => {
    // Always try OpenAI TTS first (voice ID comes from server env variable)
    // Fallback to browser TTS if OpenAI TTS is disabled or fails
    if (!useOpenAITTS) {
      speakWithBrowser(text, onEndCallback);
      return;
    }

    try {
      // Cancel any ongoing browser TTS
      if (window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }

      // Stop any currently playing audio
      if (currentAudioRef.current) {
        currentAudioRef.current.pause();
        currentAudioRef.current = null;
      }
      isSpeakingRef.current = false;

      // Call OpenAI TTS API (voice ID comes from server env variable)
      const audioBlob = await interviewAPI.textToSpeech(text, language);
      
      // Create audio element and play
      const audioUrl = URL.createObjectURL(audioBlob);
      const audio = new Audio(audioUrl);
      currentAudioRef.current = audio;
      isSpeakingRef.current = true;
      
      audio.onloadeddata = () => {
        audio.play().catch(error => {
          console.error("Error playing audio:", error);
          isSpeakingRef.current = false;
          currentAudioRef.current = null;
          // Fallback to browser TTS on play error
          speakWithBrowser(text, onEndCallback);
        });
      };

      audio.onended = () => {
        URL.revokeObjectURL(audioUrl); // Clean up
        isSpeakingRef.current = false;
        currentAudioRef.current = null;
        if (onEndCallback) {
          const pauseTime = 500 + Math.random() * 300;
          setTimeout(() => {
            onEndCallback();
          }, pauseTime);
        }
      };

      audio.onerror = (error) => {
        console.error("Audio playback error:", error);
        URL.revokeObjectURL(audioUrl);
        isSpeakingRef.current = false;
        currentAudioRef.current = null;
        // Fallback to browser TTS on error
        speakWithBrowser(text, onEndCallback);
      };

    } catch (error) {
      console.error("Error in OpenAI TTS, falling back to browser TTS:", error);
      // Fallback to browser TTS if API call fails
      speakWithBrowser(text, onEndCallback);
    }
  }, [language, useOpenAITTS, speakWithBrowser]);

  // Helper function to check if currently speaking
  const isSpeaking = useCallback(() => {
    if (useOpenAITTS) {
      return isSpeakingRef.current || (currentAudioRef.current && !currentAudioRef.current.paused && !currentAudioRef.current.ended);
    }
    return window.speechSynthesis?.speaking || false;
  }, [useOpenAITTS]);

  return { speak, isSpeaking };
};

