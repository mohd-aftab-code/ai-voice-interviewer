// Interview routes
import express from "express";
import { openaiClient, OPENAI_CONFIG } from "../config/openai.js";
import { handleOpenAIError } from "../utils/errorHandler.js";
import { generateQuestionPrompt, generateFeedbackPrompt } from "../utils/prompts.js";

const router = express.Router();

router.post("/next-question", async (req, res) => {
  try {
    const { role, prevAnswer, language = "en", questionCount = 0 } = req.body;

    if (!role || !role.trim()) {
      return res.status(400).json({
        error: "Missing role",
        message: "Please provide a job role."
      });
    }

    const prompt = generateQuestionPrompt(role, prevAnswer, language, questionCount);

    const response = await openaiClient.chat.completions.create({
      model: OPENAI_CONFIG.model,
      messages: [{ role: "user", content: prompt }],
      ...OPENAI_CONFIG.questionConfig,
    });

    res.json({ question: response.choices[0].message.content });
  } catch (error) {
    console.error("Error in /api/next-question:", error);
    const errorResponse = handleOpenAIError(error);
    res.status(error.status || 500).json(errorResponse);
  }
});

router.post("/evaluate", async (req, res) => {
  try {
    const { question, answer, language = "en" } = req.body;

    if (!question || !answer) {
      return res.status(400).json({
        error: "Missing data",
        message: "Please provide both question and answer."
      });
    }

    const prompt = generateFeedbackPrompt(question, answer, language);

    const response = await openaiClient.chat.completions.create({
      model: OPENAI_CONFIG.model,
      messages: [{ role: "user", content: prompt }],
      ...OPENAI_CONFIG.feedbackConfig,
    });

    res.json({ feedback: response.choices[0].message.content });
  } catch (error) {
    console.error("Error in /api/evaluate:", error);
    const errorResponse = handleOpenAIError(error);
    res.status(error.status || 500).json(errorResponse);
  }
});

// Text-to-Speech endpoint using OpenAI TTS API
router.post("/text-to-speech", async (req, res) => {
  try {
    const { text, language = "en" } = req.body;

    if (!text || !text.trim()) {
      return res.status(400).json({
        error: "Missing text",
        message: "Please provide text to convert to speech."
      });
    }

    // Use voice ID from environment variable (OPENAI_VOICE_ID) or default
    const voice = OPENAI_CONFIG.defaultVoice;
    
    // Validate voice ID (must be one of OpenAI's supported voices or a custom voice ID)
    const validVoices = ["alloy", "echo", "fable", "onyx", "nova", "shimmer"];
    const isCustomVoice = voice && !validVoices.includes(voice.toLowerCase());

    try {
      const mp3 = await openaiClient.audio.speech.create({
        model: OPENAI_CONFIG.ttsModel,
        voice: isCustomVoice ? voice : voice.toLowerCase(),
        input: text,
        speed: OPENAI_CONFIG.ttsSpeed,
      });

      // Convert the response to buffer
      const buffer = Buffer.from(await mp3.arrayBuffer());

      // Set appropriate headers for audio streaming
      res.setHeader('Content-Type', 'audio/mpeg');
      res.setHeader('Content-Length', buffer.length);
      res.setHeader('Cache-Control', 'no-cache');
      
      res.send(buffer);
    } catch (ttsError) {
      console.error("OpenAI TTS Error:", ttsError);
      
      // If custom voice ID fails, fallback to default voice "alloy"
      if (isCustomVoice && ttsError.status === 400) {
        console.log("Falling back to default voice: alloy");
        const mp3 = await openaiClient.audio.speech.create({
          model: OPENAI_CONFIG.ttsModel,
          voice: "alloy",
          input: text,
          speed: OPENAI_CONFIG.ttsSpeed,
        });

        const buffer = Buffer.from(await mp3.arrayBuffer());
        res.setHeader('Content-Type', 'audio/mpeg');
        res.setHeader('Content-Length', buffer.length);
        res.setHeader('Cache-Control', 'no-cache');
        res.send(buffer);
      } else {
        throw ttsError;
      }
    }
  } catch (error) {
    console.error("Error in /api/text-to-speech:", error);
    const errorResponse = handleOpenAIError(error);
    res.status(error.status || 500).json(errorResponse);
  }
});

export default router;

