import { Sparkles, Layout, Video, FileText, Hash, Smile, MessageCircle, Calendar, ArrowRight, Zap, Shield, Target } from 'lucide-react';

function Homepage({ setActiveTool }) {
  const tools = [
    { id: 'generator', name: 'Post Generator', icon: Sparkles, description: 'Generate platform-optimized posts for FB, IG, LinkedIn', color: 'blue' },
    { id: 'viral-hooks', name: 'Viral Hook Generator', icon: Layout, description: 'Create scroll-stopping opening lines categorized by style', color: 'pink' },
    { id: 'reel-scripts', name: 'Reel Script Generator', icon: Video, description: 'Full scene-by-scene scripts with hooks and CTAs', color: 'purple' },
    { id: 'video-titles', name: 'Video Title Generator', icon: FileText, description: 'Optimized titles for higher CTR on Reels and Shorts', color: 'orange' },
    { id: 'youtube-desc', name: 'YouTube Description', icon: FileText, description: 'SEO-optimized descriptions with intro and hashtags', color: 'red' },
    { id: 'hashtags', name: 'Hashtag Generator', icon: Hash, description: 'Categorized hashtag sets with appropriate counts', color: 'green' },
    { id: 'emojis', name: 'Emoji Generator', icon: Smile, description: 'Relevant emoji combos to enhance your captions', color: 'yellow' },
    { id: 'comment-reply', name: 'Comment Reply AI', icon: MessageCircle, description: 'Smart reply variations for any comment tone', color: 'indigo' },
    { id: 'content-planner', name: 'Content Planner', icon: Calendar, description: 'Full content calendar with daily post ideas', color: 'cyan' },
  ];

  const getColorClasses = (color) => {
    const colors = {
      blue: 'from-blue-500 to-blue-600',
      pink: 'from-pink-500 to-pink-600',
      purple: 'from-purple-500 to-purple-600',
      orange: 'from-orange-500 to-orange-600',
      red: 'from-red-500 to-red-600',
      green: 'from-green-500 to-green-600',
      yellow: 'from-yellow-500 to-yellow-600',
      indigo: 'from-indigo-500 to-indigo-600',
      cyan: 'from-cyan-500 to-cyan-600',
    };
    return colors[color] || colors.blue;
  };

  return (
    <div className="space-y-24 pb-20">
      {/* Hero Section */}
      <section className="relative pt-12 pb-20 text-center">
        <div className="max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 font-semibold text-sm mb-8 animate-bounce">
            <Zap size={16} />
            <span>Next-Gen Content Creation is Here</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight leading-tight">
            Generate <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-pink-500">scroll-stopping</span> posts in one click
          </h1>
          <p className="text-xl md:text-2xl text-secondary mb-10 max-w-2xl mx-auto leading-relaxed">
            Stop staring at a blank screen. Generate platform-optimized content for Facebook, Instagram, and LinkedIn in under 3 seconds.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => setActiveTool('generator')}
              className="btn btn-primary px-10 py-4 text-lg w-full sm:w-auto group"
            >
              Start Generating Free
              <ArrowRight className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="btn btn-secondary px-10 py-4 text-lg w-full sm:w-auto">
              View All Tools
            </button>
          </div>
        </div>

        {/* Animated Icons Background */}
        <div className="absolute top-0 left-0 w-full h-full -z-10 overflow-hidden opacity-10 pointer-events-none">
          <div className="absolute top-20 left-10 animate-pulse" style={{ animationDuration: '3s' }}>
            <span className="text-9xl">📸</span>
          </div>
          <div className="absolute bottom-20 right-10 animate-pulse" style={{ animationDuration: '4s' }}>
            <span className="text-9xl">💼</span>
          </div>
          <div className="absolute top-1/2 left-1/4 animate-pulse" style={{ animationDuration: '5s' }}>
            <span className="text-9xl">📘</span>
          </div>
        </div>
      </section>

      {/* Feature Comparison */}
      <section className="container">
        <div className="card bg-gradient-to-br from-gray-50 to-white dark:from-gray-900 dark:to-gray-800 border-2 border-blue-100 dark:border-blue-900/30">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">PostGenius vs Generic AI</h2>
            <p className="text-secondary">Designed specifically for social media excellence.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="flex flex-col items-center text-center gap-4 p-6">
              <div className="w-16 h-16 rounded-2xl bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600">
                <Zap size={32} />
              </div>
              <h3 className="text-xl font-bold">10x Faster</h3>
              <p className="text-secondary">No complex prompting needed. Just paste your topic and click generate.</p>
            </div>
            <div className="flex flex-col items-center text-center gap-4 p-6">
              <div className="w-16 h-16 rounded-2xl bg-pink-100 dark:bg-pink-900/30 flex items-center justify-center text-pink-600">
                <Target size={32} />
              </div>
              <h3 className="text-xl font-bold">Platform Aware</h3>
              <p className="text-secondary">Automatically adjusts tone, format, and hashtags for each specific platform.</p>
            </div>
            <div className="flex flex-col items-center text-center gap-4 p-6">
              <div className="w-16 h-16 rounded-2xl bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center text-purple-600">
                <Shield size={32} />
              </div>
              <h3 className="text-xl font-bold">Brand Safe</h3>
              <p className="text-secondary">Built-in guardrails ensure your content remains professional and on-brand.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Tools Grid */}
      <section id="tools" className="container scroll-mt-24">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Powerful Content Suite</h2>
          <p className="text-xl text-secondary">Every tool you need to dominate social media, in one place.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tools.map((tool, index) => (
            <div
              key={tool.id}
              onClick={() => setActiveTool(tool.id)}
              className="card group cursor-pointer hover:border-blue-500 transition-all transform hover:-translate-y-2 fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className={`w-14 h-14 rounded-xl mb-6 flex items-center justify-center bg-gradient-to-br ${getColorClasses(tool.color)} text-white shadow-lg`}>
                <tool.icon size={28} />
              </div>
              <h3 className="text-xl font-bold mb-3 group-hover:text-blue-500 transition-colors">{tool.name}</h3>
              <p className="text-secondary mb-6">{tool.description}</p>
              <div className="flex items-center text-blue-500 font-semibold group-hover:gap-2 transition-all">
                Try Tool <ArrowRight size={18} />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-slate-900 text-white py-24 rounded-[3rem] overflow-hidden relative">
        <div className="container relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-bold mb-4">Content Creation Simplified</h2>
            <p className="text-gray-400">Zero friction from idea to post.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-12 relative">
            {/* Connection Line */}
            <div className="hidden md:block absolute top-1/4 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-blue-500/30 to-transparent -z-0"></div>

            <div className="text-center relative">
              <div className="w-16 h-16 rounded-full bg-blue-600 flex items-center justify-center text-2xl font-bold mx-auto mb-6 shadow-xl shadow-blue-900/20">1</div>
              <h3 className="text-xl font-bold mb-3">Paste Your Topic</h3>
              <p className="text-gray-400">Enter a simple idea, news link, or topic you want to post about.</p>
            </div>
            <div className="text-center relative">
              <div className="w-16 h-16 rounded-full bg-pink-600 flex items-center justify-center text-2xl font-bold mx-auto mb-6 shadow-xl shadow-pink-900/20">2</div>
              <h3 className="text-xl font-bold mb-3">Pick Platforms</h3>
              <p className="text-gray-400">Select FB, IG, or LinkedIn. Or all three at once.</p>
            </div>
            <div className="text-center relative">
              <div className="w-16 h-16 rounded-full bg-purple-600 flex items-center justify-center text-2xl font-bold mx-auto mb-6 shadow-xl shadow-purple-900/20">3</div>
              <h3 className="text-xl font-bold mb-3">Click & Copy</h3>
              <p className="text-gray-400">Get 3 optimized variations per platform. Ready to post.</p>
            </div>
          </div>
        </div>
        {/* Subtle Gradient Glow */}
        <div className="absolute -bottom-1/2 -left-1/4 w-full h-full bg-blue-600/10 blur-[120px] rounded-full"></div>
        <div className="absolute -top-1/2 -right-1/4 w-full h-full bg-pink-600/10 blur-[120px] rounded-full"></div>
      </section>

      {/* CTA Footer Section */}
      <section className="text-center py-20">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-4xl font-bold mb-6">Ready to stop wasting time?</h2>
          <p className="text-xl text-secondary mb-10">Join thousands of creators using PostGenius to scale their social media presence.</p>
          <button
            onClick={() => setActiveTool('generator')}
            className="btn btn-primary px-12 py-5 text-xl shadow-2xl shadow-blue-500/20"
          >
            Get Started Free
          </button>
        </div>
      </section>
    </div>
  );
}

export default Homepage;
