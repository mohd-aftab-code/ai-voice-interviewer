// OpenAI client configuration
import OpenAI from "openai";
import dotenv from "dotenv";

dotenv.config();

if (!process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY === "your_api_key_here") {
  console.warn("⚠️  Warning: OpenAI API key not set or using placeholder value");
}

export const openaiClient = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export const OPENAI_CONFIG = {
  model: "gpt-4o-mini",
  questionConfig: {
    max_tokens: 120,
    temperature: 1.1,
    top_p: 0.9,
    frequency_penalty: 0.3,
    presence_penalty: 0.3,
  },
  feedbackConfig: {
    max_tokens: 100,
    temperature: 1.1,
    top_p: 0.9,
    frequency_penalty: 0.3,
    presence_penalty: 0.3,
  },
  // TTS Configuration
  // Default voices: alloy, echo, fable, onyx, nova, shimmer
  // For custom voice cloning, use the voice ID from OpenAI Voice Cloning API
  defaultVoice: process.env.OPENAI_VOICE_ID || "alloy",
  ttsModel: "tts-1", // or "tts-1-hd" for higher quality
  ttsSpeed: 1.0 // 0.25 to 4.0
};

