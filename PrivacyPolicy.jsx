import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Copy, RotateCcw, Check } from 'lucide-react';

function YouTubeDescriptionGenerator() {
  const [darkMode] = useState(false);
  const navigate = useNavigate();
  const [topic, setTopic] = useState('');
  const [keywords, setKeywords] = useState('');
  const [description, setDescription] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    if (!topic.trim()) return;

    setLoading(true);
    setDescription(null);

    // Simulate AI generation
    await new Promise(resolve => setTimeout(resolve, 2000));

    const generatedDesc = generateYouTubeDescription(topic, keywords);
    setDescription(generatedDesc);
    setLoading(false);
  };

  function generateYouTubeDescription(topic, keywords) {
    const baseTopic = topic.split(' ').slice(0, 2).join(' ') || topic;
    const keywordsArray = keywords.split(',').map(k => k.trim()).filter(k => k);
    const keywordTags = keywordsArray.length > 0
      ? keywordsArray.map(k => `#${k.replace(/\s+/g, '')}`).join(' ')
      : `#${baseTopic.replace(/\s+/g, '')} #tutorial #guide #education`;

    return {
      hook: `In this video, I'm going to show you everything you need to know about ${topic}. Whether you're a complete beginner or looking to level up, this guide has got you covered.`,
      body: `Today, we're diving deep into ${topic}. This is one of the most important topics you need to understand, and I'm going to make it as simple as possible.`,
      `The key points we'll cover in this video:`,
      `• The fundamentals of ${topic}`,
      `• Common mistakes to avoid`,
      `• Pro tips and tricks that most people miss`,
      `• How to implement these strategies`,
      `Advanced techniques and best practices`,
      `Real-world examples and case studies`,
      `FAQs about ${topic}`,
      `And much more!`,
      `💡 KEY TAKEAWAY: Understanding ${topic} is crucial for your success.`,
      `📌 VISUAL TIMESTAMPS:`,
      `0:00 - Video intro`,
      `2:30 - Key concepts explained`,
      `10:15 - Common mistakes`,
      `18:00 - Pro tips`,
      `25:00 - Advanced techniques`,
      `32:00 - Q&A`,
      `35:00 - Conclusion`,
      `🔗 RESOURCES MENTIONED:`,
      `Link to main resource: [Your Link]`,
      `Additional tools: [Link]`,
      `📚 RECOMMENDED VIDEOS:`,
      `[Video 1] - Related content 1`,
      `[Video 2] - Related content 2`,
      `[Video 3] - Related content 3`,
      `💬 CONNECT WITH ME:`,
      `• Subscribe: [Your Channel]`,
      `• Social Media: [Links]`,
      `• Email: [Your Email]`,
      `💡 FEATURED VIDEO:`,
      `[Insert featured video embed]`,
      `🎬 YOUR TURN:`,
      `Did you find this video helpful?`,
      `👇 Let me know in the comments below!`,
      `• Like if you learned something new`,
      `• Comment if you have questions`,
      `• Subscribe for more content like this`,
      `• Share this video with someone who needs it`,
      `🎯 WHAT'S NEXT:`,
      `If you enjoyed this video, check out my other content:`,
      `1. [Video 1]`,
      `2. [Video 2]`,
      `3. [Video 3]`,
      `⏰ TIME CODES:`,
      `0:00 - Intro`,
      `1:15 - What we'll cover`,
      `2:30 - Main content`,
      `15:00 - Tips and tricks`,
      `25:00 - Advanced strategies`,
      `32:00 - Q&A`,
      `35:00 - Outro`,
      `#${baseTopic.replace(/\s+/g, '')} #${keywordsArray[0]?.replace(/\s+/g, '') || 'tutorial'} #${keywordsArray[1]?.replace(/\s+/g, '') || 'guide'} #${keywordsArray[2]?.replace(/\s+/g, '') || 'education'} #${keywordsArray[3]?.replace(/\s+/g, '') || 'tips'} #${keywordsArray[4]?.replace(/\s+/g, '') || 'howto'}`,
      ` ${keywordTags}`,
    };
  }

  const handleCopy = (content) => {
    navigator.clipboard.writeText(content.join('\n'));
    toast.show('Description copied!', 'success');
  };

  return (
    <div className="max-w-4xl mx-auto py-8 fade-in">
      <div className="text-center mb-12">
        <div className="flex items-center justify-center gap-3 mb-4">
          <svg className="text-red-600" width="40" height="40" viewBox="0 0 24 24" fill="currentColor">
            <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z" />
          </svg>
          <h1 className="text-4xl md:text-5xl font-bold">YouTube Description Generator</h1>
        </div>
        <p className="text-xl text-secondary">
          SEO-optimized descriptions with hooks, timestamps, and CTAs
        </p>
      </div>

      <div className="card mb-8">
        <div className="mb-6">
          <label className="block font-semibold mb-2">Video Topic</label>
          <input
            type="text"
            className="input"
            placeholder="e.g., how to start a blog, social media marketing strategies, video editing tips..."
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
          />
        </div>

        <div className="mb-8">
          <label className="block font-semibold mb-2">Keywords (comma-separated)</label>
          <input
            type="text"
            className="input"
            placeholder="e.g., blog, SEO, content marketing, social media..."
            value={keywords}
            onChange={(e) => setKeywords(e.target.value)}
          />
          <p className="text-sm text-secondary mt-2">
            Separate multiple keywords with commas. These will be automatically converted to hashtags.
          </p>
        </div>

        <button
          onClick={handleGenerate}
          disabled={loading || !topic.trim()}
          className="btn btn-primary w-full"
        >
          {loading ? (
            <span className="flex items-center justify-center gap-2">
              <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              Generating description...
            </span>
          ) : (
            <>
              <Copy size={20} />
              Generate Description
            </>
          )}
        </button>
      </div>

      {description && (
        <div className="space-y-4">
          <div className="card">
            <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
              <span className="text-2xl">🎣</span> Hook Section
            </h3>
            <p className="text-lg font-medium leading-relaxed bg-gray-50 dark:bg-gray-800/50 p-4 rounded-xl">
              {description.hook}
            </p>
          </div>

          <div className="card">
            <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
              <span className="text-2xl">📝</span> Body Content
            </h3>
            <div className="bg-gray-50 dark:bg-gray-800/50 p-4 rounded-xl whitespace-pre-line font-medium">
              {description.body}
            </div>
          </div>

          <div className="card">
            <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
              <span className="text-2xl">⏰</span> Visual Timetables
            </h3>
            <div className="bg-gray-50 dark:bg-gray-800/50 p-4 rounded-xl">
              {description.slice(8, 12).map((line, i) => (
                <p key={i} className="mb-2">{line}</p>
              ))}
            </div>
          </div>

          <div className="card">
            <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
              <span className="text-2xl">🧵</span> Hashtags
            </h3>
            <div className="bg-gray-50 dark:bg-gray-800/50 p-4 rounded-xl">
              {description.slice(16, 18).map((line, i) => (
                <p key={i} className="mb-2">{line}</p>
              ))}
            </div>
          </div>

          <div className="grid gap-3">
            <button
              onClick={() => handleCopy(description.join('\n'))}
              className="btn btn-primary w-full"
            >
              <Copy size={20} />
              Copy Full Description
            </button>
            <button
              onClick={() => handleCopy(description.slice(0, 12).join('\n'))}
              className="btn btn-secondary w-full"
            >
              Copy Without Hashtags
            </button>
          </div>
        </div>
      )}

      {loading && (
        <div className="space-y-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="card">
              <div className="skeleton h-24 w-full rounded-lg mb-3"></div>
              <div className="skeleton h-4 w-full rounded mb-2"></div>
              <div className="skeleton h-4 w-3/4 rounded"></div>
            </div>
          ))}
        </div>
      )}

      {!loading && description && !topic && (
        <div className="text-center py-12">
          <RotateCcw size={48} className="mx-auto mb-4 text-primary" />
          <p className="text-xl text-secondary">Enter a topic to generate your description</p>
        </div>
      )}
    </div>
  );
}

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

function RotateCcw({ size = 20, className = '' }) {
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
      <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 12" />
      <path d="M3 3v9h9" />
    </svg>
  );
}

export default YouTubeDescriptionGenerator;
