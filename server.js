import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import Anthropic from '@anthropic-ai/sdk';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Initialize AI client
const anthropic = process.env.AI_API_KEY ? new Anthropic({
  apiKey: process.env.AI_API_KEY,
}) : null;

// Security Middleware
app.use(helmet());
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  methods: ['GET', 'POST'],
  allowedHeaders: ['Content-Type'],
}));
app.use(express.json({ limit: '10kb' }));

// Rate Limiting
const apiLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  max: 20,
  message: { error: 'Too many requests from this IP, please try again after an hour.' },
  standardHeaders: true,
  legacyHeaders: false,
});

// Input Sanitization
const sanitizeInput = (input, maxLength = 1000) => {
  if (typeof input !== 'string') return '';
  return input
    .replace(/[<>]/g, '')
    .replace(/[\r\n]{3,}/g, '\n\n')
    .substring(0, maxLength)
    .trim();
};

const sanitizeObject = (obj) => {
  if (!obj || typeof obj !== 'object') return {};
  const sanitized = {};
  for (const [key, value] of Object.entries(obj)) {
    if (typeof value === 'string') {
      sanitized[key] = sanitizeInput(value);
    } else if (typeof value === 'number' || typeof value === 'boolean') {
      sanitized[key] = value;
    }
  }
  return sanitized;
};

