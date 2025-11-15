import React, { useState, useEffect } from "react";
import SpeechRecognition from "react-speech-recognition";
import Header from "./components/Header";
import ErrorCard from "./components/ErrorCard";
import DemoBanner from "./components/DemoBanner";
import FormScreen from "./components/FormScreen";
import InterviewScreen from "./components/InterviewScreen";
import { useInterview } from "./hooks/useInterview";

function App() {
  // Form state
  const [showForm, setShowForm] = useState(true);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    experience: "",
    currentRole: "",
    phone: ""
  });

  // Interview state
  const [role, setRole] = useState("");
  const [error, setError] = useState(null);
  const [demoMode, setDemoMode] = useState(false);
  const [language, setLanguage] = useState("en");

  // Use interview hook
  const {
    question, // Used to conditionally render InterviewScreen
    isInterviewActive,
    setIsInterviewActive,
    waitingForAnswer,
    listening,
    transcript,
    getNextQuestion,
    endInterview
  } = useInterview(role, language, demoMode);

  // Check browser support
  useEffect(() => {
    if (!SpeechRecognition.browserSupportsSpeechRecognition()) {
      setError({
        message: language === "hi" 
          ? "आपका ब्राउज़र speech recognition का समर्थन नहीं करता। कृपया Chrome, Edge, या Safari का उपयोग करें।"
          : "Your browser doesn't support speech recognition. Please use Chrome, Edge, or Safari.",
        type: "browser_error",
        title: "Browser Not Supported"
      });
    }
  }, [language]);

  // Load voices
  useEffect(() => {
    const loadVoices = () => {
      const voices = window.speechSynthesis.getVoices();
      console.log("Available voices:", voices.length);
    };
    
    loadVoices();
    if (window.speechSynthesis.onvoiceschanged !== undefined) {
      window.speechSynthesis.onvoiceschanged = loadVoices;
    }
  }, []);

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !role.trim()) {
            setError({ 
        message: language === "hi" 
          ? "कृपया सभी आवश्यक फ़ील्ड भरें!" 
          : "Please fill all required fields!",
        type: "validation"
      });
      setTimeout(() => setError(null), 5000);
      return;
    }
    setShowForm(false);
    await startInterview();
  };

  const startInterview = async () => {
    if (!role.trim()) {
      setError({
        message: language === "hi" 
          ? "कृपया जॉब रोल दर्ज करें!" 
          : "Please enter a job role first!",
        type: "validation"
      });
      setTimeout(() => setError(null), 5000);
      return;
    }
    
    if (!window.speechSynthesis) {
      setError({ 
        message: language === "hi"
          ? "आपका ब्राउज़र text-to-speech का समर्थन नहीं करता। कृपया Chrome, Edge, या Safari का उपयोग करें।"
          : "Your browser doesn't support text-to-speech. Please use Chrome, Edge, or Safari.",
        type: "browser_error",
        title: "Browser Not Supported"
      });
      return;
    }

    if (!SpeechRecognition.browserSupportsSpeechRecognition()) {
      setError({ 
        message: language === "hi"
          ? "आपका ब्राउज़र speech recognition का समर्थन नहीं करता। कृपया Chrome, Edge, या Safari का उपयोग करें।"
          : "Your browser doesn't support speech recognition. Please use Chrome, Edge, or Safari.",
        type: "browser_error",
        title: "Browser Not Supported"
      });
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      stream.getTracks().forEach(track => track.stop());
      console.log("Microphone permission granted");
    } catch (error) {
      console.error("Microphone permission denied:", error);
      setError({ 
        message: language === "hi"
          ? "माइक्रोफोन अनुमति अस्वीकृत। कृपया माइक्रोफोन एक्सेस की अनुमति दें और पृष्ठ को रीफ़्रेश करें।"
          : "Microphone permission denied. Please allow microphone access and refresh the page.",
        type: "mic_error",
        title: "Microphone Permission Required"
      });
      return;
    }
    
    setIsInterviewActive(true);
    
    setTimeout(() => {
      getNextQuestion().catch(err => {
        const errorType = err.response?.data?.type || "error";
        const errorMessage = err.response?.data?.message || err.message || "Error fetching question.";
        
        if (errorType === 'quota_exceeded') {
          setError({
            message: errorMessage,
            type: errorType,
            title: err.response?.data?.error || "Error",
            showDemoOption: true
          });
        } else {
          setError({
            message: errorMessage,
            type: errorType,
            title: err.response?.data?.error || "Error"
          });
        }
      });
    }, 300);
  };

  const handleEndInterview = () => {
    endInterview();
    setShowForm(true);
  };

  const enableDemoMode = () => {
    setDemoMode(true);
    setError(null);
    setIsInterviewActive(true);
    if (role.trim()) {
      getNextQuestion().catch(console.error);
    }
  };

  return (
    <div className="app-container">
      <div className="w-full max-w-7xl mx-auto">
        <Header />

        <ErrorCard 
          error={error} 
          onClose={() => setError(null)} 
          onEnableDemo={enableDemoMode}
        />

        {demoMode && (
          <DemoBanner onClose={() => setDemoMode(false)} />
        )}

        <main>
          {showForm && !isInterviewActive && (
            <FormScreen
              formData={formData}
              setFormData={setFormData}
              role={role}
              setRole={setRole}
              language={language}
              setLanguage={setLanguage}
              onSubmit={handleFormSubmit}
            />
          )}

          {!showForm && question && (
            <InterviewScreen
              formData={formData}
              role={role}
              listening={listening}
              waitingForAnswer={waitingForAnswer}
              transcript={transcript}
              language={language}
              onEndInterview={isInterviewActive ? handleEndInterview : null}
            />
          )}
        </main>

        <footer className="text-center p-5 text-light/80 text-sm mt-8">
          <p>Powered by OpenAI GPT-4o-mini • Voice AI Interview Practice</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
