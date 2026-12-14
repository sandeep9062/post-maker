import { GoogleGenerativeAI } from "@google/generative-ai";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export interface CaptionInput {
  businessName: string;
  industry: string;
  eventName: string;
  /** Optional tone override (default: "warm and professional") */
  tone?: string;
}

// ---------------------------------------------------------------------------
// Client (lazy-init)
// ---------------------------------------------------------------------------

let _genAI: GoogleGenerativeAI | null = null;

function getGenAI(): GoogleGenerativeAI {
  if (!_genAI) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY is not set. Please add it to your .env file.");
    }
    _genAI = new GoogleGenerativeAI(apiKey);
  }
  return _genAI;
}

// ---------------------------------------------------------------------------
// Caption generation
// ---------------------------------------------------------------------------

/**
 * Generate a short, high-converting social media caption for a given event,
 * tailored to a specific business and industry.
 *
 * Uses Google Gemini 1.5 Flash for fast, cost-effective generation.
 */
export async function generateFestiveCaption(input: CaptionInput): Promise<string> {
  const { businessName, industry, eventName, tone } = input;

  const systemPrompt = `You are a social media copywriter for local businesses. 
You write short, high-converting captions that feel human, not robotic.
Each caption must be 1-2 sentences followed by exactly 3 relevant hashtags.
Never use generic hashtags like #love or #instagood — they must be specific to the event and industry.`;

  const userPrompt = `Write a short, high-converting social media caption celebrating ${eventName} tailored specifically for a ${industry} business named ${businessName}. 
The tone should be ${tone ?? "warm and professional"}.
Include 3 relevant hashtags at the end.`;

  const model = getGenAI().getGenerativeModel({ model: "gemini-1.5-flash" });

  const result = await model.generateContent(`${systemPrompt}\n\n${userPrompt}`);
  const caption = result.response.text().trim();

  if (!caption) {
    throw new Error("Gemini returned an empty response.");
  }

  return caption;
}
