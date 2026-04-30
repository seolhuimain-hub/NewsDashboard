/**
 * aitimes.com 스크래퍼
 *
 * 실행: npm run scrape
 * 결과: src/data/tech-news.json
 *
 * 필수 환경변수: ANTHROPIC_API_KEY (.env.local)
 */

import { parse } from 'node-html-parser';
import OpenAI from 'openai';
import { writeFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import dotenv from 'dotenv';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..');

// .env.local 우선, 없으면 .env
dotenv.config({ path: join(ROOT, '.env.local') });
dotenv.config({ path: join(ROOT, '.env') });

// ── 설정 ─────────────────────────────────────────────────────────────────────

const MAX_ARTICLES = 9;   // 대시보드에 표시할 기사 수
const DELAY_MS = 1200;    // 서버 부하 방지 요청 간격 (ms)

// Most Popular 기사 목록을 가져올 홈페이지 URL
const HOMEPAGE_URL = 'https://www.aitimes.com/';

const FETCH_HEADERS = {
  'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
  'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
  'Accept-Language': 'ko-KR,ko;q=0.9,en;q=0.8',
};

// ── 유틸 ─────────────────────────────────────────────────────────────────────

function sleep(ms) {
  return new Promise(r => setTimeout(r, ms));
}

async function fetchHtml(url) {
  const res = await fetch(url, { headers: FETCH_HEADERS });
  if (!res.ok) throw new Error(`HTTP ${res.status}: ${url}`);
  return res.text();
}

/**
 * "04-21 18:00" → "2026년 4월 21일"
 * "2026.04.21" → "2026년 4월 21일"
 */
function formatDate(raw) {
  if (!raw) return '';

  // "2026.04.21" 형식
  const dotMatch = raw.match(/(\d{4})\.(\d{2})\.(\d{2})/);
  if (dotMatch) {
    const [, year, month, day] = dotMatch;
    return `${year}년 ${parseInt(month)}월 ${parseInt(day)}일`;
  }

  // "04-21 18:00" 형식 → 현재 연도 사용
  const shortMatch = raw.match(/(\d{2})-(\d{2})/);
  if (shortMatch) {
    const [, month, day] = shortMatch;
    const year = new Date().getFullYear();
    return `${year}년 ${parseInt(month)}월 ${parseInt(day)}일`;
  }

  return raw.trim();
}

/** 본문 글자 수 기준 읽기 시간 추정 */
function estimateReadTime(text) {
  const chars = text.replace(/\s+/g, '').length;
  const minutes = Math.max(1, Math.ceil(chars / 400)); // 한국어: 분당 ~400자
  return `${minutes}분 읽기`;
}

/** 이미지 URL을 절대 경로로 변환 */
function resolveImageUrl(src) {
  if (!src) return '';
  if (src.startsWith('http')) return src;
  if (src.startsWith('//')) return `https:${src}`;
  return `https://www.aitimes.com${src}`;
}

// ── 스크래핑 ──────────────────────────────────────────────────────────────────

/**
 * 홈페이지 Most Popular 섹션에서 기사 URL·제목 추출
 * @returns {{ url, title }[]}
 */
async function scrapeMostPopular() {
  const html = await fetchHtml(HOMEPAGE_URL);
  const root = parse(html);

  const found = [];

  // "Most Popular" 텍스트를 포함한 컨테이너를 찾고,
  // 그 안의 articleView 링크를 모두 수집
  const allLinks = root.querySelectorAll('a[href*="articleView"]');

  // 전체 HTML에서 "Most Popular" 이후 ~ 다음 섹션 사이의 링크만 선별
  const html_lower = html;
  const popularStart = html_lower.indexOf('Most Popular');
  if (popularStart === -1) {
    // fallback: 홈페이지 상단 featured 기사 사용
    for (const link of allLinks.slice(0, MAX_ARTICLES)) {
      const href = link.getAttribute('href') || '';
      const title = link.textContent.trim();
      if (!href || !title || title.length < 5) continue;
      const url = new URL(href, 'https://www.aitimes.com').href;
      found.push({ url, title });
    }
    return found;
  }

  // Most Popular 섹션 이후 HTML만 파싱
  const popularHtml = html.slice(popularStart);
  const popularRoot = parse(popularHtml);
  const popularLinks = popularRoot.querySelectorAll('a[href*="articleView"]');

  for (const link of popularLinks) {
    if (found.length >= MAX_ARTICLES) break;
    const href = link.getAttribute('href') || '';
    const title = link.textContent.trim();
    if (!href || !title || title.length < 5) continue;
    const url = new URL(href, 'https://www.aitimes.com').href;
    // 중복 제거
    if (found.some(f => f.url === url)) continue;
    found.push({ url, title });
  }

  return found;
}

/**
 * 개별 기사 페이지에서 본문·저자·날짜 추출
 * @returns {{ content, author, date }}
 */
async function scrapeArticleContent(articleUrl) {
  const html = await fetchHtml(articleUrl);
  const root = parse(html);

  // 대표 이미지: og:image 메타태그 우선, 없으면 본문 첫 번째 img
  const ogImage = root.querySelector('meta[property="og:image"]')?.getAttribute('content') || '';
  const firstImg = root.querySelector('#article-view-content-div img, .article-view-content img')
    ?.getAttribute('src') || '';
  const imageUrl = resolveImageUrl(ogImage || firstImg);

  // 본문 컨테이너 (AtoZ CMS 표준 선택자 + 대안)
  const bodyEl =
    root.querySelector('#article-view-content-div') ||
    root.querySelector('.article-view-content') ||
    root.querySelector('#articleBody') ||
    root.querySelector('.articleBody');

  const content = bodyEl
    ? bodyEl.textContent.replace(/\s+/g, ' ').trim()
    : '';

  // 저자: "홍길동 기자" 패턴
  const bylineEl =
    root.querySelector('.byline') ||
    root.querySelector('.reporter') ||
    root.querySelector('#reporter-info');
  const authorText = bylineEl?.textContent || '';
  const authorMatch = authorText.match(/([가-힣]{2,4}\s*기자)/);
  const author = authorMatch ? authorMatch[1] : '';

  // 날짜: "입력 2026.04.21" 패턴
  const inputText = root.text;
  const dateMatch = inputText.match(/입력\s+(\d{4}\.\d{2}\.\d{2})/);
  const date = dateMatch ? dateMatch[1] : '';

  return {
    content: content.slice(0, 4000),
    imageUrl,
    author,
    date,
  };
}

// ── AI 분석 ───────────────────────────────────────────────────────────────────

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

/**
 * GPT-4o mini로 기사 본문을 구조화된 4개 필드로 분석
 * @returns {{ core_summary, tech_impact, micro_impact, action_plan }}
 */
async function analyzeWithOpenAI(title, content) {
  const articleText = content
    ? `제목: ${title}\n\n본문: ${content}`
    : `제목: ${title}`;

  const systemPrompt = `당신은 IT 업계 전문 애널리스트입니다. 주어진 기사를 분석하여 반드시 아래 JSON 형식으로만 응답하세요. JSON 외 다른 텍스트는 절대 출력하지 마세요.

[출력 형식 - 반드시 JSON으로만 응답]
{
  "core_summary": "기사의 가장 핵심적인 기술 동향이나 비즈니스 이슈를 딱 3문장으로 요약 (주어+동사 형태의 명확한 문장)",
  "tech_impact": "이 기술/이슈가 기존 IT 산업 생태계나 시장 판도에 미치는 거시적 영향을 팩트와 수치 기반으로 1~2문장 서술",
  "micro_impact": "이 뉴스가 [개발자/IT실무자/테크 투자자 중 가장 연관성 높은 타겟 1개 명시]의 업무 방식, 기술 스택, 혹은 프로젝트 비용에 미치는 실질적 영향",
  "action_plan": "당장 또는 1개월 내에 취해야 할 실무적 행동 지침 1~2가지 (예: '새로운 API 문서 확인 및 PoC 진행', '기존 A 프레임워크에서 B로의 마이그레이션 영향도 평가', '관련 오픈소스 동향 모니터링' 등)"
}

[규칙]
1. 번역 및 언어: 원본 뉴스가 영어 등 외국어라도, 분석 결과는 반드시 자연스러운 한국어로 번역 및 요약하여 작성
2. 문체: 추상적 형용사(~혁신적인, ~뛰어난 등) 금지. 객관적 수치(%, 달러, ms)와 구체적인 기술/서비스 명칭(예: LLM, React, Vercel 등)을 정확하게 명시하여 사용
3. 어조: "~할 수 있다", "~보인다" 등 추측성 어미 절대 금지. "~하다", "~이다", "~해야 한다" 형태의 단정적이고 확신에 찬 어조 사용
4. 포맷: 마크다운 코드 블록(트리플 백틱 등) 을 포함하지 말고, 오직 '{' 로 시작해서 '}' 로 끝나는 순수 JSON 텍스트만 출력할 것`;

  const response = await openai.chat.completions.create({
    model: 'gpt-4o-mini',
    max_tokens: 512,
    response_format: { type: 'json_object' },
    messages: [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: articleText },
    ],
  });

  const raw = response.choices[0]?.message?.content?.trim() ?? '{}';
  try {
    const parsed = JSON.parse(raw);
    return {
      core_summary: parsed.core_summary ?? title,
      tech_impact: parsed.tech_impact ?? '',
      micro_impact: parsed.micro_impact ?? '',
      action_plan: parsed.action_plan ?? '',
    };
  } catch {
    return { core_summary: title, tech_impact: '', micro_impact: '', action_plan: '' };
  }
}

