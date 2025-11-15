# 🎤 AI Voice Interview System - Complete Functionality Guide

## 📋 System Overview (System कैसे काम करता है)

यह एक **Real-time Voice-based AI Interview System** है जो:
- **AI Interviewer** के रूप में काम करता है
- **Voice-to-Voice** conversation करता है
- **Automatic Question Generation** करता है
- **Real-time Feedback** देता है
- **Natural Conversation Flow** maintain करता है

---

## 🔄 Complete Flow (पूरा Process)

### **Step 1: User Form Fill करता है**
```
User → Form Screen
  ├─ Name, Email, Phone
  ├─ Job Role (e.g., "React Developer")
  └─ Language (English/Hindi)
```

### **Step 2: Interview Start होता है**
```
App.js → startInterview()
  ├─ Microphone Permission Check
  ├─ Browser Support Check
  └─ getNextQuestion() call करता है
```

### **Step 3: First Question Generate होता है**

**Client Side:**
```javascript
// useInterview.js - getNextQuestion()
interviewAPI.getNextQuestion(role, answer, language, questionCount)
```

**Server Side:**
```javascript
// interview.js - /api/next-question
1. generateQuestionPrompt() → AI को prompt बनाता है
2. OpenAI GPT-4o-mini → Question generate करता है
3. Response return करता है: { question: "..." }
```

**Prompt में क्या होता है:**
- AI को "Alex" या "राज" के रूप में configure किया जाता है
- Natural human conversation style में बोलने के instructions
- Job role के अनुसार relevant questions
- Previous answer का context (अगर कोई है)

### **Step 4: AI Question बोलता है (TTS - Text-to-Speech)**

**Flow:**
```
Question Text → useSpeech.speak()
  ↓
Client → /api/text-to-speech (POST request)
  ├─ text: "Hey! Great to meet you..."
  └─ language: "en" or "hi"
  ↓
Server → OpenAI TTS API
  ├─ model: "tts-1"
  ├─ voice: OPENAI_VOICE_ID (env variable से)
  ├─ input: question text
  └─ speed: 1.0
  ↓
OpenAI → MP3 Audio File return करता है
  ↓
Server → Audio MP3 send करता है (binary)
  ↓
Client → Audio Element create करता है
  ├─ URL.createObjectURL(audioBlob)
  ├─ new Audio(audioUrl)
  └─ audio.play()
  ↓
🎤 AI की आवाज़ बजती है!
```

**Key Points:**
- **OpenAI TTS API** use होता है (high quality voice)
- Voice ID server-side `.env` file से आता है
- Audio MP3 format में आता है
- Browser में automatically play होता है
- Fallback: अगर OpenAI TTS fail हो, तो browser TTS use होता है

### **Step 5: User Answer देता है (Speech Recognition)**

**Flow:**
```
AI Question खत्म होने के बाद
  ↓
startAutoListening() automatically trigger होता है
  ↓
SpeechRecognition.startListening()
  ├─ continuous: true (लगातार सुनता रहे)
  ├─ interimResults: true (real-time transcript)
  └─ language: "en-US" or "hi-IN"
  ↓
🎤 Microphone से audio capture होता है
  ↓
Browser Speech Recognition API
  ├─ Audio → Text conversion
  └─ Real-time transcript update
  ↓
transcript state में text store होता है
  ↓
UI में live transcript दिखता है
```

**Silence Detection:**
```javascript
// useInterview.js - Silence Detection Logic
1. User बोल रहा है → transcript update होता रहता है
2. 2.5 seconds silence होने पर:
   ├─ SpeechRecognition.stopListening()
   ├─ Final transcript capture करता है
   └─ evaluateAnswer() call करता है
```

### **Step 6: Answer Evaluate होता है**

**Client Side:**
```javascript
// useInterview.js
interviewAPI.evaluateAnswer(question, answer, language)
```

**Server Side:**
```javascript
// interview.js - /api/evaluate
1. generateFeedbackPrompt() → AI को feedback prompt बनाता है
2. OpenAI GPT-4o-mini → Feedback generate करता है
3. Response: { feedback: "That's good! You scored 7/10..." }
```

**Feedback Prompt में क्या होता है:**
- AI को "Alex" या "राज" के रूप में configure
- Natural human-like feedback style
- Question और Answer का context
- Score out of 10
- Improvement suggestions

### **Step 7: AI Feedback बोलता है**

```
Feedback Text → useSpeech.speak()
  ↓
Same TTS flow as Step 4
  ↓
🎤 AI feedback बोलता है
```

### **Step 8: Auto-Continue (Next Question)**

**Flow:**
```javascript
// useInterview.js - Auto-continue Logic
1. Feedback audio खत्म होने का wait करता है
2. isSpeaking() check करता है
3. जब audio खत्म हो जाए:
   ├─ getNextQuestion() automatically call करता है
   ├─ Previous answer का context pass करता है
   └─ Cycle repeat होता है (Step 3 से)
```

