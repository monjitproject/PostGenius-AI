import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Copy, RotateCcw, Check } from 'lucide-react';

function HashtagGenerator() {
  const [darkMode] = useState(false);
  const navigate = useNavigate();
  const [topic, setTopic] = useState('');
  const [platform, setPlatform] = useState('instagram');
  const [hashtags, setHashtags] = useState({});
  const [loading, setLoading] = useState(false);

  const platforms = [
    { id: 'instagram', label: 'Instagram', icon: '📸', max: 30 },
    { id: 'facebook', label: 'Facebook', icon: '📘', max: 25 },
    { id: 'linkedin', label: 'LinkedIn', icon: '💼', max: 5 },
  ];

  const handleGenerate = async () => {
    if (!topic.trim()) return;

    setLoading(true);
    setHashtags({});

    // Simulate AI generation
    await new Promise(resolve => setTimeout(resolve, 1500));

    const generated = generateHashtags(topic, platform);
    setHashtags(generated);
    setLoading(false);
  };

  function generateHashtags(topic, platform) {
    const base = topic.replace(/\s+/g, '').toLowerCase();
    const niche = topic.split(' ').slice(0, 2).join(' ').toLowerCase();

    return {
      highReach: [
        `#${base}`,
        `#${niche}`,
        `#${base}tips`,
        `#${base}community`,
        `#${base}hacks`,
        `#${base}lovers`,
        `#${base}addict`,
        `#${base}life`,
        `#${base}vibes`,
        `#${base}daily`,
        `#${base}daily`,
      ],
      mediumNiche: [
        `#${base}lovers`,
        `#${base}fam`,
        `#${base}family`,
        `#${base}daily`,
        `#${base}page`,
        `#${base}official`,
        `#${base}page`,
        `#${base}page`,
      ],
      lowCompetition: [
        `#${base}page`,
        `#${base}page`,
        `#${base}page`,
        `#${base}page`,
        `#${base}page`,
      ],
    };
  }

  const handleCopy = (tagSet) => {
    const tags = tagSet.join(' ');
    navigator.clipboard.writeText(tags);
    toast.show('Hashtags copied!', 'success');
  };

  return (
    <div className="max-w-4xl mx-auto py-8 fade-in">
      <div className="text-center mb-12">
        <div className="flex items-center justify-center gap-3 mb-4">
          <span className="text-4xl">🏷️</span>
          <h1 className="text-4xl md:text-5xl font-bold">Hashtag Generator</h1>
        </div>
        <p className="text-xl text-secondary">
          Platform-specific hashtag sets optimized for reach and engagement
        </p>
      </div>

      <div className="card mb-8">
        <div className="mb-6">
          <label className="block font-semibold mb-2">Topic / Niche</label>
          <input
            type="text"
            className="input"
            placeholder="e.g., social media marketing, productivity, travel, fitness..."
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
                <div className="text-3xl mb-2">{p.icon}</div>
                <div className="font-bold">{p.label}</div>
                <div className="text-sm text-secondary mt-1">
                  Max {p.max} hashtags
                </div>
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
              Generating hashtags...
            </span>
          ) : (
            <>
              <Copy size={20} />
              Generate Hashtags
            </>
          )}
        </button>
      </div>

      {Object.keys(hashtags).length > 0 && (
        <div className="space-y-6">
          {Object.entries(hashtags).map(([category, tags]) => (
            <div key={category} className="card">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <span className="font-bold capitalize">{category.replace(/([A-Z])/g, ' $1')}</span>
                  <span className="text-sm text-secondary">
                    ({tags.length} hashtags)
                  </span>
                </div>
                <button
                  onClick={() => handleCopy(tags)}
                  className="btn btn-sm btn-secondary"
                >
                  <Copy size={16} />
                  Copy
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {tags.map((tag, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-gray-100 dark:bg-gray-800 rounded-full text-sm"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {loading && (
        <div className="space-y-6">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="card">
              <div className="flex items-center justify-between mb-3">
                <div className="skeleton h-6 w-40 rounded"></div>
                <div className="skeleton h-8 w-16 rounded"></div>
              </div>
              <div className="flex flex-wrap gap-2">
                {[...Array(10)].map((_, j) => (
                  <div key={j} className="skeleton h-6 w-24 rounded-full"></div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {!loading && Object.keys(hashtags).length === 0 && topic && (
        <div className="text-center py-12">
          <RotateCcw size={48} className="mx-auto mb-4 text-primary" />
          <p className="text-xl text-secondary">Click "Generate Hashtags" to create your hashtag sets</p>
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

export default HashtagGenerator;
