import "dotenv/config";
import express from "express";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, ThinkingLevel } from "@google/genai";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProd = process.env.NODE_ENV === "production";

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

async function generateWithRetry(prompt: string, systemInstruction: string): Promise<string> {
  const ai = getGeminiClient();
  if (!ai) {
    throw new Error("AI_KEY_MISSING");
  }

  let lastError: unknown = null;
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const response = await ai.models.generateContent({
        model: "gemini-4-hydrogen",
        contents: prompt,
        config: {
          systemInstruction,
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        },
      });
      const text = response.text?.trim();
      if (!text) {
        throw new Error("Empty response from AI model.");
      }
      return text;
    } catch (err) {
      lastError = err;
      if (attempt === 0) {
        await new Promise((resolve) => setTimeout(resolve, 600));
      }
    }
  }
  throw lastError;
}

function handleAiError(res: express.Response, err: unknown) {
  const msg = err instanceof Error ? err.message : String(err);
  if (msg === "AI_KEY_MISSING") {
    res.status(503).json({
      error:
        "Live AI Coach is unavailable right now because no server GEMINI_API_KEY is configured. Live Wikipedia Explorer and Smart Offline Study Kits remain fully active.",
      code: "AI_UNAVAILABLE",
    });
    return;
  }
  if (msg.includes("429") || msg.includes("RESOURCE_EXHAUSTED")) {
    res.status(429).json({
      error:
        "The free AI quota is temporarily busy. Please try again in a minute, or use the Live Wikipedia Explorer and Offline Cheat-Sheets right away.",
      code: "RATE_LIMITED",
    });
    return;
  }
  if (msg.includes("403") || msg.includes("PERMISSION_DENIED") || msg.includes("API_KEY_INVALID")) {
    res.status(403).json({
      error: "AI service authentication failed on the server. Check Settings > Secrets.",
      code: "AUTH_ERROR",
    });
    return;
  }
  res.status(500).json({
    error: "AI Study Coach encountered a temporary server error. Please try again.",
    code: "SERVER_ERROR",
  });
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: "1mb" }));

  // Health endpoint for frontend capability detection
  app.get("/api/health", (_req, res) => {
    res.json({
      ok: true,
      app: "Quizora by Team PrompterX",
      aiAvailable: Boolean(process.env.GEMINI_API_KEY),
    });
  });

  // 1. AI Question & Concept Explainer
  app.post("/api/ai/explain", async (req, res) => {
    try {
      const { question, chosenOption, correctOption, concept, topicName, subjectName } =
        req.body ?? {};
      if (!question || typeof question !== "string") {
        res.status(400).json({ error: "A question or concept is required." });
        return;
      }

      const systemInstruction =
        "You are a friendly, clear B.Tech 1st-year Computer Science teaching assistant for Quizora by Team PrompterX. " +
        "Explain concepts simply for a student who knows HTML, CSS, JavaScript, Python, and basic C. " +
        "Keep responses under 220 words with crisp headings: 1) Why the Answer Works, 2) Quick Mental Model / Mini Example, 3) Common Trap to Avoid.";

      const prompt = [
        `Subject: ${subjectName || "Engineering"} | Topic: ${topicName || "Core Concept"} | Concept: ${concept || "General"}`,
        `Question: ${question}`,
        chosenOption ? `Student picked: ${chosenOption}` : "",
        correctOption ? `Correct answer: ${correctOption}` : "",
        "Explain clearly and encouragingly.",
      ]
        .filter(Boolean)
        .join("\n");

      const answer = await generateWithRetry(prompt, systemInstruction);
      res.json({ answer });
    } catch (err) {
      handleAiError(res, err);
    }
  });

  // 2. AI Study Coach & Personalized Action Plan
  app.post("/api/ai/coach", async (req, res) => {
    try {
      const { prompt: studentQuestion, weakTopics, calibrationSummary, studentName } =
        req.body ?? {};
      if (!studentQuestion || typeof studentQuestion !== "string") {
        res.status(400).json({ error: "Please enter a study question or topic." });
        return;
      }

      const systemInstruction =
        "You are Quizora's AI Study Coach built for B.Tech 1st-year CSE students by Team PrompterX. " +
        "Be encouraging, structured, and practical. Keep answers concise (150-260 words) with bullet points, concrete examples, and a quick 2-step practice task.";

      const contextLines = [
        studentName ? `Student: ${studentName}` : "",
        Array.isArray(weakTopics) && weakTopics.length
          ? `Current Weakest Topics: ${weakTopics.slice(0, 5).join(", ")}`
          : "",
        calibrationSummary ? `Confidence Calibration Pattern: ${calibrationSummary}` : "",
        `Student Request: ${studentQuestion}`,
      ]
        .filter(Boolean)
        .join("\n");

      const answer = await generateWithRetry(contextLines, systemInstruction);
      res.json({ answer });
    } catch (err) {
      handleAiError(res, err);
    }
  });

  // 3. AI Resource Recommender & Study Roadmap
  app.post("/api/ai/recommend", async (req, res) => {
    try {
      const { subjectName, topicName, missedConcepts, goal } = req.body ?? {};
      if (!topicName && !subjectName) {
        res.status(400).json({ error: "Subject or topic is required." });
        return;
      }

      const systemInstruction =
        "You are a free-resource academic recommender for first-year B.Tech CSE students. " +
        "Recommend ONLY well-known, completely free study resources (standard textbooks, NPTEL/MIT OCW/freeCodeCamp/Gate Smashers/Abdul Bari/Jenny's Lectures YouTube search terms, MDN/W3Schools/GeeksforGeeks/Wikipedia topics) and a short 3-step study order. Keep under 230 words.";

      const prompt = [
        `Subject: ${subjectName || "B.Tech 1st Year"}`,
        `Topic: ${topicName || "Overview"}`,
        Array.isArray(missedConcepts) && missedConcepts.length
          ? `Concepts Missed in Quiz: ${missedConcepts.slice(0, 6).join(", ")}`
          : "",
        `Student Goal: ${goal || "Build strong fundamentals and score above 85% in college exams"}`,
      ]
        .filter(Boolean)
        .join("\n");

      const answer = await generateWithRetry(prompt, systemInstruction);
      res.json({ answer });
    } catch (err) {
      handleAiError(res, err);
    }
  });

  // Serve downloadable offline executable directly if present in public/ or root
  app.get("/Quizora_Offline_Executable.html", (_req, res, next) => {
    const pubPath = path.resolve(__dirname, "public", "Quizora_Offline_Executable.html");
    const rootPath = path.resolve(__dirname, "Quizora_Offline_Executable.html");
    const target = fs.existsSync(pubPath) ? pubPath : fs.existsSync(rootPath) ? rootPath : null;
    if (target) {
      res.setHeader("Content-Type", "text/html; charset=utf-8");
      res.sendFile(target);
      return;
    }
    next();
  });

  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, "dist");
    app.use(express.static(distDir));
    app.get("/{*splat}", (_req, res) => {
      res.sendFile(path.join(distDir, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Quizora by Team PrompterX running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start Quizora server:", err);
  process.exit(1);
});
