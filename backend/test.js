require('dotenv').config();
const { GoogleGenAI } = require('@google/genai');
const ai = new GoogleGenAI({apiKey: process.env.GEMINI_API_KEY});
ai.models.generateContent({
  model: 'gemini-2.5-flash',
  contents: [{ role: 'user', parts: [{ text: 'System Prompt\n\nPrompt to enhance: "Hello"' }] }]
}).then(r => console.log(r.text)).catch(console.error);
