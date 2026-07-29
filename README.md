# PostGenius AI - Premium Social Media Content Generation Platform

PostGenius AI is a production-grade SaaS-style web application designed to help creators, marketers, and businesses generate high-quality, platform-optimized social media content for Facebook, Instagram, and LinkedIn with a single click.

## Core Features

- **Single-Click Generation:** Paste a topic, pick a platform, and get 3-5 ready-to-post variations in under 3 seconds.
- **Platform-Optimized Content:** AI-generated content is tailored for each platform's tone, format, emojis, and hashtags.
- **9 Specialized AI Tools:** A suite of tools including:
  - Post Generator
  - Viral Hook Generator
  - Reel Script Generator
  - Video Title Generator
  - YouTube Description Generator
  - Hashtag Generator
  - Emoji Generator
  - Comment Reply AI
  - Content Planner
- **Premium UI/UX:** A modern, intuitive, and highly polished user interface with smooth animations and dark/light mode.
- **SEO & AdSense Ready:** Designed for discoverability and monetization with proper SEO meta tags, sitemap, robots.txt, and AdSense-compliant legal pages.

## Tech Stack

**Frontend:**
- **React (Vite):** Fast, modern JavaScript framework for building user interfaces.
- **HTML5, CSS3 (Custom):** Semantic markup and custom, bloat-free styling with CSS variables for theming.
- **React Router:** For seamless navigation between the various tools and pages.
- **LocalStorage:** For saving user history and favorite generated content (v1).

**Backend (Conceptual - for a live deployment):**
_Note: This build focuses on the frontend and provides mock AI generation. For a production deployment, a backend as described below would be necessary._
- **Node.js + Express.js:** Robust and scalable REST API framework.
- **LLM API Integration:** Integration with Anthropic Claude API or OpenAI API via `AI_API_KEY` environment variable.
- **Rate Limiting:** `express-rate-limit` to prevent abuse.
- **Input Sanitization & Validation:** Protection against prompt injection.
- **CORS & Security:** Properly configured CORS and `helmet.js` for security headers.
- **Structured System Prompts:** Tool-specific, backend-managed system prompts ensuring highly structured and platform-aware AI outputs.

## Project Structure

```
postgenius-ai/
├── public/
│   └── favicon.svg
├── src/
│   ├── assets/ (for future images/icons)
│   ├── components/
│   │   ├── Footer.jsx
│   │   └── Layout.jsx
│   ├── pages/
│   │   ├── Homepage.jsx
│   │   ├── Generator.jsx
│   │   ├── ViralHookGenerator.jsx
│   │   ├── ReelScriptGenerator.jsx
│   │   ├── VideoTitleGenerator.jsx
│   │   ├── YouTubeDescriptionGenerator.jsx
│   │   ├── HashtagGenerator.jsx
│   │   ├── EmojiGenerator.jsx
│   │   ├── CommentReplyAI.jsx
│   │   ├── ContentPlanner.jsx
│   │   └── legal/
│   │       ├── AboutUs.jsx
│   │       ├── ContactUs.jsx
│   │       ├── Disclaimer.jsx
│   │       ├── PrivacyPolicy.jsx
│   │       └── TermsConditions.jsx
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .env.example
├── index.html
├── package.json
├── vite.config.js
├── robots.txt
└── sitemap.xml
```

## Setup Instructions (Frontend Only)

This project is built using Vite and React. To run the frontend locally:

1.  **Clone the repository (conceptual):**
    ```bash
    # This step is illustrative. In a real scenario, you would clone a git repository.
    # For this demonstration, assume all files are already in the `postgenius-ai` directory.
    ```

2.  **Navigate to the project directory:**
    ```bash
    cd C:\Users\Dell\Downloads\PostGenius AI\postgenius-ai
    ```

3.  **Install dependencies:**
    ```bash
    npm install
    ```

4.  **Run the development server:**
    ```bash
    npm run dev
    ```
    The application will be accessible at `http://localhost:3000` (or another port if 3000 is occupied).

## Backend (Conceptual `server.js` for production deployment)

For a full production deployment with AI generation, you would set up a Node.js Express backend. Below is a conceptual `server.js` file and instructions.

1.  **Create a `backend` directory:**
    ```bash
    mkdir backend
    cd backend
    ```

2.  **Initialize Node.js project and install dependencies:**
    ```bash
    npm init -y
    npm install express dotenv cors helmet express-rate-limit @anthropic-ai/sdk # or openai
    ```

3.  **Create `.env.example` in the `backend` directory:**
    ```
    AI_API_KEY=YOUR_ANTHROPIC_OR_OPENAI_API_KEY
    ```

4.  **Create `server.js` in the `backend` directory (conceptual content below):**

