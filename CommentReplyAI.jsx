import { useState } from 'react';
import { Sparkles, Moon, Sun, Menu, X, Home, Layout, Calendar, Hash, Smile, MessageCircle, FileText, Briefcase, Video, Sparkles as SparklesIcon } from 'lucide-react';
import { Footer } from './Footer';

const TOOLS = [
  { id: 'generator', name: 'Post Generator', icon: SparklesIcon, route: '/generator' },
  { id: 'viral-hooks', name: 'Viral Hook Generator', icon: Layout, route: '/viral-hooks' },
  { id: 'reel-scripts', name: 'Reel Script Generator', icon: Video, route: '/reel-scripts' },
  { id: 'video-titles', name: 'Video Title Generator', icon: FileText, route: '/video-titles' },
  { id: 'youtube-desc', name: 'YouTube Description', icon: FileText, route: '/youtube-desc' },
  { id: 'hashtags', name: 'Hashtag Generator', icon: Hash, route: '/hashtags' },
  { id: 'emojis', name: 'Emoji Generator', icon: Smile, route: '/emojis' },
  { id: 'comment-reply', name: 'Comment Reply AI', icon: MessageCircle, route: '/comment-reply' },
  { id: 'content-planner', name: 'Content Planner', icon: Calendar, route: '/content-planner' },
];

function Navbar({ darkMode, setDarkMode, currentPath }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navigate = (path) => {
    window.history.pushState({}, '', path);
    window.dispatchEvent(new Event('popstate'));
    setMobileOpen(false);
    window.scrollTo(0, 0);
  };

  return (
    <nav className="navbar sticky top-0 z-50 backdrop-blur-md bg-white/90 dark:bg-gray-900/90 border-b border-gray-200 dark:border-gray-800">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-2 hover:opacity-80 transition-opacity"
        >
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-pink-500 flex items-center justify-center text-white">
            <Sparkles size={18} />
          </div>
          <span className="font-display font-bold text-xl">PostGenius AI</span>
        </button>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-6">
          <button
            onClick={() => navigate('/')}
            className={`font-medium transition-colors ${currentPath === '/' ? 'text-blue-500' : 'text-gray-700 dark:text-gray-300 hover:text-blue-500'}`}
          >
            Home
          </button>
          <div className="relative group">
            <button className="font-medium text-gray-700 dark:text-gray-300 hover:text-blue-500 transition-colors">
              Tools
            </button>
            <div className="absolute right-0 top-full pt-2 w-72 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-2xl border border-gray-200 dark:border-gray-700 p-2 max-h-96 overflow-y-auto">
                {TOOLS.map((tool) => (
                  <button
                    key={tool.id}
                    onClick={() => navigate(tool.route)}
                    className="w-full text-left px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors flex items-center gap-3"
                  >
                    <tool.icon size={16} className="text-blue-500" />
                    <span className="text-sm font-medium">{tool.name}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden p-2"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900">
          <div className="container py-4 space-y-2">
            <button
              onClick={() => navigate('/')}
              className="w-full text-left px-4 py-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 font-medium"
            >
              Home
            </button>
            {TOOLS.map((tool) => (
              <button
                key={tool.id}
                onClick={() => navigate(tool.route)}
                className="w-full text-left px-4 py-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 font-medium flex items-center gap-3"
              >
                <tool.icon size={16} className="text-blue-500" />
                {tool.name}
              </button>
            ))}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="w-full text-left px-4 py-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 font-medium flex items-center gap-3"
            >
              {darkMode ? <Sun size={16} /> : <Moon size={16} />}
              {darkMode ? 'Light Mode' : 'Dark Mode'}
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}

function Layout({ children, darkMode, setDarkMode, currentPath }) {
  return (
    <div className={`min-h-screen flex flex-col ${darkMode ? 'dark-mode' : ''}`}>
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} currentPath={currentPath} />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}

export { Layout, Navbar };