// Tool-Specific System Prompts (Structured JSON output)
const toolPrompts = {
  generator: ({ platform, tone, topic }) => `You are a social media content expert. Generate 3 distinct, ready-to-post social media posts for ${platform} about the topic: "${topic}".

Tone: ${tone}

Platform-specific rules:
${platform === 'instagram' ? '- Use short, punchy lines with line breaks\n- Include 3-5 relevant emojis\n- End with 5-10 relevant hashtags\n- Optimal length: 150-300 characters\n- Use 1-3 emojis per paragraph\n- Line breaks between thoughts' : ''}
${platform === 'facebook' ? '- Conversational, community-oriented tone\n- Slightly longer copy is acceptable\n- Include a question to drive engagement\n- Use 2-4 emojis throughout\n- End with 2-4 hashtags\n- Encourage comments and shares' : ''}
${platform === 'linkedin' ? '- Professional, thought-leadership tone\n- Hook in first 2 lines (before "see more" cutoff)\n- Minimal emojis (1-2 max)\n- Provide value or insight\n- 3-5 hashtags at the end\n- Longer form acceptable (up to 3000 chars)' : ''}

Return your response as a JSON object with this exact structure:
{
  "posts": [
    {"id": 1, "text": "full post text here"},
    {"id": 2, "text": "full post text here"},
    {"id": 3, "text": "full post text here"}
  ]
}

IMPORTANT: Return ONLY the JSON object, no additional text or markdown.`,

  viralHooks: ({ topic }) => `You are a viral content expert. Generate scroll-stopping opening lines for posts about: "${topic}".

Create 8-10 hooks organized into these 5 categories (2 per category):
1. Curiosity Gap - questions that spark immediate interest
2. Controversial - provocative statements that invite debate
3. Relatable - moments people instantly recognize
4. Stat-Based - data-driven hooks with immediate impact
5. Story-Based - opening scenes that demand to be finished

Return your response as a JSON object with this exact structure:
{
  "curiosity": ["hook1", "hook2"],
  "controversial": ["hook1", "hook2"],
  "relatable": ["hook1", "hook2"],
  "statBased": ["hook1", "hook2"],
  "storyBased": ["hook1", "hook2"]
}

IMPORTANT: Return ONLY the JSON object, no additional text or markdown.`,

  reelScripts: ({ topic, duration, goal }) => `You are a short-form video script expert. Create a complete ${duration}-second ${goal} video script about: "${topic}".

Structure your script with three sections:
1. HOOK (first 2-3 seconds): Stop the scroll
2. BODY (main content): Deliver value, entertainment, or pitch
3. CTA (last 3-5 seconds): Call-to-action

Return your response as a JSON object with this exact structure:
{
  "hook": "hook text with on-screen text suggestions in brackets",
  "body": "body text with scene breaks using '---' and on-screen text in brackets",
  "cta": "cta text",
  "audioStyle": "description of trending audio style/mood",
  "estimatedDuration": "${duration}"
}

IMPORTANT: Return ONLY the JSON object, no additional text or markdown.`,

  videoTitles: ({ topic, platform }) => `You are a YouTube/video content strategist. Generate 10 click-optimized video titles for ${platform} about: "${topic}".

Organize into 5 categories (2 titles each):
1. Curiosity Gap
2. How-To
3. Listicle (numbered)
4. Bold Claim
5. Stat-Based

Return your response as a JSON object with this exact structure:
{
  "curiosity": ["title1", "title2"],
  "howTo": ["title1", "title2"],
  "listicle": ["title1", "title2"],
  "bold": ["title1", "title2"],
  "statBased": ["title1", "title2"]
}

IMPORTANT: Return ONLY the JSON object, no additional text or markdown.`,

  youtubeDescription: ({ topic, keywords }) => `You are a YouTube SEO expert. Create an SEO-optimized video description for a video about: "${topic}".

Keywords to incorporate: ${keywords || topic}

Include these sections:
1. Intro hook (first 2-3 sentences with main keyword)
2. Video summary (what viewers will learn)
3. Timestamps placeholder
4. Resources/links section
5. CTA (subscribe, like, comment)
6. Hashtag block (5-8 relevant hashtags)

Return your response as a JSON object with this exact structure:
{
  "intro": "intro paragraph",
  "body": "main description body",
  "timestamps": "00:00 - Intro\n02:00 - Topic 1\n05:00 - Topic 2\n...",
  "resources": "Resources section",
  "cta": "Call to action",
  "hashtags": "#hashtag1 #hashtag2 #hashtag3 #hashtag4 #hashtag5"
}

IMPORTANT: Return ONLY the JSON object, no additional text or markdown.`,

  hashtags: ({ topic, platform }) => `You are a hashtag strategy expert. Generate optimized hashtag sets for ${platform} about: "${topic}".

Platform limits:
${platform === 'instagram' ? '- Instagram: up to 30 hashtags' : ''}
${platform === 'facebook' ? '- Facebook: 2-5 hashtags optimal' : ''}
${platform === 'linkedin' ? '- LinkedIn: 3-5 hashtags optimal' : ''}

Organize into 3 categories:
1. High-reach/Broad (general popular hashtags)
2. Medium/Niche (specific to topic)
3. Low-competition/Specific (long-tail, easier to rank)

Return your response as a JSON object with this exact structure:
{
  "highReach": ["#hashtag1", "#hashtag2", ...],
  "mediumNiche": ["#hashtag1", "#hashtag2", ...],
  "lowCompetition": ["#hashtag1", "#hashtag2", ...]
}

IMPORTANT: Return ONLY the JSON object, no additional text or markdown.`,

  emojis: ({ topic }) => `You are an emoji strategy expert. Generate relevant emoji combinations for a post about: "${topic}".

Provide 5 different emoji sets with different moods:
1. Engagement Boosters
2. Positive Vibes
3. Professional Touch
4. Fun & Casual
5. Inspirational

Also provide an "emoji-fied" version of: "${topic}"

Return your response as a JSON object with this exact structure:
{
  "sets": [
    {"name": "Engagement Boosters", "emojis": "🔥💥⚡🌟✨🎯🚀💪🎉💯"},
    {"name": "Positive Vibes", "emojis": "😊🌈💖✨🌟💫🎈🎊🥳💝"},
    {"name": "Professional Touch", "emojis": "📊💼📈🎯✅💡⚡🌟👑🤝"},
    {"name": "Fun & Casual", "emojis": "😎🎉💃🕺🎈🎊🥳🤩😜💋"},
    {"name": "Inspirational", "emojis": "🌟💫✨🌈💪🦋🌱🌺🌻💖"}
  ],
  "emojified": "${topic} 🚀💪🔥"
}

IMPORTANT: Return ONLY the JSON object, no additional text or markdown.`,

  commentReply: ({ comment, tone }) => `You are a community management expert. Generate 3 distinct reply variations to this social media comment:

Comment: "${comment}"

Desired tone: ${tone}

${tone === 'apologetic' ? 'IMPORTANT: This appears to be a complaint. Keep responses brand-safe, empathetic, and de-escalating. Offer to take the conversation offline.' : ''}

Return your response as a JSON object with this exact structure:
{
  "replies": [
    {"id": 1, "text": "reply variation 1"},
    {"id": 2, "text": "reply variation 2"},
    {"id": 3, "text": "reply variation 3"}
  ]
}

IMPORTANT: Return ONLY the JSON object, no additional text or markdown.`,

  contentPlanner: ({ niche, days }) => `You are a content strategy expert. Create a ${days}-day content calendar for the niche: "${niche}".

For each day, suggest:
- Date (use relative day numbers like Day 1, Day 2, etc.)
- Format (Reel, Carousel, Static, Story, Video)
- Theme (Behind the scenes, Tips, Q&A, Tutorial, Case study, etc.)
- Engagement goal (High/Medium/Low)
- Brief post idea

Return your response as a JSON object with this exact structure:
{
  "calendar": [
    {
      "day": 1,
      "format": "Reel",
      "theme": "Behind the scenes",
      "engagementGoal": "High",
      "postIdea": "Brief description of the post idea"
    }
  ]
}

Generate exactly ${days} entries with varied formats and themes.

IMPORTANT: Return ONLY the JSON object, no additional text or markdown.`,
};

