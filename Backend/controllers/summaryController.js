// Import the Google Generative AI SDK
import { GoogleGenerativeAI } from "@google/generative-ai";

// Initialize Gemini AI with API key from environment variables
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// Controller to generate a book summary
const generateSummary = async (req, res) => {
  const { title, author } = req.body;

  // Validate required fields
  if (!title || !author) {
    return res.status(400).json({ message: "Please provide both title and author." });
  }

  try {
    const model = genAI.getGenerativeModel({ model: "models/gemini-2.5-flash" });

    // Prompt for the AI model
    const prompt = `
      Provide a concise, engaging summary (around 150–200 words) for the book "${title}" by ${author}.
      Focus on the main plot, key themes, tone, and what makes the book compelling.
      Do not include major spoilers or reveal the ending.
    `;

    // Generate the summary
    const result = await model.generateContent(prompt);

    const summaryText = result.response.text();

    res.status(200).json({ summary: summaryText });

  } catch (error) {
    console.error("Error generating summary:", error);
    res.status(500).json({
      message: "Failed to generate summary",
      error: error.message,
    });
  }
};

export { generateSummary };
