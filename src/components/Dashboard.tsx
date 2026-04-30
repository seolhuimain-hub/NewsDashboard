import { useState, useEffect } from 'react';
import { Search, Bell, RefreshCw, CloudSun } from 'lucide-react';
import NewsCard from './NewsCard';
import TechNewsCard from './TechNewsCard';
import { fetchNews } from '@/src/services/geminiService';
import { NewsArticle } from '@/src/types';

interface DashboardProps {
  activeTab: string;
}

export default function Dashboard({ activeTab }: DashboardProps) {
  const [articles, setArticles] = useState<NewsArticle[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [savedArticles, setSavedArticles] = useState<NewsArticle[]>(() => {
    const saved = localStorage.getItem('sseol-saved-news');
    return saved ? JSON.parse(saved) : [];
  });

  const loadNews = async () => {
    if (activeTab === 'saved') {
      setArticles(savedArticles);
      setLoading(false);
      return;
    }
    setLoading(true);
    const data = await fetchNews(activeTab === 'dashboard' ? 'dashboard' : activeTab);
    setArticles(data);
    setLoading(false);
  };

  useEffect(() => {
    localStorage.setItem('sseol-saved-news', JSON.stringify(savedArticles));
    if (activeTab === 'saved') {
      setArticles(savedArticles);
    }
  }, [savedArticles]);

  useEffect(() => {
    loadNews();
  }, [activeTab]);

  const toggleSave = (article: NewsArticle) => {
    setSavedArticles(prev => {
      const isAlreadySaved = prev.some(a => a.id === article.id);
      if (isAlreadySaved) {
        return prev.filter(a => a.id !== article.id);
      }
      return [...prev, article];
    });
  };

  const filteredArticles = articles.filter(a => 
    a.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    a.summary.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getTitle = (id: string) => {
    const titles: Record<string, string> = {
      'dashboard': '종합 브리핑',
      'saved': '저장된 뉴스',
      'trending': '오늘의 화제',
      'world': '글로벌 리포트',
      'tech': '테크 트렌드',
      'business': '경제 인사이트',
      'health': '라이프 & 건강',
      'entertainment': '컬처 & 스타',
      'youtube': 'YouTube 인사이트',
    };
    return titles[id] || id;
  };

  return (
    <div className="flex-1 bg-[#121212] min-h-screen overflow-y-auto">
      {/* Top Header */}
      <header className="h-16 border-b border-[#222] bg-[#121212] flex items-center justify-between px-8 sticky top-0 z-10">
        <div className="flex items-center gap-6">
          <div className="relative w-[320px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-600" size={16} />
            <input 
              type="text" 
              placeholder="뉴스 검색..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#1a1a1a] border border-[#262626] rounded-lg py-1.5 pl-10 pr-4 text-xs text-white placeholder:text-gray-600 focus:outline-none focus:border-gray-500 transition-all"
            />
          </div>
          <div className="flex items-center gap-4 hidden lg:flex">
            <div className="text-gray-300 text-[12px] font-bold tracking-tight">
              {new Date().toLocaleDateString('ko-KR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
            </div>
            <div className="h-3 w-px bg-[#333]" />
            <div className="flex items-center gap-2 text-gray-400 text-[12px] font-medium">
              <CloudSun size={16} className="text-gray-500" />
              <span>고양시 장항동 18°C 맑음</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button className="p-2 text-gray-500 hover:text-white transition-colors">
            <Bell size={18} />
          </button>
          <div className="w-8 h-8 rounded-full bg-[#222] border border-[#333] flex items-center justify-center text-xs font-bold text-gray-400">
            S
          </div>
        </div>
      </header>

      {/* Content Section */}
      <main className="p-8 max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-white mb-1 tracking-tight">
              {getTitle(activeTab)}
            </h1>
            <p className="text-gray-500 text-xs font-medium">
              가장 중요한 뉴스를 빠르고 심플하게 전달합니다.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button 
              onClick={loadNews}
              disabled={loading}
              className="p-2 bg-[#1a1a1a] border border-[#262626] rounded-lg text-gray-500 hover:text-white disabled:opacity-50 transition-all"
            >
              <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
            </button>
          </div>
        </div>

        {/* News Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(9)].map((_, i) => (
              <div key={i} className="bg-[#1a1a1a] border border-[#262626] rounded-xl aspect-[4/5] animate-pulse" />
            ))}
          </div>
        ) : (
          <div className={activeTab === 'tech' ? "flex flex-col gap-4" : "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"}>
            {filteredArticles.map((article, idx) => (
              activeTab === 'tech' ? (
                <TechNewsCard 
                  key={article.id || `news-${idx}`}
                  article={article}
                  isSaved={savedArticles.some(a => a.id === article.id)}
                  onToggleSave={toggleSave}
                  index={idx}
                />
              ) : (
                <NewsCard 
                  key={article.id || `news-${idx}`} 
                  article={article} 
                  isSaved={savedArticles.some(a => a.id === article.id)}
                  onToggleSave={toggleSave}
                />
              )
            ))}
          </div>
        )}

        {!loading && filteredArticles.length === 0 && (
          <div className="text-center py-20">
            <p className="text-gray-500 text-sm">
              {activeTab === 'saved' ? '저장된 뉴스가 없습니다.' : '해당 검색어와 일치하는 뉴스가 없습니다.'}
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
