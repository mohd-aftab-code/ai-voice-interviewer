// Speech utility functions

export const getBestVoice = (lang) => {
  const voices = window.speechSynthesis.getVoices();
  const targetLang = lang === "hi" ? "hi" : "en";
  
  const preferredVoices = [
    "Google US English",
    "Microsoft Zira",
    "Microsoft Mark",
    "Samantha",
    "Alex",
    "Karen",
    "Daniel",
    "Google हिन्दी",
    "Microsoft Hemant",
    "Microsoft Kalpana"
  ];
  
  // First try to find preferred voices
  for (const preferred of preferredVoices) {
    const voice = voices.find(v => 
      v.name.includes(preferred) && 
      v.lang.toLowerCase().includes(targetLang)
    );
    if (voice) return voice;
  }
  
  // Fallback: find any voice with target language and good quality
  const langVoices = voices.filter(v => 
    v.lang.toLowerCase().includes(targetLang) &&
    !v.name.toLowerCase().includes("novelty") &&
    !v.name.toLowerCase().includes("compact")
  );
  
  // Prefer voices that sound more natural
  const naturalVoices = langVoices.filter(v => 
    v.name.toLowerCase().includes("google") ||
    v.name.toLowerCase().includes("microsoft") ||
    v.name.toLowerCase().includes("samantha") ||
    v.name.toLowerCase().includes("alex")
  );
  
  return naturalVoices[0] || langVoices[0] || voices[0];
};

export const addNaturalPauses = (text) => {
  return text
    .replace(/,/g, ', ... ')
    .replace(/\. /g, '. ... ')
    .replace(/\? /g, '? ... ')
    .replace(/!/g, '! ... ')
    .replace(/:/g, ': ... ')
    .replace(/;/g, '; ... ')
    .replace(/\b(okay|ok|well|so|right|yeah|hmm|um|uh)\b/gi, '$1 ... ')
    .replace(/  +/g, ' ')
    .trim();
};

