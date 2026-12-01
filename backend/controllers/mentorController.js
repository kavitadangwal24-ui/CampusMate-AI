
import { GoogleGenAI } from "@google/genai";

export const askMentor = async (req, res) => {
  try {
    const { question } = req.body;

    if (typeof question !== "string" || !question.trim()) {
      return res.status(400).json({
        success: false,
        message: "Please enter your question."
      });
    }

    if (!process.env.GEMINI_API_KEY) {
      return res.status(500).json({
        success: false,
        message: "Gemini API key is missing."
      });
    }

    const ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY
    });

    res.setHeader("Content-Type", "text/event-stream");
    res.setHeader("Cache-Control", "no-cache");
    res.setHeader("Connection", "keep-alive");
    res.flushHeaders();

    const stream = await ai.interactions.create({
      model: "gemini-3.8-flash",
      input: `Answer this student question directly in simple language.
Use a short explanation and one simple example if useful.
Question: ${question.trim()}`,
      stream: true
    });

    for await (const event of stream) {
      if (
        event.event_type === "step.delta" &&
        event.delta?.type === "text"
      ) {
        res.write(
          `data: ${JSON.stringify({
            text: event.delta.text
          })}\n\n`
        );
      }
    }

    res.write("data: [DONE]\n\n");
    res.end();

  } catch (error) {
    console.error("AI Mentor Streaming Error:", error);

    if (res.headersSent) {
      res.write(
        `data: ${JSON.stringify({
          error: "Unable to generate an answer."
        })}\n\n`
      );
      return res.end();
    }

    return res.status(500).json({
      success: false,
      message: error.message || "Gemini request failed."
    });
  }
};
