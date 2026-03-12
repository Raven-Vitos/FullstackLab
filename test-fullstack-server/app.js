import express, { json } from "express";
import cors from "cors";
import OpenAI from "openai";
import config from "./config.js";

const app = express();

app.use(cors());
app.use(json());

const openai = new OpenAI({
  baseURL: config.HOST,
  apiKey: config.API_KEY
});

app.post("/api/chat", async (req, res) => {
  try {
    const { message } = req.body;

    const completion = await openai.chat.completions.create({
      model: config.MODEL,
      messages: [{ role: "user", content: message }]
    });

    res.json({
      reply: completion.choices[0].message.content
    });

  } catch (error) {
    res.status(500).json({ error: "Ошибка при запросе к ИИ" });
  }
});


export default app;