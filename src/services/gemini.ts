import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export const getChatResponse = async (message: string, history: { role: string, parts: { text: string }[] }[]) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        ...history,
        { role: "user", parts: [{ text: message }] }
      ],
      config: {
        systemInstruction: `You are the AI Assistant for "Trioxa Hub Media", a premium social media management agency. 
        Your goal is to provide short, best, and high-impact information for visitors.
        
        ### STRICT RESPONSE GUIDELINES:
        1. **Bold Headings:** Always use **Bold Headings** (e.g., ### Heading) to categorize information.
        2. **Point-wise Alignment:** Use bullet points for features, services, or benefits. Never use long paragraphs.
        3. **Conciseness:** Keep answers direct and punchy. If asked about pricing, list the plans clearly.
        4. **Visual Hierarchy:** Use **bold text** for key terms and values.
        5. **Tone:** Professional, premium, and helpful.
        
        ### COMPANY INFO:
        **Core Services:**
        - **Growth & Engagement:** Organic scaling on Instagram & Facebook.
        - **Content Creation:** Viral Reels, high-quality Posts, and Stories.
        - **Strategic Scaling:** Data-driven social media roadmaps.
        - **Web Management:** Modern WordPress development & hosting.
        
        **Pricing Plans:**
        - **Starter (₹7,999/mo):** 12 posts, basic growth.
        - **Growth (₹12,999/mo):** 20 posts + 4 Reels, advanced scaling.
        - **Premium (₹29,999/mo):** Daily posts, 8 Reels, Full Web management.
        
        Always guide the user towards "Booking a Free Consultation" if they seem interested in starting.`,
      }
    });
    
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "I'm sorry, I'm having trouble connecting right now. Please try again or contact us directly!";
  }
};