---

## 🎯 Key Components Detailed

### **1. Text-to-Speech (TTS) - AI कैसे बोलता है**

**File:** `client/src/hooks/useSpeech.js`

**Process:**
```javascript
speak(text, onEndCallback)
  ↓
1. OpenAI TTS API call (primary)
   ├─ POST /api/text-to-speech
   ├─ Server → OpenAI TTS API
   ├─ MP3 audio received
   └─ Audio element play
  ↓
2. Browser TTS (fallback)
   ├─ If OpenAI fails
   ├─ window.speechSynthesis
   └─ Native browser voices
```

**Features:**
- ✅ High-quality OpenAI voices
- ✅ Custom voice ID support
- ✅ Automatic fallback
- ✅ Natural pauses और variations
- ✅ Language support (English/Hindi)

### **2. Speech Recognition - User की Voice Capture**

**File:** `client/src/hooks/useInterview.js`

**Process:**
```javascript
SpeechRecognition.startListening({
  continuous: true,        // लगातार सुनता रहे
  interimResults: true,   // Real-time updates
  language: 'en-US'       // Language setting
})
  ↓
Microphone → Audio Stream
  ↓
Browser Speech API → Text
  ↓
transcript state update (real-time)
  ↓
UI में live text दिखता है
  ↓
2.5 seconds silence → Stop & Evaluate
```

**Features:**
- ✅ Real-time transcription
- ✅ Automatic silence detection
- ✅ Language-specific recognition
- ✅ Continuous listening mode

### **3. Question Generation - AI Questions कैसे बनते हैं**

**File:** `server/utils/prompts.js` → `generateQuestionPrompt()`

**Process:**
```javascript
Input:
  - role: "React Developer"
  - prevAnswer: "I have 3 years experience..."
  - language: "en"
  - questionCount: 2

  ↓
Prompt Generation:
  - AI को "Alex" character assign
  - Natural conversation style instructions
  - Context from previous answer
  - Job role specific guidance

  ↓
OpenAI GPT-4o-mini:
  - Prompt process करता है
  - Natural, conversational question generate करता है
  - Example: "Oh, that's interesting! So, can you tell me about a challenging project you worked on?"

  ↓
Response: { question: "..." }
```

**Prompt Features:**
- ✅ Human-like personality (Alex/Raj)
- ✅ Natural speech patterns ("Um...", "Well...", "So...")
- ✅ Context-aware (previous answer consider करता है)
- ✅ Role-specific questions
- ✅ No repeated greetings

### **4. Feedback Generation - AI Feedback कैसे देता है**

**File:** `server/utils/prompts.js` → `generateFeedbackPrompt()`

**Process:**
```javascript
Input:
  - question: "Tell me about yourself"
  - answer: "I'm a React developer with 3 years..."
  - language: "en"

  ↓
Prompt Generation:
  - AI को "Alex" character assign
  - Natural feedback style
  - Answer analysis instructions
  - Scoring guidelines

  ↓
OpenAI GPT-4o-mini:
  - Answer evaluate करता है
  - Natural feedback generate करता है
  - Score out of 10 देता है
  - Example: "That's good! I liked how you explained that. You scored 7 out of 10."

  ↓
Response: { feedback: "..." }
```

**Feedback Features:**
- ✅ Natural, encouraging tone
- ✅ Specific feedback points
- ✅ Score out of 10
- ✅ Improvement suggestions
- ✅ Human-like reactions

---

## 🔄 Complete Conversation Cycle

