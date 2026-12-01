import Interview from "../models/Interview.js";
import { GoogleGenAI } from "@google/genai";

// GENERATE AI INTERVIEW FEEDBACK
export const generateInterviewFeedback = async (req, res) => {
  try {
    const { question, answer, category } = req.body;

    if (
      typeof question !== "string" ||
      typeof answer !== "string" ||
      !question.trim() ||
      !answer.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "Question and answer are required"
      });
    }

    if (!process.env.GEMINI_API_KEY) {
      return res.status(500).json({
        success: false,
        message: "AI service is not configured"
      });
    }

    const allowedCategories = [
      "Technical",
      "HR",
      "Behavioral"
    ];

    const safeCategory = allowedCategories.includes(category)
      ? category
      : "Technical";

    const ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY
    });

    const prompt = `
You are an experienced interview coach for college students.

Interview category: ${safeCategory}
Question: ${question.trim()}
Student's Answer: ${answer.trim()}

Evaluate the answer and provide:

1. What was good?
2. What needs improvement?
3. A better sample answer.
4. Final score in this exact format: Score: X/10

Use simple English. Be encouraging and constructive.
`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt
    });

    const feedback = response.text;

    if (!feedback) {
      return res.status(500).json({
        success: false,
        message: "AI could not generate feedback"
      });
    }

    const scoreMatch = feedback.match(
      /Score\s*:\s*(10|[0-9])\s*\/\s*10/i
    );

    const score = scoreMatch
      ? Number(scoreMatch[1])
      : null;

    return res.status(200).json({
      success: true,
      feedback,
      score
    });

  } catch (error) {
    console.error("Interview AI Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to generate interview feedback"
    });
  }
};

// SAVE INTERVIEW ANSWER
export const saveInterview = async (req, res) => {
  try {
    const {
      category,
      question,
      answer,
      feedback,
      score
    } = req.body;

    if (
      typeof question !== "string" ||
      typeof answer !== "string" ||
      !question.trim() ||
      !answer.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "Question and answer are required"
      });
    }

    const allowedCategories = [
      "Technical",
      "HR",
      "Behavioral"
    ];

    const safeCategory = allowedCategories.includes(category)
      ? category
      : "Technical";

    const safeScore =
      typeof score === "number" &&
      Number.isFinite(score) &&
      score >= 0 &&
      score <= 10
        ? score
        : null;

    const interview = await Interview.create({
      user: req.user._id,
      category: safeCategory,
      question: question.trim(),
      answer: answer.trim(),
      feedback:
        typeof feedback === "string" ? feedback : "",
      score: safeScore
    });

    return res.status(201).json({
      success: true,
      message: "Interview answer saved successfully",
      interview
    });

  } catch (error) {
    console.error("Save Interview Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to save interview answer"
    });
  }
};

// GET INTERVIEW HISTORY
export const getInterviewHistory = async (req, res) => {
  try {
    const interviews = await Interview.find({
      user: req.user._id
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      interviews
    });

  } catch (error) {
    console.error("Interview History Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch interview history"
    });
  }
};