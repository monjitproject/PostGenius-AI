import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Copy, RotateCcw, Check, plus, X } from 'lucide-react';

function ViralHookGenerator() {
  const [darkMode] = useState(false);
  const navigate = useNavigate();
  const [topic, setTopic] = useState('');
  const [hooks, setHooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [currentCategory, setCurrentCategory] = useState('curiosity');

  const categories = [
    { id: 'curiosity', label: 'Curiosity Gap', description: 'Questions that spark immediate interest' },
    { id: 'controversial', label: 'Controversial', description: 'Provocative statements that invite debate' },
    { id: 'relatable', label: 'Relatable', description: 'Moments people instantly recognize' },
    { id: 'stat-based', label: 'Stat-Based', description: 'Data-driven hooks with immediate impact' },
    { id: 'story-based', label: 'Story-Based', description: 'Opening scenes that demand to be finished' },
  ];

  const handleGenerate = async () => {
    if (!topic.trim()) return;

    setLoading(true);
    setHooks([]);

    // Simulate AI generation
    await new Promise(resolve => setTimeout(resolve, 1500));

    const generatedHooks = {
      curiosity: generateCuriosityHooks(topic),
      controversial: generateControversialHooks(topic),
      relatable: generateRelatableHooks(topic),
      statBased: generateStatBasedHooks(topic),
      storyBased: generateStoryBasedHooks(topic),
    };

    setHooks(generatedHooks);
    setLoading(false);
  };

  function generateCuriosityHooks(topic) {
    return [
      `The ${topic} secret that changed everything...`,
      `Everyone's talking about ${topic} – but no one explains why`,
      `What if ${topic} is actually the key to everything?`,
      `The one ${topic} technique that actually works`,
      `Why nobody's mentioning ${topic}...`,
      `This ${topic} hack will blow your mind`,
      `The ${topic} formula that generates 10x results`,
      `Stop doing ${topic} wrong`,
    ];
  }

  function generateControversialHooks(topic) {
    return [
      `I'm getting hate for saying this about ${topic}`,
      `This ${topic} belief needs to die`,
      `Why ${topic} is overhyped (and what to do instead)`,
      `The ${topic} mistake everyone makes`,
      `This ${topic} myth needs to be busted`,
      `Stop falling for ${topic} snake oil`,
      `I regret recommending ${topic} to everyone`,
      `The ugly truth about ${topic}`,
    ];
  }

  function generateRelatableHooks(topic) {
    return [
      `Me after discovering ${topic}...`,
      `That ${topic} moment when you realized everything`,
      `When ${topic} finally clicked for me`,
      `POV: You've been doing ${topic} wrong`,
      `Me explaining ${topic} to my confused friends`,
      `The ${topic} realization that changed everything`,
      `This ${topic} struggle is real`,
      `Every ${topic} fan knows this feeling`,
    ];
  }

  function generateStatBasedHooks(topic) {
    return [
      `Why ${topic} is trending (here's the data)`,
      `The ${topic} numbers that'll blow your mind`,
      `This ${topic} statistic proves everything`,
      `${topic} study reveals shocking results`,
      `The ${topic} breakdown you need to see`,
      `By the numbers: ${topic} performance`,
      `Why ${topic} data tells a different story`,
      `The ${topic} numbers everyone ignores`,
    ];
  }

  function generateStoryBasedHooks(topic) {
    return [
      `The ${topic} story that changed my entire perspective`,
      `I never thought ${topic} would happen to me`,
      `The moment everything changed with ${topic}`,
      `This ${topic} journey from zero to hero`,
      `The ${topic} experience that taught me everything`,
      `How ${topic} went from frustrating to amazing`,
      `Why my ${topic} story matters`,
      `The ${topic} turning point I'll never forget`,
    ];
  }

  const handleCopy = (hook) => {
    navigator.clipboard.writeText(hook);
    toast.show('Hook copied!', 'success');
  };

  const handleRegenerate = () => {
    handleGenerate();
  };

  return (
    <div className="max-w-4xl mx-auto py-8 fade-in">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Viral Hook Generator</h1>
        <p className="text-xl text-secondary">
          Create scroll-stopping opening lines that grab attention instantly
        </p>
      </div>

      <div className="card mb-8">
        <div className="mb-6">
          <label className="block font-semibold mb-2">Topic / Niche</label>
          <input
            type="text"
            className="input"
            placeholder="e.g., productivity, social media, viral marketing, content creation..."
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
          />
        </div>

        <div className="mb-6">
          <label className="block font-semibold mb-2">Select Hook Style</label>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setCurrentCategory(cat.id)}
                className={`p-3 rounded-xl border-2 transition-all ${
                  currentCategory === cat.id
                    ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="font-semibold text-sm">{cat.label}</div>
                <div className="text-xs text-secondary">{cat.description}</div>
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
              Generating hooks...
            </span>
          ) : (
            <>
              <Sparkles size={20} />
              Generate Hooks
            </span>
          )}
        </button>
      </div>

      {hooks[currentCategory] && hooks[currentCategory].length > 0 && (
        <div className="grid gap-4">
          {hooks[currentCategory].map((hook, index) => (
            <div
              key={index}
              className="card border-2 border-gray-200 hover:border-blue-300 transition-all fade-in"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-sm font-semibold bg-blue-100 text-blue-700 px-3 py-1 rounded-full">
                      Hook {index + 1}
                    </span>
                    <span className="text-sm text-secondary capitalize">{currentCategory.replace(/([A-Z])/g, ' $1')}</span>
                  </div>
                  <p className="text-lg font-medium leading-relaxed">{hook}</p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleCopy(hook)}
                    className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                    title="Copy"
                  >
                    <Copy size={18} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {loading && (
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="card">
              <div className="skeleton h-24 w-full rounded-lg mb-2"></div>
              <div className="skeleton h-4 w-1/2 rounded mb-1"></div>
              <div className="skeleton h-3 w-3/4 rounded"></div>
            </div>
          ))}
        </div>
      )}

      {!loading && hooks[currentCategory] && hooks[currentCategory].length === 0 && topic && (
        <div className="text-center py-12">
          <RotateCcw size={48} className="mx-auto mb-4 text-primary" />
          <p className="text-xl text-secondary">Click "Generate Hooks" to create your hooks</p>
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

export default ViralHookGenerator;
