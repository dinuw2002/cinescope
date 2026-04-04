const express = require('express');
const cors = require('cors');
const { GoogleGenerativeAI } = require("@google/generative-ai");

require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json());

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

app.post('/api/mood-search', async (req, res) => {
  const model = genAI.getGenerativeModel({ 
    model: "gemini-2.5-flash",
    generationConfig: { responseMimeType: "application/json" }
  });

  const prompt = `You are a movie expert. Based on the mood "${req.body.mood}", 
                  return a JSON object with a 'titles' key containing 5 movie names.`;

  const result = await model.generateContent(prompt);
  res.json(JSON.parse(result.response.text()));
});

app.listen(5000, () => console.log("Server running on port 5000"));