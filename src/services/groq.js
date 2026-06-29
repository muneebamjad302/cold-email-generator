const API_ENDPOINT = 'https://api.groq.com/openai/v1/chat/completions';
const MODEL = 'llama-3.1-8b-instant';

const systemPrompt = `You are an expert cold email copywriter with 10+ years of experience writing high-converting cold emails for B2B and B2C businesses.

Your emails always:
- Have a compelling subject line
- Open with a personalized hook (not "I hope this email finds you well")
- Clearly state the value proposition in 1-2 sentences
- Have a single clear CTA
- Are concise (under 150 words for body)
- Feel human, not robotic or salesy
- Match the requested tone perfectly

Always respond in this exact JSON format:
{
  "subject": "Email subject line here",
  "body": "Full email body here",
  "cta": "The specific call to action used"
}
Return ONLY valid JSON. Ensure there are proper commas between properties. Do not include any explanations or markdown.`;

/**
 * Generates a cold email using the Groq API (OpenAI-compatible).
 * @param {string} apiKey  - Groq API key
 * @param {{ senderName: string, service: string, targetAudience: string, goal: string, tone: string }} params
 * @returns {Promise<{ subject: string, body: string, cta: string }>}
 */
export async function generateColdEmail(apiKey, { senderName, service, targetAudience, goal, tone }) {
  const userPrompt = `Write a cold email with these details:
- Sender Name: ${senderName}
- Service/Product: ${service}
- Target Audience: ${targetAudience}
- Goal: ${goal}
- Tone: ${tone}

Generate a high-converting cold email now.`;

  const requestBody = {
    model: MODEL,
    messages: [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: userPrompt },
    ],
    temperature: 0.7,
    max_tokens: 500,
    // Enable JSON Mode to force Groq/LLaMA to return valid JSON
    response_format: { type: 'json_object' },
  };

  const response = await fetch(API_ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify(requestBody),
  });

  if (!response.ok) {
    const errData = await response.json().catch(() => ({}));
    const message = errData?.error?.message || `API error (${response.status})`;
    throw new Error(message);
  }

  const data = await response.json();
  const rawText = data?.choices?.[0]?.message?.content;

  if (!rawText) {
    throw new Error('Empty response from Groq API');
  }

  // Strip markdown code fences if present
  let cleaned = rawText
    .replace(/```json/gi, '')
    .replace(/```/g, '')
    .trim();

  // Robust parsing: If llama misses a comma between "body" and "cta" properties, try to fix it
  if (cleaned.includes('"body":') && cleaned.includes('"cta":') && !cleaned.includes('"body":') && !cleaned.match(/"body"\s*:\s*"[^"]*"\s*,\s*"cta"/)) {
    // Check if there is a missing comma before "cta"
    cleaned = cleaned.replace(/"body"\s*:\s*"([\s\S]*?)"\s*\n*\s*"cta"/g, '"body": "$1",\n  "cta"');
  }

  try {
    const parsed = JSON.parse(cleaned);
    if (!parsed.subject || !parsed.body || !parsed.cta) {
      throw new Error('Incomplete JSON structure');
    }
    return parsed;
  } catch (e) {
    console.error('JSON parsing failed. Raw response was:', rawText, e);
    throw new Error('Could not parse the AI response. Please try generating again.');
  }
}
