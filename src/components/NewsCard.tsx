import React from 'react';
import { ExternalLink, Bookmark, Zap, TrendingUp, User, ArrowRight } from 'lucide-react';
import { NewsArticle } from '@/src/types';
import { cn } from '@/src/lib/utils';

interface NewsCardProps {
  article: NewsArticle;
  isSaved?: boolean;
  onToggleSave?: (article: NewsArticle) => void;
}

const ANALYSIS_FIELDS = [
  { key: 'tech_impact',  label: '거시 영향', icon: TrendingUp, color: 'text-blue-400' },
  { key: 'micro_impact', label: '실무 영향', icon: User,        color: 'text-purple-400' },
  { key: 'action_plan',  label: '액션 플랜', icon: ArrowRight,  color: 'text-green-400' },
] as const;

const NewsCard: React.FC<NewsCardProps> = ({ article, isSaved, onToggleSave }) => {
  const isAnalyzed = !!(article.core_summary && article.tech_impact);

  const openArticle = () => {
    if (article.url && article.url !== '#') {
      window.open(article.url, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <div
      onClick={openArticle}
      className="bg-[#1a1a1a] border border-[#262626] rounded-xl overflow-hidden flex flex-col group relative cursor-pointer hover:border-[#404040] transition-colors duration-200"
    >
      {/* 썸네일 */}
      <div className="relative aspect-[16/9] overflow-hidden bg-[#222]">
        <img
          src={article.imageUrl}
          alt={article.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          referrerPolicy="no-referrer"
        />
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleSave?.(article);
          }}
          className={cn(
            "absolute top-3 right-3 p-2 rounded-lg transition-all",
            isSaved
              ? "bg-white text-black"
              : "bg-black/40 text-white backdrop-blur-md hover:bg-black/60 opacity-0 group-hover:opacity-100"
          )}
        >
          <Bookmark size={14} fill={isSaved ? "currentColor" : "none"} />
        </button>
      </div>

      <div className="p-4 flex flex-col flex-1 gap-3">
        {/* 카테고리 */}
        <div className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">
          {article.category}
        </div>

        {/* 제목 */}
        <h3 className="text-white text-sm font-semibold leading-relaxed line-clamp-2">
          {article.title}
        </h3>

        {isAnalyzed ? (
          <>
            {/* 핵심 요약 */}
            <div className="flex items-start gap-2">
              <Zap size={12} className="text-yellow-400 mt-0.5 shrink-0" />
              <p className="text-gray-200 text-xs leading-relaxed">
                {article.core_summary}
              </p>
            </div>

            {/* 분석 3개 필드 */}
            <div className="flex flex-col gap-2 border-t border-[#2a2a2a] pt-2">
              {ANALYSIS_FIELDS.map(({ key, label, icon: Icon, color }) => {
                const value = article[key];
                if (!value) return null;
                return (
                  <div key={key} className="flex items-start gap-2">
                    <div className="flex items-center gap-1 shrink-0 w-[58px]">
                      <Icon size={10} className={color} />
                      <span className={cn("text-[10px] font-semibold", color)}>{label}</span>
                    </div>
                    <p className="text-gray-400 text-[11px] leading-relaxed line-clamp-2">
                      {value}
                    </p>
                  </div>
                );
              })}
            </div>
          </>
        ) : (
          /* 구조화 필드 없는 경우 (mock 데이터) — 기존 방식 */
          <p className="text-gray-400 text-xs leading-normal line-clamp-3">
            {article.summary}
          </p>
        )}

        {/* 푸터 */}
        <div className="mt-auto flex items-center justify-between text-[10px] text-gray-500">
          <div className="flex items-center gap-2">
            <span className="font-medium text-gray-400">{article.author}</span>
            <span>•</span>
            <span>{article.readTime}</span>
          </div>
          <a
            href={article.url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="text-gray-500 hover:text-white transition-colors"
          >
            <ExternalLink size={14} />
          </a>
        </div>
      </div>
    </div>
  );
};

export default NewsCard;
