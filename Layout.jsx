import { useState, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { Layout } from './components/Layout';

// Pages
import Homepage from './pages/Homepage';
import Generator from './pages/Generator';
import ViralHookGenerator from './pages/ViralHookGenerator';
import ReelScriptGenerator from './pages/ReelScriptGenerator';
import VideoTitleGenerator from './pages/VideoTitleGenerator';
import YouTubeDescriptionGenerator from './pages/YouTubeDescriptionGenerator';
import HashtagGenerator from './pages/HashtagGenerator';
import EmojiGenerator from './pages/EmojiGenerator';
import CommentReplyAI from './pages/CommentReplyAI';
import ContentPlanner from './pages/ContentPlanner';

// Legal Pages
import AboutUs from './pages/legal/AboutUs';
import PrivacyPolicy from './pages/legal/PrivacyPolicy';
import Disclaimer from './pages/legal/Disclaimer';
import TermsConditions from './pages/legal/TermsConditions';
import ContactUs from './pages/legal/ContactUs';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function App() {
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('postgenius-dark-mode');
    return saved ? JSON.parse(saved) : false;
  });
  const location = useLocation();

  useEffect(() => {
    localStorage.setItem('postgenius-dark-mode', JSON.stringify(darkMode));
    if (darkMode) {
      document.documentElement.classList.add('dark-mode');
    } else {
      document.documentElement.classList.remove('dark-mode');
    }
  }, [darkMode]);

  return (
    <>
      <ScrollToTop />
      <Layout darkMode={darkMode} setDarkMode={setDarkMode} currentPath={location.pathname}>
        <Routes>
          <Route path="/" element={<Homepage />} />
          <Route path="/generator" element={<Generator />} />
          <Route path="/viral-hooks" element={<ViralHookGenerator />} />
          <Route path="/reel-scripts" element={<ReelScriptGenerator />} />
          <Route path="/video-titles" element={<VideoTitleGenerator />} />
          <Route path="/youtube-desc" element={<YouTubeDescriptionGenerator />} />
          <Route path="/hashtags" element={<HashtagGenerator />} />
          <Route path="/emojis" element={<EmojiGenerator />} />
          <Route path="/comment-reply" element={<CommentReplyAI />} />
          <Route path="/content-planner" element={<ContentPlanner />} />

          {/* Legal Pages */}
          <Route path="/about" element={<AboutUs />} />
          <Route path="/contact" element={<ContactUs />} />
          <Route path="/privacy" element={<PrivacyPolicy />} />
          <Route path="/disclaimer" element={<Disclaimer />} />
          <Route path="/terms" element={<TermsConditions />} />

          <Route path="*" element={<Homepage />} />
        </Routes>
      </Layout>
    </>
  );
}

export default App;