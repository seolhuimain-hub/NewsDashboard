export interface NewsArticle {
  id: string;
  title: string;
  summary: string;
  imageUrl: string;
  category: string;
  author: string;
  date: string;
  readTime: string;
  url: string;
  // AI 분석 구조화 필드 (scrape 시 생성)
  core_summary?: string;
  tech_impact?: string;
  micro_impact?: string;
  action_plan?: string;
}

export interface NavItem {
  id: string;
  label: string;
  icon: string;
}