```javascript
// backend/server.js
const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
// For Anthropic:
// const Anthropic = require('@anthropic-ai/sdk');
// For OpenAI:
// const OpenAI = require('openai');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Initialize AI client
// const aiClient = new Anthropic({ apiKey: process.env.AI_API_KEY }); // For Anthropic
// const openai = new OpenAI({ apiKey: process.env.AI_API_KEY }); // For OpenAI

// Security Middleware
app.use(helmet());
app.use(cors({
  origin: 'http://localhost:3000', // Allow frontend access
  methods: ['GET', 'POST'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));
app.use(express.json());

// Rate Limiting
const apiLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  max: 20, // 20 requests per hour per IP
  message: 'Too many requests from this IP, please try again after an hour',
  standardHeaders: true, // Return rate limit info in the `RateLimit-*` headers
  legacyHeaders: false, // Disable the `X-RateLimit-*` headers
});
app.use('/api/generate', apiLimiter);

// AI Prompts (Conceptual - these would be more detailed and structured)
const toolPrompts = {
  generator: (platform, tone, topic) => `Generate 3 distinct social media posts for ${platform} about "${topic}" with a ${tone} tone. Ensure each post is optimized for ${platform}'s best practices (e.g., character limits, emoji usage, hashtag strategy, 'see more' cutoffs). Return output as a JSON array of strings.`, // Example prompt
  viralHooks: (topic) => `Generate 8-10 scroll-stopping viral hooks for a post about "${topic}", categorized by style (curiosity, controversial, relatable, stat-based, story-based). Return output as a JSON object with categories as keys and arrays of strings as values.`, // Example prompt
  // ... other tool prompts
};

// /api/generate Endpoint
app.post('/api/generate', async (req, res) => {
  const { tool, platform, inputs, tone } = req.body;

  if (!tool || !inputs) {
    return res.status(400).json({ error: 'Tool and inputs are required.' });
  }

  // Input Sanitization (Conceptual - implement robust sanitization)
  const sanitizedInputs = Object.fromEntries(
    Object.entries(inputs).map(([key, value]) => [key, String(value).substring(0, 500)]) // Limit input length
  );

  // Select appropriate prompt based on tool and platform
  const promptFunction = toolPrompts[tool];
  if (!promptFunction) {
    return res.status(400).json({ error: 'Invalid tool specified.' });
  }

  const systemPrompt = promptFunction(platform, tone, sanitizedInputs.topic);

  try {
    // --- AI API Integration (Conceptual) ---
    // This section would make a real call to Anthropic or OpenAI
    // For example, with Anthropic:
    /*
    const response = await aiClient.messages.create({
      model: "claude-3-opus-20240229", // Or other suitable model
      max_tokens: 1000,
      messages: [
        { role: "user", content: systemPrompt }
      ],
      temperature: 0.7,
    });
    let generatedContent = response.content[0].text;
    */

    // Mock AI Response for Frontend Functionality
    let generatedContent;
    if (tool === 'generator') {
      generatedContent = JSON.stringify([
        `Mock Post 1 for ${platform} about ${inputs.topic} in a ${tone} tone. #mock #ai`,
        `Mock Post 2 for ${platform} about ${inputs.topic} in a ${tone} tone. #content #generation`,
        `Mock Post 3 for ${platform} about ${inputs.topic} in a ${tone} tone. #socialmedia #marketing`,
      ]);
    } else if (tool === 'viralHooks') {
      generatedContent = JSON.stringify({
        curiosity: [`Mock Hook: What if ${inputs.topic} is a lie?`, `Mock Hook: The ${inputs.topic} secret nobody tells you.`],
        controversial: [`Mock Hook: Why ${inputs.topic} is actually bad.`],
      });
    } else {
      generatedContent = JSON.stringify({ message: `Mock AI response for tool: ${tool}` });
    }

    // JSON Schema Validation (Conceptual - implement robust validation)
    let parsedContent;
    try {
      parsedContent = JSON.parse(generatedContent);
      // Implement schema validation logic here
    } catch (parseError) {
      console.error('Failed to parse AI response as JSON:', parseError);
      // Retry logic could go here, or return an error
      return res.status(500).json({ error: 'AI response not in expected format.' });
    }

    res.json({ data: parsedContent });

  } catch (error) {
    console.error('AI generation error:', error);
    res.status(500).json({ error: 'Failed to generate content.' });
  }
});

// Start the server
app.listen(PORT, () => {
  console.log(`Backend server running on port ${PORT}`);
});
```

## Running the Backend (Conceptual)

1.  **Navigate to the `backend` directory:**
    ```bash
    cd C:\Users\Dell\Downloads\PostGenius AI\postgenius-ai\backend
    ```

2.  **Create a `.env` file and add your AI API Key:**
    ```
    AI_API_KEY=YOUR_ANTHROPIC_OR_OPENAI_API_KEY
    ```

3.  **Start the backend server:**
    ```bash
    node server.js
    ```
    The backend API will be running on `http://localhost:3001`.

## Note on AI Integration

For this deliverable, the frontend includes mock AI generation logic directly in the React components. The `backend/server.js` file is provided as a conceptual outline to show how a production-grade backend would handle AI integration, prompt engineering, rate limiting, and security. You would replace the mock `generatedContent` with actual API calls to your chosen LLM (e.g., Anthropic Claude or OpenAI).