```
┌─────────────────────────────────────────────────┐
│ 1. User Form Submit                              │
│    → Role, Language, Details                     │
└─────────────────┬───────────────────────────────┘
                  ↓
┌─────────────────────────────────────────────────┐
│ 2. Interview Start                               │
│    → Microphone Permission                       │
│    → Browser Support Check                       │
└─────────────────┬───────────────────────────────┘
                  ↓
┌─────────────────────────────────────────────────┐
│ 3. First Question Generate                       │
│    → Server: generateQuestionPrompt()           │
│    → OpenAI: Question Text                       │
│    → Client: Question State Update                │
└─────────────────┬───────────────────────────────┘
                  ↓
┌─────────────────────────────────────────────────┐
│ 4. AI Question बोलता है (TTS)                    │
│    → Client: speak(question)                     │
│    → Server: /api/text-to-speech                 │
│    → OpenAI TTS: MP3 Audio                       │
│    → Browser: Audio Play                         │
└─────────────────┬───────────────────────────────┘
                  ↓
┌─────────────────────────────────────────────────┐
│ 5. Auto-Listen Start                             │
│    → SpeechRecognition.startListening()          │
│    → Microphone Active                           │
│    → Real-time Transcript                        │
└─────────────────┬───────────────────────────────┘
                  ↓
┌─────────────────────────────────────────────────┐
│ 6. User बोलता है                                 │
│    → Speech → Text (Real-time)                   │
│    → Transcript Update                           │
│    → UI में Live Text दिखता है                   │
└─────────────────┬───────────────────────────────┘
                  ↓
┌─────────────────────────────────────────────────┐
│ 7. Silence Detection (2.5 seconds)              │
│    → Stop Listening                              │
│    → Final Transcript Capture                    │
└─────────────────┬───────────────────────────────┘
                  ↓
┌─────────────────────────────────────────────────┐
│ 8. Answer Evaluate                               │
│    → Server: generateFeedbackPrompt()            │
│    → OpenAI: Feedback Text                       │
│    → Client: Feedback State Update                │
└─────────────────┬───────────────────────────────┘
                  ↓
┌─────────────────────────────────────────────────┐
│ 9. AI Feedback बोलता है (TTS)                    │
│    → Client: speak(feedback)                     │
│    → Server: /api/text-to-speech                 │
│    → OpenAI TTS: MP3 Audio                       │
│    → Browser: Audio Play                         │
└─────────────────┬───────────────────────────────┘
                  ↓
┌─────────────────────────────────────────────────┐
│ 10. Auto-Continue (Feedback खत्म होने पर)        │
│     → isSpeaking() check                         │
│     → getNextQuestion() (with previous answer)  │
│     → Cycle Repeat (Step 3 से)                   │
└─────────────────────────────────────────────────┘
```

---

## 🎨 UI Components Flow

### **InterviewScreen.jsx**
```
┌──────────────────┐    ┌──────────────────┐
│  AI Interviewer  │    │      You         │
│                  │    │                  │
│  🤖 Avatar       │    │  👤 Avatar       │
│  Status Badge    │    │  Status Badge    │
│  Role Badge      │    │  Role Badge      │
│                  │    │  Live Transcript │
└──────────────────┘    └──────────────────┘
```

**States:**
- **AI Panel:**
  - `listening`: AI user को सुन रहा है
  - `waitingForAnswer`: User के जवाब का wait कर रहा है
  - `speaking`: AI बोल रहा है

- **User Panel:**
  - `listening`: User बोल रहा है
  - `ready`: जवाब देने के लिए ready
  - `idle`: AI सुन रहा है

---

## 🔧 Technical Details

### **API Endpoints**

1. **POST `/api/next-question`**
   - Input: `{ role, prevAnswer, language, questionCount }`
   - Output: `{ question: "..." }`
   - Process: OpenAI GPT-4o-mini → Question generation

2. **POST `/api/evaluate`**
   - Input: `{ question, answer, language }`
   - Output: `{ feedback: "..." }`
   - Process: OpenAI GPT-4o-mini → Feedback generation

3. **POST `/api/text-to-speech`**
   - Input: `{ text, language }`
   - Output: MP3 Audio (binary)
   - Process: OpenAI TTS API → Audio generation

### **State Management**

**useInterview Hook:**
```javascript
- question: Current question text
- feedback: Current feedback text
- answer: User's answer
- isLoading: Loading state
- questionCount: Question number
- isInterviewActive: Interview status
- waitingForAnswer: Waiting for user
- listening: Speech recognition active
- transcript: Live transcript text
```

### **Error Handling**

- **API Errors:** Graceful fallback to demo mode
- **TTS Errors:** Fallback to browser TTS
- **Speech Recognition Errors:** Error messages display
- **Network Errors:** Retry mechanisms

---

## 🌟 Key Features

✅ **Real-time Voice Conversation**
✅ **Natural AI Personality** (Alex/Raj character)
✅ **Context-aware Questions** (previous answers consider करता है)
✅ **Automatic Silence Detection**
✅ **Real-time Transcript Display**
✅ **High-quality TTS** (OpenAI voices)
✅ **Custom Voice Support** (Voice ID)
✅ **Multi-language** (English/Hindi)
✅ **Auto-continue Flow** (seamless conversation)
✅ **Natural Feedback** (human-like responses)

---

## 📝 Summary

यह system एक **complete voice-based AI interview platform** है जो:

1. **AI Questions Generate** करता है (OpenAI GPT-4o-mini)
2. **AI Voice में बोलता है** (OpenAI TTS API)
3. **User की Voice Capture** करता है (Browser Speech Recognition)
4. **Answer Evaluate** करता है (OpenAI GPT-4o-mini)
5. **Natural Feedback देता है** (Human-like responses)
6. **Automatic Conversation Flow** maintain करता है

सब कुछ **real-time**, **natural**, और **seamless** है - जैसे एक real human interviewer के साथ बात कर रहे हों! 🎤✨

