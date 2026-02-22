import axios from "axios";
import Patient from "../models/Patient.js";
import Discharge from "../models/Discharge.js";
import Medicine from "../models/Medicine.js";   // 🔥 add this

export const generateSummary = async (req, res) => {
  try {
    const patients = await Patient.find();
    const discharges = await Discharge.find();
    const medicines = await Medicine.find();  // 🔥 add this

    const prompt = `
You are a hospital nursing dashboard AI.

Generate a clean ICU shift summary.

STRICT RULES:
- Do NOT use asterisks
- Do NOT use Markdown formatting
- Do NOT use backticks
- No bold text
- Plain clean text only
- Keep structure readable
- Keep all patient details
- Professional tone

Patient Data:
${JSON.stringify(patients)}

Discharge Data:
${JSON.stringify(discharges)}

Medicine Data:
${JSON.stringify(medicines)}
`;

    const response = await axios.post(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        model: "mistralai/mistral-7b-instruct",
        messages: [
          {
            role: "user",
            content: prompt
          }
        ],
        max_tokens: 500
      },
      {
        headers: {
          "Authorization": `Bearer ${process.env.OPENROUTER_API_KEY}`,
          "HTTP-Referer": "http://localhost:5173",
          "X-Title": "NurseAI Dashboard",
          "Content-Type": "application/json"
        }
      }
    );

    const aiText = response.data.choices[0].message.content;

    res.json({ summary: aiText });

  } catch (error) {
    console.error("OpenRouter Error:", error.response?.data || error.message);
    res.status(500).json({ message: "AI summary failed" });
  }
};