import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Copy, RotateCcw, Check, Calendar, Download, FileText } from 'lucide-react';

function ContentPlanner() {
  const [darkMode] = useState(false);
  const navigate = useNavigate();
  const [niche, setNiche] = useState('');
  const [frequency, setFrequency] = useState('daily');
  const [days, setDays] = useState(7);
  const [calendar, setCalendar] = useState([]);
  const [loading, setLoading] = useState(false);

  const frequencies = [
    { id: 'daily', label: 'Daily', days: 7 },
    { id: 'weekly', label: 'Weekly', days: 14 },
    { id: 'bi-weekly', label: 'Bi-Weekly', days: 21 },
  ];

  const contentFormats = ['Reel', 'Carousel', 'Static', 'Story', 'Video'];

  const handleGenerate = async () => {
    if (!niche.trim()) return;

    setLoading(true);
    setCalendar([]);

    // Simulate AI generation
    await new Promise(resolve => setTimeout(resolve, 2000));

    const generated = generateCalendar(niche, frequency, days);
    setCalendar(generated);
    setLoading(false);
  };

  function generateCalendar(niche, frequency, days) {
    const calendar = [];
    const today = new Date();

    for (let i = 0; i < days; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);

      const format = contentFormats[Math.floor(Math.random() * contentFormats.length)];
      const themes = [
        'Behind the scenes',
        'Tips and tricks',
        'User generated content',
        'Educational content',
        'Engagement post',
        'Q&A session',
        'Product highlight',
        'Industry insight',
        'Tutorial',
        'Story time',
        'Case study',
        'Industry news',
        'Lifestyle',
        'Achievement',
        'Future plans',
      ];

      calendar.push({
        date: date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }),
        dateFull: date.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' }),
        format,
        theme: themes[Math.floor(Math.random() * themes.length)],
        engagementGoal: ['High', 'Medium', 'Low'][Math.floor(Math.random() * 3)],
      });
    }

    return calendar;
  }

  const handleCopy = () => {
    let text = `Content Calendar for ${niche}\n${'='.repeat(50)}\n\n`;
    calendar.forEach((item, index) => {
      text += `${index + 1}. ${item.dateFull} (${item.format})\n`;
      text += `   Theme: ${item.theme}\n`;
      text += `   Engagement Goal: ${item.engagementGoal}\n\n`;
    });
    navigator.clipboard.writeText(text);
    toast.show('Calendar copied!', 'success');
  };

  const handleExport = () => {
    let text = `Content Calendar for ${niche}\n`;
    text += `Generated: ${new Date().toLocaleDateString()}\n`;
    text += `Frequency: ${frequency}\n`;
    text += '='.repeat(50) + '\n\n';

    calendar.forEach((item, index) => {
      text += `${index + 1}. ${item.dateFull} (${item.format})\n`;
      text += `   Theme: ${item.theme}\n`;
      text += `   Engagement Goal: ${item.engagementGoal}\n\n`;
    });

    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `content-calendar-${niche.toLowerCase().replace(/\s+/g, '-')}.txt`;
    a.click();
    URL.revokeObjectURL(url);
    toast.show('Calendar exported!', 'success');
  };

  return (
    <div className="max-w-6xl mx-auto py-8 fade-in">
      <div className="text-center mb-12">
        <div className="flex items-center justify-center gap-3 mb-4">
          <Calendar size={40} className="text-purple-500" />
          <h1 className="text-4xl md:text-5xl font-bold">Content Planner</h1>
        </div>
        <p className="text-xl text-secondary">
          Generate complete content calendars for your content strategy
        </p>
      </div>

      <div className="card mb-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <label className="block font-semibold mb-2">Niche</label>
            <input
              type="text"
              className="input"
              placeholder="e.g., social media marketing, fitness, travel..."
              value={niche}
              onChange={(e) => setNiche(e.target.value)}
            />
          </div>
          <div>
            <label className="block font-semibold mb-2">Frequency</label>
            <select
              className="input"
              value={frequency}
              onChange={(e) => {
                setFrequency(e.target.value);
                setDays(frequencies.find(f => f.id === e.target.value).days);
              }}
            >
              {frequencies.map((f) => (
                <option key={f.id} value={f.id}>{f.label} ({f.days} days)</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block font-semibold mb-2">Duration</label>
            <select
              className="input"
              value={days}
              onChange={(e) => setDays(parseInt(e.target.value))}
            >
              {[7, 14, 21, 30].map((d) => (
                <option key={d} value={d}>{d} days</option>
              ))}
            </select>
          </div>
        </div>

        <button
          onClick={handleGenerate}
          disabled={loading || !niche.trim()}
          className="btn btn-primary w-full mt-6"
        >
          {loading ? (
            <span className="flex items-center justify-center gap-2">
              <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              Generating calendar...
            </span>
          ) : (
            <>
              <Calendar size={20} />
              Generate Content Calendar
            </>
          )}
        </button>
      </div>

      {calendar.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-xl font-bold">{niche}</h3>
              <p className="text-secondary">Content Calendar ({calendar.length} days)</p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={handleCopy}
                className="btn btn-sm btn-secondary"
              >
                <Copy size={16} />
                Copy
              </button>
              <button
                onClick={handleExport}
                className="btn btn-sm btn-primary"
              >
                <Download size={16} />
                Export
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-gray-200">
                  <th className="text-left py-3 px-4 font-bold">Date</th>
                  <th className="text-left py-3 px-4 font-bold">Format</th>
                  <th className="text-left py-3 px-4 font-bold">Theme</th>
                  <th className="text-left py-3 px-4 font-bold">Goal</th>
                  <th className="text-left py-3 px-4 font-bold">Action</th>
                </tr>
              </thead>
              <tbody>
                {calendar.map((item, index) => (
                  <tr
                    key={index}
                    className="border-b border-gray-100 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                  >
                    <td className="py-3 px-4">
                      <div className="font-semibold">{item.date}</div>
                      <div className="text-sm text-secondary">{item.dateFull}</div>
                    </td>
                    <td className="py-3 px-4">
                      <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm font-semibold">
                        {item.format}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <div className="text-sm font-medium">{item.theme}</div>
                    </td>
                    <td className="py-3 px-4">
                      <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                        item.engagementGoal === 'High' ? 'bg-green-100 text-green-700' :
                        item.engagementGoal === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
                        'bg-blue-100 text-blue-700'
                      }`}>
                        {item.engagementGoal}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <button className="text-blue-600 hover:text-blue-800">
                        <FileText size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {loading && (
        <div className="space-y-4">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="card">
              <div className="flex items-center gap-4">
                <div className="skeleton h-12 w-24 rounded-lg"></div>
                <div className="skeleton h-12 w-24 rounded-lg"></div>
                <div className="skeleton h-12 w-32 rounded-lg"></div>
                <div className="skeleton h-12 w-20 rounded-lg"></div>
              </div>
            </div>
          ))}
        </div>
      )}

      {!loading && calendar.length === 0 && niche && (
        <div className="text-center py-12">
          <RotateCcw size={48} className="mx-auto mb-4 text-primary" />
          <p className="text-xl text-secondary">Click "Generate Content Calendar" to create your calendar</p>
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

export default ContentPlanner;
