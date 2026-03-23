import express from "express";
// Load .env into process.env when present (so GEMINI_API_KEY from .env works)
import 'dotenv/config';
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import cors from "cors";
import { getChatResponse } from "./src/services/llm";
import fs from "fs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;

  app.use(cors());
  app.use(express.json());

  // Enquiries stored in a simple JSON file
  const ENQUIRIES_FILE = path.join(__dirname, "enquiries.json");

  // API Route for Enquiries
  app.post("/api/enquiry", async (req, res) => {
    try {
      const { name, email, message, type = "General" } = req.body;
      
      if (!name || !email || !message) {
        return res.status(400).json({ success: false, error: "Name, email, and message are required." });
      }

      // Save enquiry to JSON file
      try {
        let enquiries: any[] = [];
        if (fs.existsSync(ENQUIRIES_FILE)) {
          const fileContent = fs.readFileSync(ENQUIRIES_FILE, 'utf-8');
          enquiries = JSON.parse(fileContent);
        }
        
        enquiries.push({
          date: new Date().toLocaleString(),
          name,
          email,
          message,
          type
        });

        fs.writeFileSync(ENQUIRIES_FILE, JSON.stringify(enquiries, null, 2));
      } catch (fileErr) {
        console.error('Failed to save enquiry to file:', fileErr?.message || fileErr);
        return res.status(500).json({ success: false, error: "Failed to save enquiry. Please try again later." });
      }
      // Mock Email Notification
      console.log("-----------------------------------------");
      console.log("📧 NEW ENQUIRY NOTIFICATION");
      console.log(`Customer: ${name}`);
      console.log(`Email: ${email}`);
      console.log(`Service: ${type}`);
      console.log(`Message: ${message}`);
      console.log("-----------------------------------------");

      res.status(200).json({ success: true, message: "Enquiry saved and notification sent.", storage: 'online' });
    } catch (error) {
      console.error("Error saving enquiry:", error);
      res.status(500).json({ success: false, error: "Failed to save enquiry. Please try again later." });
    }
  });

  // API Route for Chat (server-side call to Gemini)
  app.post("/api/chat", async (req, res) => {
    try {
      const { message, history } = req.body;

      if (!message) return res.status(400).json({ success: false, error: "Message is required." });

      const reply = await getChatResponse(message, history || []);

      return res.status(200).json({ success: true, text: reply });
    } catch (error) {
      console.error("/api/chat error:", error);
      return res.status(500).json({ success: false, error: "Failed to generate chat response." });
    }
  });

  // API Route to get all bookings (for admin dashboard)
  app.get("/api/bookings", (req, res) => {
    try {
      if (!fs.existsSync(ENQUIRIES_FILE)) {
        return res.status(200).json([]);
      }
      const fileContent = fs.readFileSync(ENQUIRIES_FILE, 'utf-8');
      const bookings = JSON.parse(fileContent);
      return res.status(200).json(bookings);
    } catch (error) {
      console.error("Error reading bookings:", error);
      return res.status(500).json({ success: false, error: "Failed to read bookings." });
    }
  });

  // API Route to delete all bookings (for admin dashboard)
  app.delete("/api/bookings", (req, res) => {
    try {
      if (fs.existsSync(ENQUIRIES_FILE)) {
        fs.unlinkSync(ENQUIRIES_FILE);
      }
      return res.status(200).json({ success: true, message: "All bookings deleted." });
    } catch (error) {
      console.error("Error deleting bookings:", error);
      return res.status(500).json({ success: false, error: "Failed to delete bookings." });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.join(__dirname, "dist", "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
