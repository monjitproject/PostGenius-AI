import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Copy, RotateCcw, Check, Video } from 'lucide-react';

function ReelScriptGenerator() {
  const [darkMode] = useState(false);
  const navigate = useNavigate();
  const [topic, setTopic] = useState('');
  const [duration, setDuration] = useState('30s');
  const [goal, setGoal] = useState('educate');
  const [script, setScript] = useState(null);
  const [loading, setLoading] = useState(false);

  const durations = ['15s', '30s', '60s'];
  const goals = [
    { id: 'educate', label: 'Educate', description: 'Teach something valuable' },
    { id: 'entertain', label: 'Entertain', description: 'Keep people laughing' },
    { id: 'sell', label: 'Sell', description: 'Drive conversions' },
  ];

  const handleGenerate = async () => {
    if (!topic.trim()) return;

    setLoading(true);
    setScript(null);

    // Simulate AI generation
    await new Promise(resolve => setTimeout(resolve, 2000));

    const generatedScript = generateReelScript(topic, duration, goal);
    setScript(generatedScript);
    setLoading(false);
  };

  function generateReelScript(topic, duration, goal) {
    const templates = {
      15s: {
        hook: `POV: You finally discovered ${topic}! 😱`,
        body: `This is going to change everything you know about ${topic}.\n\nHere's what nobody tells you about ${topic}...\n\n1. It's simpler than you think\n2. The secret is actually right in front of you\n3. Once you get it, you'll never go back\n\nTrust me, this is worth your time.`,
        cta: `Follow for more ${topic} tips! 🚀\n\n#${topic.replace(/\s+/g, '')} #fyp #viral #trending`,
      },
      30s: {
        hook: `This ${topic} hack will blow your mind 🔥`,
        body: `I've been testing ${topic} for weeks, and the results are insane.\n\nHere's exactly how to use ${topic}:\n\n✅ Start with a simple foundation\n✅ Focus on the fundamentals\n✅ Scale gradually\n✅ Track your progress\n\nMost people get ${topic} wrong. Here's how you won't.\n\nWant more? Follow for the full breakdown.`,
        cta: `Save this for later! 💾\n\n#${topic.replace(/\s+/g, '')} #strategy #growth #viral #fyp`,
      },
      60s: {
        hook: `The ${topic} formula that actually works ⚡`,
        body: `After testing ${topic} extensively, here's what I've learned:\n\nThe Complete ${topic} Framework:\n\n📊 THE SETUP\n- Choose your specific focus\n- Build your foundation\n- Test your approach\n\n🎯 THE MEDIUM\n- Keep it simple and clear\n- Add relevant examples\n- Use visual cues\n\n🚀 THE GROWTH\n- Double down on what works\n- Test new variations\n- Scale your success\n\nThis formula has generated incredible results for me, and it will for you too.`,
        cta: `Save this post! 📌\n\nWant me to break down each step? Comment "BROKEN DOWN" and I'll create a full video guide.\n\n#${topic.replace(/\s+/g, '')} #guide #tutorial #formula #strategy #viral`,
      },
    };

    return templates[duration];
  }

  const handleCopy = (content) => {
    navigator.clipboard.writeText(content);
    toast.show('Script copied!', 'success');
  };

  return (
    <div className="max-w-4xl mx-auto py-8 fade-in">
      <div className="text-center mb-12">
        <div className="flex items-center justify-center gap-3 mb-4">
          <Video size={40} className="text-pink-500" />
          <h1 className="text-4xl md:text-5xl font-bold">Reel Script Generator</h1>
        </div>
        <p className="text-xl text-secondary">
          Full scene-by-scene scripts with hooks, bodies, and CTAs
        </p>
      </div>

      <div className="card mb-8">
        <div className="mb-6">
          <label className="block font-semibold mb-2">Video Topic</label>
          <input
            type="text"
            className="input"
            placeholder="e.g., social media growth, productivity tips, marketing strategies..."
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
          />
        </div>

        <div className="mb-6">
          <label className="block font-semibold mb-2">Video Length</label>
          <div className="grid grid-cols-3 gap-4">
            {durations.map((d) => (
              <button
                key={d}
                onClick={() => setDuration(d)}
                className={`p-4 rounded-xl border-2 transition-all ${
                  duration === d
                    ? 'border-pink-500 bg-pink-50 text-pink-700'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="font-bold text-xl">{d}</div>
                <div className="text-sm text-secondary">seconds</div>
              </button>
            ))}
          </div>
        </div>

        <div className="mb-8">
          <label className="block font-semibold mb-2">Goal</label>
          <div className="grid grid-cols-3 gap-4">
            {goals.map((g) => (
              <button
                key={g.id}
                onClick={() => setGoal(g.id)}
                className={`p-4 rounded-xl border-2 transition-all ${
                  goal === g.id
                    ? 'border-pink-500 bg-pink-50 text-pink-700'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="font-bold">{g.label}</div>
                <div className="text-sm text-secondary">{g.description}</div>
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
              Generating script...
            </span>
          ) : (
            <>
              <Video size={20} />
              Generate Reel Script
            </>
          )}
        </button>
      </div>

      {script && (
        <div className="space-y-6">
          {/* Hook Section */}
          <div className="card border-l-4 border-pink-500">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-lg font-bold">🎣 HOOK</span>
              <span className="text-sm text-secondary">~2 seconds</span>
            </div>
            <p className="text-lg font-medium">{script.hook}</p>
          </div>

          {/* Body Section */}
          <div className="card border-l-4 border-blue-500">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-lg font-bold">📄 BODY</span>
              <span className="text-sm text-secondary">~{duration}s - {Math.max(10, parseInt(duration) - 5)}s</span>
            </div>
            <p className="text-lg font-medium whitespace-pre-line">{script.body}</p>
          </div>

          {/* CTA Section */}
          <div className="card border-l-4 border-green-500">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-lg font-bold">🎯 CTA</span>
              <span className="text-sm text-secondary">~3 seconds</span>
            </div>
            <p className="text-lg font-medium whitespace-pre-line">{script.cta}</p>
          </div>

          {/* Suggested Audio */}
          <div className="card bg-gradient-to-br from-pink-50 to-purple-50 dark:from-pink-900/20 dark:to-purple-900/20">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-lg font-bold">🎵 Suggested Audio Style</span>
            </div>
            <p className="text-lg font-medium">
              Trending upbeat track with trending transition points at:
            </p>
            <ul className="mt-3 space-y-2">
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-pink-500"></span>
                0:02 - Hook introduction
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                0:08 - Key points delivery
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-green-500"></span>
                0:25 - CTA placement
              </li>
            </ul>
          </div>

          <button
            onClick={() => handleCopy(script.hook + '\n\n' + script.body + '\n\n' + script.cta)}
            className="btn btn-secondary w-full"
          >
            <Copy size={20} />
            Copy Full Script
          </button>
        </div>
      )}

      {loading && (
        <div className="space-y-6">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="card">
              <div className="skeleton h-8 w-32 rounded mb-4"></div>
              <div className="skeleton h-4 w-full rounded mb-2"></div>
              <div className="skeleton h-4 w-full rounded mb-2"></div>
              <div className="skeleton h-4 w-3/4 rounded"></div>
            </div>
          ))}
        </div>
      )}

      {!loading && script && !topic && (
        <div className="text-center py-12">
          <RotateCcw size={48} className="mx-auto mb-4 text-primary" />
          <p className="text-xl text-secondary">Enter a topic to generate your script</p>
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

export default ReelScriptGenerator;
