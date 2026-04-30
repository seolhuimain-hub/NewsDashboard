import React from 'react';
import { NewsArticle } from '@/src/types';
import { cn } from '@/src/lib/utils';

interface TechNewsCardProps {
  article: NewsArticle;
  isSaved?: boolean;
  onToggleSave?: (article: NewsArticle) => void;
  index: number;
}

const TechNewsCard: React.FC<TechNewsCardProps> = ({ article, isSaved, onToggleSave, index }) => {
  const openArticle = () => {
    if (article.url && article.url !== '#') {
      window.open(article.url, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <div
      onClick={openArticle}
      className="bg-[#1a1a1a] border border-[#262626] rounded-xl p-5 flex flex-col md:flex-row items-start gap-6 group cursor-pointer hover:border-[#404040] transition-colors duration-200"
    >
      {/* Left Image Box */}
      <div className="w-full md:w-40 h-40 rounded-2xl border border-[#262626] overflow-hidden shrink-0 relative transition-transform duration-500 group-hover:scale-105 bg-[#222]">
        <img
          src={article.imageUrl}
          alt={article.title}
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      </div>

      {/* Right Content */}
      <div className="flex flex-col flex-1 gap-2 min-w-0 w-full">
        {/* Header */}
        <div className="flex items-center justify-between mb-1">
          <div className="text-sm font-medium text-blue-400">
            {article.category} <span className="text-gray-600 mx-1">·</span> <span className="text-gray-400">{article.readTime}</span>
          </div>
        </div>

        {/* Title */}
        <h3 className="text-white text-xl font-bold leading-snug mb-2">
          {article.title}
        </h3>

        {/* Subtitle / Summary (Now 3 sentences, allowing more space) */}
        <p className="text-gray-300 text-sm leading-relaxed mb-2">
          {article.core_summary || article.summary}
        </p>

        {/* AI Analysis Fields */}
        {(article.tech_impact || article.micro_impact || article.action_plan) && (
          <div className="flex flex-col gap-3 mt-2 border-t border-[#333] pt-4">
            {article.tech_impact && (
              <div className="flex items-start gap-3">
                <span className="px-3 py-1.5 text-[11px] font-bold rounded-lg bg-blue-500/10 text-blue-400 border border-blue-500/20 shrink-0 whitespace-nowrap shadow-sm">
                  거시적 관점
                </span>
                <p className="text-sm text-gray-400 leading-relaxed pt-1">{article.tech_impact}</p>
              </div>
            )}
            {article.micro_impact && (
              <div className="flex items-start gap-3">
                <span className="px-3 py-1.5 text-[11px] font-bold rounded-lg bg-purple-500/10 text-purple-400 border border-purple-500/20 shrink-0 whitespace-nowrap shadow-sm">
                  실제 활용
                </span>
                <p className="text-sm text-gray-400 leading-relaxed pt-1">{article.micro_impact}</p>
              </div>
            )}
            {article.action_plan && (
              <div className="flex items-start gap-3">
                <span className="px-3 py-1.5 text-[11px] font-bold rounded-lg bg-green-500/10 text-green-400 border border-green-500/20 shrink-0 whitespace-nowrap shadow-sm">
                  액션 플랜
                </span>
                <p className="text-sm text-gray-400 leading-relaxed pt-1">{article.action_plan}</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default TechNewsCard;
