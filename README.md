# ColdCraft AI

ColdCraft AI is a React + Vite web app that generates cold emails using the Groq API and the `llama-3.1-8b-instant` model. The app helps a user turn a few business inputs into a ready-to-send outreach email with a subject line, body, and CTA.

## What This Project Does

The app lets a user:

- Save a Groq API key from the browser UI
- Enter cold email details such as sender name, service/product, target audience, goal, and tone
- Generate a structured cold email with AI
- View the response as separate sections for subject, body, and call to action
- Copy each section individually or copy the full email at once
- Regenerate a new version using the last submitted inputs
- Toggle between dark and light mode

## How It Works

1. The user enters a Groq API key in the API key section and saves it.
2. The key is stored in `localStorage` under `coldcraft_groq_key`.
3. The user fills out the email form:
   - Sender name
   - Service or product
   - Target audience
   - Goal
   - Tone
4. On submit, the app validates that all required fields are filled.
5. The frontend sends a request to Groq's OpenAI-compatible chat completions endpoint:
   - Endpoint: `https://api.groq.com/openai/v1/chat/completions`
   - Model: `llama-3.1-8b-instant`
6. The request includes:
   - A system prompt that enforces cold email writing rules
   - A user prompt built from the form inputs
   - JSON response mode so the model returns structured output
7. The app parses the model response and expects this shape:

```json
{
  "subject": "Email subject line here",
  "body": "Full email body here",
  "cta": "The specific call to action used"
}
```

8. The generated result is shown in the UI with copy and regenerate actions.
9. Success and error states are communicated through toast notifications.

## Main Functionality

### 1. API Key Handling

- The API key is entered directly in the UI
- The key can be shown or hidden
- Once saved, it persists in browser storage
- No `.env` setup is required for normal usage because the key is provided by the user at runtime

### 2. Cold Email Generation

- Uses a fixed prompt strategy focused on concise, high-converting cold emails
- Enforces:
  - subject line generation
  - personalized opening
  - clear value proposition
  - single CTA
  - concise body length
  - tone matching
- Uses Groq JSON mode to reduce malformed responses

### 3. Response Parsing and Error Handling

- Handles API errors such as invalid or missing API keys
- Handles malformed JSON responses from the model
- Clears old output before generating a new result
- Shows a loading skeleton while waiting for the AI response

### 4. Result Actions

- Copy subject line
- Copy email body
- Copy CTA
- Copy the full formatted email
- Regenerate using the previous form submission

### 5. UI and UX

- Animated interface built with Framer Motion
- Glassmorphism card styling and gradient accents
- Dark/light theme toggle stored in `localStorage` under `coldcraft_theme`
- Toast notifications for success and failure feedback

## Tech Stack

- React 19
- Vite
- Framer Motion
- Lucide React
- Tailwind CSS v4
- Groq API

## Project Structure

```text
src/
  components/
    ApiKeySection.jsx   # Groq key input and save UI
    Footer.jsx          # Footer and Groq link
    Header.jsx          # Branding and theme toggle
    InputForm.jsx       # User form for email inputs
    OutputCard.jsx      # Generated email display and copy actions
    SkeletonLoader.jsx  # Loading state UI
    Toast.jsx           # Toast notifications
  hooks/
    useToast.js         # Toast state management
  services/
    groq.js             # Groq API request and JSON parsing logic
  App.jsx               # Main app flow and state management
  main.jsx              # React entry point
```

## Running The Project

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Create a production build:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Notes

- This is a frontend-only project.
- The Groq API key is stored in the browser, not on a backend server.
- The email generation quality depends on the prompt inputs provided by the user.
- The current implementation is designed for single-email generation, not bulk outreach workflows.
