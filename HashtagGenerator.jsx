import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Copy, RotateCcw, Check, MessageCircle } from 'lucide-react';

function CommentReplyAI() {
  const [darkMode] = useState(false);
  const navigate = useNavigate();
  const [comment, setComment] = useState('');
  const [tone, setTone] = useState('friendly');
  const [replies, setReplies] = useState([]);
  const [loading, setLoading] = useState(false);

  const tones = [
    { id: 'friendly', label: 'Friendly', description: 'Warm and approachable' },
    { id: 'professional', label: 'Professional', description: 'Formal and business-appropriate' },
    { id: 'witty', label: 'Witty', description: 'Clever and humorous' },
    { id: 'apologetic', label: 'Apologetic', description: 'For handling complaints' },
  ];

  const handleGenerate = async () => {
    if (!comment.trim()) return;

    setLoading(true);
    setReplies([]);

    // Simulate AI generation
    await new Promise(resolve => setTimeout(resolve, 1500));

    const generated = generateReplies(comment, tone);
    setReplies(generated);
    setLoading(false);
  };

  function generateReplies(comment, tone) {
    const isNegative = isNegativeComment(comment);

    if (tone === 'apologetic' || isNegative) {
      return [
        `Thank you for taking the time to share your feedback. I sincerely apologize for the experience you had. This isn't the level of service we aim to provide, and I want to make it right.`,
        `I hear your concern, and I completely understand why this was frustrating. Please know that we're taking this very seriously and would love the opportunity to address this directly. Could you DM us with more details?`,
        `I really appreciate you bringing this to our attention. Your feedback is invaluable in helping us improve. I'd love to connect with you directly to understand what happened and how we can make this right.`,
      ];
    }

    const templates = {
      friendly: [
        `Thank you so much for your comment! We're thrilled to hear from you. 💝`,
        `We really appreciate you taking the time to engage with us! It means a lot. 😊`,
        `This made our day! Thank you for being part of our community. 🌟`,
      ],
      professional: [
        `Thank you for your thoughtful comment. We appreciate your engagement and perspective.`,
        `We value your input and appreciate you taking the time to share your thoughts with us.`,
        `Your feedback is important to us. Thank you for contributing to the conversation.`,
      ],
      witty: [
        `Well, look at you being all supportive! We see you, and we appreciate you. 😎`,
        `You're not just a follower, you're a vibe. Thanks for the energy! ✨`,
        `Wow, you really came through with that comment! Tell us you're a mind reader without telling us. 🎉`,
      ],
      apologetic: [
        `I sincerely apologize for any frustration this may have caused. Your experience matters to us deeply.`,
        `Thank you for your feedback, and I'm truly sorry that we fell short of your expectations. We want to make this right.`,
        `We take this very seriously, and I want to personally apologize for the experience you had. Please reach out to us directly so we can resolve this.`,
      ],
    };

    return templates[tone] || templates.friendly;
  }

  function isNegativeComment(comment) {
    const negativeWords = ['bad', 'terrible', 'awful', 'horrible', 'worst', 'hate', 'angry', 'disappointed', 'frustrated', 'annoyed', 'useless', 'poor', 'sucks', 'garbage', 'broken', 'never', 'refund', 'complaint'];
    const lower = comment.toLowerCase();
    return negativeWords.some(word => lower.includes(word));
  }

  const handleCopy = (reply) => {
    navigator.clipboard.writeText(reply);
    toast.show('Reply copied!', 'success');
  };

  return (
    <div className="max-w-4xl mx-auto py-8 fade-in">
      <div className="text-center mb-12">
        <div className="flex items-center justify-center gap-3 mb-4">
          <MessageCircle size={40} className="text-blue-500" />
          <h1 className="text-4xl md:text-5xl font-bold">Comment Reply AI</h1>
        </div>
        <p className="text-xl text-secondary">
          Smart reply suggestions that match your brand's voice
        </p>
      </div>

      <div className="card mb-8">
        <div className="mb-6">
          <label className="block font-semibold mb-2">The Comment</label>
          <textarea
            className="textarea"
            placeholder="Paste the comment you received..."
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            rows={4}
          />
        </div>

        <div className="mb-8">
          <label className="block font-semibold mb-2">Desired Tone</label>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {tones.map((t) => (
              <button
                key={t.id}
                onClick={() => setTone(t.id)}
                className={`p-3 rounded-xl border-2 transition-all ${
                  tone === t.id
                    ? 'border-blue-500 bg-blue-50 text-blue-700'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="font-semibold">{t.label}</div>
                <div className="text-sm text-secondary">{t.description}</div>
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={handleGenerate}
          disabled={loading || !comment.trim()}
          className="btn btn-primary w-full"
        >
          {loading ? (
            <span className="flex items-center justify-center gap-2">
              <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              Generating replies...
            </span>
          ) : (
            <>
              <MessageCircle size={20} />
              Generate Replies
            </>
          )}
        </button>
      </div>

      {replies.length > 0 && (
        <div className="grid gap-4">
          {replies.map((reply, index) => (
            <div
              key={index}
              className="card border-2 border-gray-200 hover:border-blue-300 transition-all fade-in"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-sm font-semibold bg-blue-100 text-blue-700 px-3 py-1 rounded-full">
                      Variation {index + 1}
                    </span>
                    <span className="text-sm text-secondary capitalize">{tone.replace(/([A-Z])/g, ' $1')}</span>
                  </div>
                  <p className="text-lg font-medium leading-relaxed">{reply}</p>
                </div>
                <button
                  onClick={() => handleCopy(reply)}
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
        <div className="grid gap-4">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="card">
              <div className="skeleton h-24 w-full rounded-lg"></div>
            </div>
          ))}
        </div>
      )}

      {!loading && replies.length === 0 && comment && (
        <div className="text-center py-12">
          <RotateCcw size={48} className="mx-auto mb-4 text-primary" />
          <p className="text-xl text-secondary">Click "Generate Replies" to create your responses</p>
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

export default CommentReplyAI;