// ── 메인 ─────────────────────────────────────────────────────────────────────

async function main() {
  if (!process.env.OPENAI_API_KEY) {
    console.error('❌ OPENAI_API_KEY가 설정되지 않았습니다.');
    console.error('   .env.local 파일에 OPENAI_API_KEY=sk-... 를 추가하세요.');
    process.exit(1);
  }

  console.log('🔍 aitimes.com Most Popular 기사 수집 중...\n');

  // 1. 홈페이지 Most Popular 섹션에서 기사 목록 수집
  let unique = [];
  try {
    unique = await scrapeMostPopular();
    console.log(`  Most Popular: ${unique.length}개 기사 발견\n`);
  } catch (err) {
    console.error(`  ⚠ 목록 수집 실패: ${err.message} `);
    process.exit(1);
  }

  console.log(`📰 ${unique.length}개 기사 본문 수집 및 GPT 요약 시작...\n`);

  // 3. 각 기사 본문 수집 + Claude 요약
  const results = [];
  for (let i = 0; i < unique.length; i++) {
    const article = unique[i];
    const displayTitle = article.title.length > 45
      ? article.title.slice(0, 45) + '…'
      : article.title;
    process.stdout.write(`  [${i + 1}/${unique.length}] ${displayTitle} \n`);

    try {
      const { content, imageUrl, author, date } = await scrapeArticleContent(article.url);

      process.stdout.write(`         → AI 분석 중...\n`);
      const { core_summary, tech_impact, micro_impact, action_plan } = await analyzeWithOpenAI(article.title, content);

      results.push({
        id: `tc${i + 1}`,
        title: article.title,
        summary: core_summary,
        core_summary,
        tech_impact,
        micro_impact,
        action_plan,
        imageUrl,
        category: '기술',
        author: author || 'AI타임스',
        date: formatDate(date),
        readTime: estimateReadTime(content),
        url: article.url,
      });

      process.stdout.write(`         ✓ 완료\n`);
    } catch (err) {
      console.error(`         ❌ 실패: ${err.message} `);
    }

    // 서버 부하 방지
    if (i < unique.length - 1) await sleep(DELAY_MS);
  }

  // 4. JSON 저장
  const outputPath = join(ROOT, 'src', 'data', 'tech-news.json');
  writeFileSync(outputPath, JSON.stringify(results, null, 2), 'utf-8');

  console.log('\n[done] ' + results.length + ' articles saved to src/data/tech-news.json');
  console.log('[updated] ' + new Date().toLocaleString('ko-KR'));
}

main().catch(err => {
  console.error('💥 스크래퍼 오류:', err);
  process.exit(1);
});
