import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Copy, Save, RotateCcw, Check, Plus, X } from 'lucide-react';

function Generator() {
  const navigate = useNavigate();
  const [darkMode] = useState(false);

  // Form state
  const [topic, setTopic] = useState('');
  const [platforms, setPlatforms] = useState(['facebook', 'instagram', 'linkedin']);
  const [tone, setTone] = useState('professional');
  const [generatedContent, setGeneratedContent] = useState(null);
  const [loading, setLoading] = useState(false);
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem('postgenius-favorites');
    return saved ? JSON.parse(saved) : [];
  });

  // Platform icons and colors
  const platformConfig = {
    facebook: { icon: '📘', name: 'Facebook', color: '#1877F2', charLimit: 63206 },
    instagram: { icon: '📸', name: 'Instagram', color: '#E1306C', charLimit: 2200 },
    linkedin: { icon: '💼', name: 'LinkedIn', color: '#0A66C2', charLimit: 3000 },
  };

  const tones = [
    { value: 'professional', label: 'Professional', description: 'Formal and business-appropriate' },
    { value: 'casual', label: 'Casual', description: 'Friendly and conversational' },
    { value: 'funny', label: 'Funny', description: 'Humorous and lighthearted' },
    { value: 'inspirational', label: 'Inspirational', description: 'Motivating and uplifting' },
    { value: 'promotional', label: 'Promotional', description: 'Sales-focused and persuasive' },
    { value: 'storytelling', label: 'Storytelling', description: 'Narrative-driven approach' },
  ];

  const handleTogglePlatform = (platform) => {
    setPlatforms(prev =>
      prev.includes(platform)
        ? prev.filter(p => p !== platform)
        : [...prev, platform]
    );
  };

  const handleGenerate = async () => {
    if (!topic.trim()) return;

    setLoading(true);
    setGeneratedContent(null);

    // Simulate AI generation (replace with real API call)
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Generate mock content
    const content = {};
    const toneLower = tone.toLowerCase();

    platforms.forEach(platform => {
      const posts = [];
      for (let i = 1; i <= 3; i++) {
        posts.push(generateMockPost(platform, toneLower, topic, i));
      }
      content[platform] = posts;
    });

    setGeneratedContent(content);
    setLoading(false);
  };

  function generateMockPost(platform, tone, topic, index) {
    const templates = {
      facebook: [
        `Check out this amazing ${topic}! 🎉\n\nIt's been incredible seeing so many people engage with this topic lately. Whether you're just getting started or you're a seasoned pro, there's something here for everyone.\n\nWhat's your experience with ${topic}? Let me know in the comments below! 👇\n\n#${topic.replace(/\s+/g, '')} #viral #trending #fyp #foryou #reels #share\n\nLike and share this post to spread the word! 📲`,
        `🚀 ${topic} is taking over right now!\n\nI've been tracking this trend for a while, and honestly? The numbers don't lie.\n\n5 reasons why this ${topic} trend is worth your attention:\n1. Massive engagement across the board\n2. Content that actually converts\n3. Built-in shareability factor\n4. Industry experts are taking notice\n5. It's just getting started\n\nDrop a 🔥 if you're excited about this trend!\n\n#${topic.replace(/\s+/g, '')} #trends #viral #trending #now #fyp`,
        `Proud moment: I finally figured out ${topic}! 🎯\n\nAfter months of trial and error, I finally cracked the code on ${topic}. And here's the thing - it's simpler than you think.\n\nThe secret? Consistency + strategic posting.\n\nYour turn: Have you tried ${topic} yet? Let me know how it's going! 👇\n\n#${topic.replace(/\s+/g, '')} #success #growth #motivation #daily #inspiration`,
      ],
      instagram: [
        `${topic} is absolutely taking off right now! 📈✨\n\nThe engagement on this has been insane - we're talking thousands of likes and comments in just hours. People are sharing, saving, and tagging their friends like crazy.\n\nWhy ${topic} is trending right now:\n• Real value for your audience\n• Perfect for engagement loops\n• Naturally shareable\n• Loads of room for creativity\n\nTap for more! 👇\n\n#${topic.replace(/\s+/g, '')} #trending #viral #instagood #reels #explore #fyp`,
        `POV: You just discovered ${topic} 😮\n\nAnd wow - the potential here is insane.\n\nHere's what I learned:\n✅ Content performs incredibly well\n✅ Easy to create engaging reels\n✅ Great for community building\n✅ Absolutely killer for engagement\n\nNext steps:\n1. Start testing content\n2. Track your metrics\n3. Double down on what works\n\nFollow for more ${topic} insights! 🚀\n\n#${topic.replace(/\s+/g, '')} #pov #viral #reels #explore #foryou #reelsvideo`,
        `Let's talk ${topic}! 💬\n\nAfter testing this for the past week, here's what's working:\n\n🔥 High engagement rate\n🔥 Easy to create content\n🔥 Great for stories\n🔥 Performs well on explore\n\nThe key? Keep it authentic and focus on value.\n\nWant me to break down my exact process? Comment below! 👇\n\n#${topic.replace(/\s+/g, '')} #strategy #growth #tips #explore #reels #fyp`,
      ],
      linkedin: [
        `How ${topic} is transforming the industry 📊\n\nThe landscape of ${topic} has changed dramatically over the past year. Here's what's driving this transformation:\n\n1️⃣ Technology has matured significantly\n2️⃣ Industry adoption is accelerating\n3️⃣ ROI expectations have shifted\n4️⃣ Best practices have emerged\n\nFor professionals in this space, now is the perfect time to adapt and evolve.\n\nWhat's your take on this trend? I'd love to continue the conversation in the comments. 👇\n\n#${topic.replace(/\s+/g, '')} #leadership #innovation #strategy #professionaldevelopment #businessgrowth #linkedinlearning`,
        `The ${topic} conversation is heating up ⚡\n\nI've been analyzing the industry discussions around ${topic} over the past quarter, and there's a clear consensus forming:\n\nKey insights from the conversations:\n• Early adopters are seeing significant benefits\n• Best practices are being standardized\n• ROI is becoming the primary metric\n• Thought leadership is emerging\n\nIf you're in this space, staying ahead of the curve requires continuous learning and adaptation.\n\nLet me know your perspective on this trend - I'm always interested in diverse viewpoints. 👇\n\n#${topic.replace(/\s+/g, '')} #industrytrends #innovation #strategy #thoughtleadership #business #professional`,
        `Why ${topic} deserves your attention 🎯\n\nAfter deep-diving into ${topic} over the last few months, here's what stands out:\n\nThe Competitive Advantage:\n• Unmatched efficiency gains\n• Scalable to enterprise needs\n• Proven ROI across multiple use cases\n• Strong community support ecosystem\n\nThe Bottom Line:\nThis isn't just a trend - it's a fundamental shift in how ${topic} is being approached.\n\nOpen for discussion: How is ${topic} impacting your organization? Let's connect in the comments. 👇\n\n#${topic.replace(/\s+/g, '')} #businessstrategy #innovation #competitiveadvantage #leadership #professional #growth`,
      ],
    };

    return templates[platform][index - 1];
  }

  const handleCopy = (content, platform, index) => {
    navigator.clipboard.writeText(content);
    toast.show('Copied to clipboard!', 'success');
  };

  const handleSave = (platform, index, content) => {
    const id = `${platform}-${index}`;
    if (favorites.some(f => f.id === id)) {
      setFavorites(favorites.filter(f => f.id !== id));
      toast.show('Removed from favorites', 'default');
    } else {
      const newItem = { id, platform, index, content, timestamp: Date.now() };
      setFavorites([...favorites, newItem]);
      toast.show('Saved to favorites!', 'success');
    }
    localStorage.setItem('postgenius-favorites', JSON.stringify(favorites));
  };

  const handleRegenerate = (platform, index) => {
    const newContent = { ...generatedContent };
    newContent[platform][index] = generateMockPost(platform, tone.toLowerCase(), topic, index);
    setGeneratedContent(newContent);
  };

  const handleClear = () => {
    setTopic('');
    setPlatforms(['facebook', 'instagram', 'linkedin']);
    setTone('professional');
    setGeneratedContent(null);
  };

  return (
    <div className="max-w-6xl mx-auto py-8 fade-in">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          AI Post Generator
        </h1>
        <p className="text-xl text-secondary max-w-2xl mx-auto">
          Generate platform-optimized posts for Facebook, Instagram & LinkedIn in one click
        </p>
      </div>

      {/* Input Section */}
      <div className="card mb-8">
        <div className="mb-6">
          <label className="block font-semibold mb-2">Topic / Idea</label>
          <textarea
            className="textarea"
            placeholder="What do you want to post about? Be specific and detailed for better results..."
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            rows={4}
          />
        </div>

        <div className="mb-6">
          <label className="block font-semibold mb-2">Select Platforms</label>
          <div className="grid grid-cols-3 gap-4">
            {Object.entries(platformConfig).map(([key, config]) => (
              <button
                key={key}
                onClick={() => handleTogglePlatform(key)}
                className={`p-4 rounded-xl border-2 transition-all ${
                  platforms.includes(key)
                    ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <span className="text-3xl mb-2 block">{config.icon}</span>
                <span className="font-semibold">{config.name}</span>
                <p className="text-sm text-secondary mt-1">
                  {platforms.includes(key) ? '✓ Selected' : 'Click to select'}
                </p>
              </button>
            ))}
          </div>
        </div>

        <div className="mb-8">
          <label className="block font-semibold mb-2">Tone</label>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {tones.map((t) => (
              <button
                key={t.value}
                onClick={() => setTone(t.value)}
                className={`p-3 rounded-xl border-2 transition-all ${
                  tone === t.value
                    ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="font-semibold">{t.label}</div>
                <div className="text-sm text-secondary">{t.description}</div>
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap gap-4">
          <button
            onClick={handleGenerate}
            disabled={loading || !topic.trim()}
            className="btn btn-primary flex-1 min-w-[200px]"
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                Generating...
              </span>
            ) : (
              <>
                <Sparkles size={20} />
                Generate Posts
              </>
            )}
          </button>
          {generatedContent && (
            <button
              onClick={handleClear}
              className="btn btn-secondary"
            >
              <RotateCcw size={20} />
              Clear
            </button>
          )}
        </div>
      </div>

      {/* Output Section */}
      {generatedContent && (
        <div className="space-y-8">
          {platforms.map((platform) => (
            <div key={platform} className="fade-in" style={{ animationDelay: '0.1s' }}>
              <div className="flex items-center gap-3 mb-4">
                <span className="text-3xl">{platformConfig[platform].icon}</span>
                <h2 className="text-2xl font-bold">{platformConfig[platform].name} Posts</h2>
              </div>

              <div className="grid gap-4">
                {generatedContent[platform].map((post, index) => (
                  <div
                    key={index}
                    className="card border-2 border-gray-200 hover:border-blue-300 transition-all"
                  >
                    {/* Post Header */}
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <span className="text-sm font-semibold bg-gray-100 dark:bg-gray-700 px-3 py-1 rounded-full">
                          Variation {index + 1}
                        </span>
                        <span className="text-sm text-secondary">
                          {post.length} characters
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleRegenerate(platform, index + 1)}
                          className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                          title="Regenerate"
                        >
                          <RotateCcw size={18} />
                        </button>
                        <button
                          onClick={() => handleCopy(post, platform, index + 1)}
                          className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                          title="Copy"
                        >
                          <Copy size={18} />
                        </button>
                        <button
                          onClick={() => handleSave(platform, index + 1, post)}
                          className={`p-2 rounded-lg transition-colors ${
                            favorites.some(f => f.id === `${platform}-${index + 1}`)
                              ? 'bg-yellow-100 text-yellow-600'
                              : 'hover:bg-gray-100 dark:hover:bg-gray-700'
                          }`}
                          title="Save to favorites"
                        >
                          <Save size={18} />
                        </button>
                      </div>
                    </div>

                    {/* Post Content */}
                    <div className="bg-gray-50 dark:bg-gray-800/50 p-4 rounded-xl mb-4">
                      <pre className="whitespace-pre-wrap font-medium">{post}</pre>
                    </div>

                    {/* Hashtag Info */}
                    <div className="text-sm text-secondary">
                      <span className="inline-flex items-center gap-1">
                        <Hash size={14} />
                        Contains relevant hashtags
                      </span>
                      <span className="mx-2">•</span>
                      <span className="inline-flex items-center gap-1">
                        <FileText size={14} />
                        Platform optimized
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {!loading && !generatedContent && topic && (
        <div className="text-center py-12">
          <Sparkles size={48} className="mx-auto mb-4 text-primary" />
          <p className="text-xl text-secondary">Click "Generate Posts" to create your content</p>
        </div>
      )}

      {!loading && generatedContent && platforms.length === 0 && (
        <div className="text-center py-12">
          <X size={48} className="mx-auto mb-4 text-red-500" />
          <p className="text-xl text-secondary">Please select at least one platform</p>
        </div>
      )}
    </div>
  );
}

// Simple toast notification
function toast({ message, type = 'default' }) {
  const existing = document.getElementById('postgenius-toast');
  if (existing) {
    existing.remove();
  }

  const toast = document.createElement('div');
  toast.id = 'postgenius-toast';
  toast.className = 'toast';
  toast.textContent = message;

  if (type === 'success') {
    toast.style.borderLeft = '4px solid #22c55e';
  }

  document.body.appendChild(toast);

  requestAnimationFrame(() => {
    toast.classList.add('show');
  });

  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 300);
  }, 2500);
}

function Sparkles({ size = 20, className = '' }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
    </svg>
  );
}

export default Generator;
