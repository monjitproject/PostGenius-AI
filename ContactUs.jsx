import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Copy, RotateCcw, Check, Sparkles } from 'lucide-react';

function VideoTitleGenerator() {
  const [darkMode] = useState(false);
  const navigate = useNavigate();
  const [topic, setTopic] = useState('');
  const [platform, setPlatform] = useState('youtube');
  const [titles, setTitles] = useState([]);
  const [loading, setLoading] = useState(false);

  const platforms = [
    { id: 'youtube', label: 'YouTube', icon: '▶️' },
    { id: 'youtube-shorts', label: 'YouTube Shorts', icon: '📱' },
    { id: 'instagram-reels', label: 'Instagram Reels', icon: '📸' },
  ];

  const styles = [
    { id: 'curiosity', label: 'Curiosity Gap', description: 'Questions that make people wonder' },
    { id: 'how-to', label: 'How-To', description: 'Actionable guides and tutorials' },
    { id: 'listicle', label: 'Listicle', description: 'Numbered lists and tips' },
    { id: 'bold', label: 'Bold Claim', description: 'Confident, controversial statements' },
    { id: 'stat-based', label: 'Stat-Based', description: 'Data-driven attention grabbers' },
  ];

  const [selectedStyle, setSelectedStyle] = useState('curiosity');

  const handleGenerate = async () => {
    if (!topic.trim()) return;

    setLoading(true);
    setTitles([]);

    // Simulate AI generation
    await new Promise(resolve => setTimeout(resolve, 1500));

    const generatedTitles = generateTitles(topic, platform, selectedStyle);
    setTitles(generatedTitles);
    setLoading(false);
  };

  function generateTitles(topic, platform, style) {
    const templates = {
      curiosity: [
        `The ${topic} Secret That Nobody Talks About`,
        `I Finally Discovered ${topic}...`,
        `This ${topic} Hack Will Blow Your Mind`,
        `Why Everyone's Talking About ${topic}`,
        `The ${topic} Question That Changed Everything`,
        `Stop Doing ${topic} Wrong`,
        `This ${topic} Truth Will Shock You`,
        `The One ${topic} Mistake Everyone Makes`,
        `${topic}: What Nobody Tells You`,
        `The Real Story Behind ${topic}`,
      ],
      'how-to': [
        `How to ${topic} in 10 Simple Steps`,
        `The Complete Guide to ${topic}`,
        `${topic} Step-by-Step: Everything You Need to Know`,
        `How I Mastered ${topic} (And You Can Too)`,
        `The Ultimate ${topic} Tutorial`,
        `Beginner's Guide to ${topic}`,
        `From Zero to Hero in ${topic}`,
        `${topic} Hacks: What You Need to Know`,
        `How to ${topic} Faster and Better`,
        `${topic} Mastery: The Complete Roadmap`,
      ],
      listicle: [
        `10 ${topic} Tips That Actually Work`,
        `5 ${topic} Mistakes to Avoid`,
        `The 7 Best ${topic} Strategies`,
        `3 ${topic} Secrets Nobody Knows`,
        `Why These ${topic} Tips Will Change Your Life`,
        `${topic}: The Complete Listicle`,
        `The Ultimate ${topic} Checklist`,
        `10 ${topic} Lessons I Learned the Hard Way`,
        `${topic}: 5 Steps to Master It`,
        `The Complete ${topic} List You Need`,
      ],
      bold: [
        `I'm Getting Hate for Saying This About ${topic}`,
        `Why ${topic} is Overhyped (And What to Do Instead)`,
        `Stop Following ${topic} Advice`,
        `The Ugly Truth About ${topic}`,
        `I Regret Recommending ${topic}`,
        `Why ${topic} is Dead`,
        `This ${topic} Belief Needs to Die`,
        `The ${topic} Mistake Making You Fail`,
        `Why Nobody Should Listen to ${topic} Experts`,
        `The ${topic} Myth That Needs to Be Busted`,
      ],
      'stat-based': [
        `The ${topic} Statistics That Will Shock You`,
        `${topic} by the Numbers: The Data Reveals Everything`,
        `Why ${topic} Numbers Tell a Different Story`,
        `The ${topic} Study That Changes Everything`,
        `What ${topic} Numbers Are Hiding`,
        `${topic}: The Numbers Don't Lie`,
        `The ${topic} Breakdown You Need to See`,
        `Why ${topic} Data is So Different`,
        `The ${topic} Statistics Nobody Is Talking About`,
        `What the ${topic} Numbers Really Mean`,
      ],
    };

    return templates[style] || templates.curiosity;
  }

  const handleCopy = (title) => {
    navigator.clipboard.writeText(title);
    toast.show('Title copied!', 'success');
  };

  return (
    <div className="max-w-4xl mx-auto py-8 fade-in">
      <div className="text-center mb-12">
        <div className="flex items-center justify-center gap-3 mb-4">
          <Sparkles size={40} className="text-purple-500" />
          <h1 className="text-4xl md:text-5xl font-bold">Video Title Generator</h1>
        </div>
        <p className="text-xl text-secondary">
          Optimize titles for maximum click-through rate
        </p>
      </div>

      <div className="card mb-8">
        <div className="mb-6">
          <label className="block font-semibold mb-2">Video Topic</label>
          <input
            type="text"
            className="input"
            placeholder="e.g., social media marketing, productivity hacks, video editing tips..."
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
          />
        </div>

        <div className="mb-6">
          <label className="block font-semibold mb-2">Platform</label>
          <div className="grid grid-cols-3 gap-4">
            {platforms.map((p) => (
              <button
                key={p.id}
                onClick={() => setPlatform(p.id)}
                className={`p-4 rounded-xl border-2 transition-all ${
                  platform === p.id
                    ? 'border-purple-500 bg-purple-50 text-purple-700'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="text-2xl mb-2">{p.icon}</div>
                <div className="font-bold">{p.label}</div>
              </button>
            ))}
          </div>
        </div>

        <div className="mb-8">
          <label className="block font-semibold mb-2">Title Style</label>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
            {styles.map((s) => (
              <button
                key={s.id}
                onClick={() => setSelectedStyle(s.id)}
                className={`p-3 rounded-xl border-2 transition-all ${
                  selectedStyle === s.id
                    ? 'border-purple-500 bg-purple-50 text-purple-700'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="font-semibold text-sm">{s.label}</div>
                <div className="text-xs text-secondary">{s.description}</div>
              </button>
            ))}
          </div>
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
              Generating titles...
            </span>
          ) : (
            <>
              <Sparkles size={20} />
              Generate Titles
            </>
          )}
        </button>
      </div>

      {titles.length > 0 && (
        <div className="grid gap-4">
          {titles.map((title, index) => (
            <div
              key={index}
              className="card border-2 border-gray-200 hover:border-purple-300 transition-all fade-in"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-sm font-semibold bg-purple-100 text-purple-700 px-3 py-1 rounded-full">
                      #{index + 1}
                    </span>
                    <span className="text-sm text-secondary capitalize">{selectedStyle.replace(/([A-Z])/g, ' $1')}</span>
                  </div>
                  <p className="text-lg font-medium leading-relaxed">{title}</p>
                </div>
                <button
                  onClick={() => handleCopy(title)}
                  className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                  title="Copy"
                >
                  <Copy size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {loading && (
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="card">
              <div className="skeleton h-16 w-full rounded-lg mb-2"></div>
              <div className="skeleton h-4 w-3/4 rounded"></div>
            </div>
          ))}
        </div>
      )}

      {!loading && titles.length === 0 && topic && (
        <div className="text-center py-12">
          <RotateCcw size={48} className="mx-auto mb-4 text-primary" />
          <p className="text-xl text-secondary">Click "Generate Titles" to create your titles</p>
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

export default VideoTitleGenerator;
