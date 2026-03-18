import { GoogleGenAI } from "@google/genai";

const HF_API_KEY = process.env.HUGGINGFACE_API_KEY;
const HF_MODEL = process.env.HF_MODEL || "google/flan-t5-small";
const GEMINI_KEY = process.env.GEMINI_API_KEY;

let googleAi: any = null;
if (GEMINI_KEY && GEMINI_KEY !== "") {
  try {
    googleAi = new GoogleGenAI({ apiKey: GEMINI_KEY });
  } catch (e) {
    console.warn('Failed to init GoogleGenAI:', e?.message || e);
    googleAi = null;
  }
}

async function callHuggingFace(prompt: string) {
  const url = `https://api-inference.huggingface.co/models/${HF_MODEL}`;
  const body = { inputs: prompt, options: { wait_for_model: true } };
  const resp = await fetch(url, {
    method: "POST",
    headers: { Authorization: `Bearer ${HF_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  if (!resp.ok) {
    const txt = await resp.text();
    throw new Error(`HF inference error: ${resp.status} ${txt}`);
  }

  const data = await resp.json();
  // Data shape varies by model/provider
  if (Array.isArray(data) && data[0]?.generated_text) return data[0].generated_text;
  if (data.generated_text) return data.generated_text;
  if (Array.isArray(data) && typeof data[0] === 'string') return data[0];
  if (typeof data === 'string') return data;
  // Fallback: try to extract the first text-like field
  return JSON.stringify(data);
}

export const getChatResponse = async (message: string, history: { role: string, parts: { text: string }[] }[]) => {
  const prompt = `${history.map(h => `${h.role}: ${h.parts.map(p => p.text).join('\n')}`).join('\n')}\nuser: ${message}`;

  // Prefer Hugging Face (free/freemium)
  if (HF_API_KEY) {
    try {
      const out = await callHuggingFace(prompt);
      return out;
    } catch (err) {
      console.error('HuggingFace error:', err);
      // fallthrough to next option
    }
  }

  // If HF not available, try Gemini if configured
  if (googleAi) {
    try {
      const response = await googleAi.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: [
          ...history,
          { role: "user", parts: [{ text: message }] }
        ],
        config: { systemInstruction: `You are the AI Assistant for "Trioxa Hub Media".` }
      });
      return response.text;
    } catch (err) {
      console.error('Gemini error in LLM adapter:', err);
    }
  }

  // Final fallback: canned helpful response
  const lower = message.toLowerCase();
  if (/(price|pricing|plan|cost)/.test(lower)) {
    return `**Pricing Plans**\n- **Starter ($499/mo):** 12 posts, basic growth.\n- **Growth ($999/mo):** 20 posts + 4 Reels, advanced scaling.\n- **Premium ($1,999/mo):** Daily posts, 8 Reels, Full Web management.\n\nBook a free consultation to get a tailored recommendation.`;
  }
  if (/(book|appointment|consultation|schedule|meeting)/.test(lower)) {
    return `**Book a Free Consultation**\n- Click the booking link on our site to choose a time for a free strategy session.`;
  }

  return `**Quick Answer**\n- Thanks for your question. We can help with growth strategies, content creation, and web management.\n- Book a free consultation for personalised advice.`;
};

export default getChatResponse;