// Generate content via AI
async function generateContent(tool, sanitizedInputs) {
  if (!anthropic) {
    throw new Error('AI client not initialized. Please set AI_API_KEY in .env');
  }

  const promptFn = toolPrompts[tool];
  if (!promptFn) {
    throw new Error(`Invalid tool: ${tool}`);
  }

  const systemPrompt = promptFn(sanitizedInputs);

  try {
    const response = await anthropic.messages.create({
      model: 'claude-3-5-sonnet-20241022',
      max_tokens: 2048,
      temperature: 0.7,
      system: systemPrompt,
      messages: [
        { role: 'user', content: 'Generate the content as specified in the system prompt.' }
      ],
    });

    let text = response.content[0].text;

    // Try to extract JSON if it's wrapped in markdown code blocks
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      text = jsonMatch[0];
    }

    let parsed;
    try {
      parsed = JSON.parse(text);
    } catch (parseError) {
      console.error('JSON parse error, retrying...', parseError);
      // Retry once with more explicit instructions
      const retryResponse = await anthropic.messages.create({
        model: 'claude-3-5-sonnet-20241022',
        max_tokens: 2048,
        temperature: 0.5,
        system: systemPrompt + '\n\nCRITICAL: Return ONLY valid JSON. No markdown. No explanations.',
        messages: [
          { role: 'user', content: 'Generate the JSON response now.' }
        ],
      });

      let retryText = retryResponse.content[0].text;
      const retryJsonMatch = retryText.match(/\{[\s\S]*\}/);
      if (retryJsonMatch) {
        retryText = retryJsonMatch[0];
      }

      parsed = JSON.parse(retryText);
    }

    return parsed;
  } catch (error) {
    console.error('AI generation error:', error);
    throw error;
  }
}

// API Endpoint
app.post('/api/generate', apiLimiter, async (req, res) => {
  try {
    const { tool, inputs } = req.body;

    // Validate request
    if (!tool || typeof tool !== 'string') {
      return res.status(400).json({ error: 'Tool is required and must be a string.' });
    }

    if (!inputs || typeof inputs !== 'object') {
      return res.status(400).json({ error: 'Inputs are required and must be an object.' });
    }

    // Sanitize all inputs
    const sanitizedInputs = sanitizeObject(inputs);

    // Generate content
    const data = await generateContent(tool, sanitizedInputs);

    res.json({ success: true, tool, data });
  } catch (error) {
    console.error('API error:', error);
    res.status(500).json({
      error: 'Failed to generate content',
      message: process.env.NODE_ENV === 'development' ? error.message : undefined,
    });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Not found' });
});

app.listen(PORT, () => {
  console.log(`PostGenius AI backend running on port ${PORT}`);
  console.log(`AI API ${anthropic ? 'configured' : 'NOT configured - set AI_API_KEY in .env'}`);
});