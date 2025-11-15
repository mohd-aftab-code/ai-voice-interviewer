# 🎙️ AI Voice Interviewer

A full-stack AI-powered voice interview application that conducts interviews using voice interaction. The AI asks questions, listens to your answers, and provides real-time feedback.

## 🚀 Features

- **Voice-based Questions**: AI asks interview questions using text-to-speech
- **Speech Recognition**: Listen to user's spoken answers
- **AI Evaluation**: Uses OpenAI GPT to evaluate answers
- **Voice Feedback**: Provides spoken feedback after each answer
- **Automatic Flow**: Seamlessly moves to next question after feedback

## 📁 Project Structure

```
voice-ai-interviewer/
├── server/
│   ├── server.js          # Express backend with OpenAI integration
│   ├── package.json       # Backend dependencies
│   └── .env              # Environment variables (API keys)
└── client/
    ├── src/
    │   ├── App.js        # Main React component
    │   ├── index.js      # React entry point
    │   └── index.css     # Basic styles
    ├── public/
    │   └── index.html    # HTML template
    └── package.json      # Frontend dependencies
```

## 🛠️ Setup Instructions

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- OpenAI API Key

### Step 1: Backend Setup

1. Navigate to the server directory:
```bash
cd server
```

2. Install dependencies:
```bash
npm install
```

3. Configure your OpenAI API key:
   - Open `server/.env`
   - Replace `your_api_key_here` with your actual OpenAI API key:
   ```
   OPENAI_API_KEY=sk-your-actual-api-key-here
   ```

4. Start the backend server:
```bash
npm start
```

The server will run on `http://localhost:5000`

### Step 2: Frontend Setup

1. Open a new terminal and navigate to the client directory:
```bash
cd client
```

2. Install dependencies:
```bash
npm install
```

3. Start the React development server:
```bash
npm start
```

The frontend will open at `http://localhost:3000`

## 🎯 How to Use

1. **Start Both Servers**: Make sure both backend (port 5000) and frontend (port 3000) are running

2. **Enter Role**: In the web interface, enter the job role you want to practice for (e.g., "React Developer", "Python Developer", "Data Scientist")

3. **Start Interview**: Click "Start Interview" button

4. **Listen to Question**: The AI will ask the first question using voice

5. **Answer**: 
   - Click "🎤 Start Answer" to begin recording
   - Speak your answer
   - Click "🛑 Stop" when finished
   - Click "✅ Submit Answer" to get feedback

6. **Get Feedback**: The AI will evaluate your answer and provide spoken feedback

7. **Next Question**: Click "Next Question ➡️" to continue the interview

## 🔧 Technologies Used

### Backend
- **Express.js**: Web framework
- **OpenAI API**: GPT-4o-mini for generating questions and evaluations
- **CORS**: Cross-origin resource sharing
- **dotenv**: Environment variable management

### Frontend
- **React.js**: UI framework
- **react-speech-recognition**: Speech-to-text functionality
- **Web Speech API**: Text-to-speech (browser native)
- **Axios**: HTTP client for API calls

## 🌐 Browser Compatibility

- **Chrome/Edge**: Full support (recommended)
- **Firefox**: Full support
- **Safari**: May require additional permissions for microphone access

## 🔐 Security Notes

- Never commit your `.env` file with real API keys
- The `.env` file is already in `.gitignore` (if you set up git)
- Keep your OpenAI API key secure and don't share it

## 🎨 Customization

### Change Speech Language

To use Hindi/Indian accent, modify the `speak` function in `client/src/App.js`:

```javascript
speech.lang = "hi-IN"; // For Hindi
// or
speech.lang = "en-IN"; // For Indian English
```

### Adjust Speech Rate

Modify the `speech.rate` value in the `speak` function:
- `0.5` = Slow
- `1` = Normal
- `1.5` = Fast

## 🐛 Troubleshooting

1. **Microphone not working**: 
   - Check browser permissions for microphone access
   - Use HTTPS or localhost (required for microphone access)

2. **Server connection error**:
   - Ensure backend is running on port 5000
   - Check CORS settings if accessing from different origin

3. **OpenAI API errors**:
   - Verify your API key is correct in `.env`
   - Check your OpenAI account has sufficient credits

## 📝 License

This project is open source and available for personal and educational use.

---

**Made with ❤️ for AI-powered interview practice**

