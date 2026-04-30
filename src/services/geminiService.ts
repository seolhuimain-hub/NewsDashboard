import { NewsArticle } from "@/src/types";
import scrapedTechNews from "@/src/data/tech-news.json";
import youtubeSummaries from "@/src/data/youtube-summaries.json";

// ─── MOCK MODE ────────────────────────────────────────────────────────────────
// API 키 없이 디자인 확인용 목업 데이터를 사용합니다.
// 실제 API 연동 시 MOCK_MODE를 false로 변경하세요.
const MOCK_MODE = true;

// 스크래핑된 실제 기사 데이터 (npm run scrape 로 갱신)
const LIVE_TECH_NEWS: NewsArticle[] = scrapedTechNews as NewsArticle[];
const YOUTUBE_SUMMARIES: NewsArticle[] = youtubeSummaries as NewsArticle[];

const TODAY = "2026년 4월 21일";

const MOCK_DATA: Record<string, NewsArticle[]> = {
  dashboard: [
    { id: "d1", title: "AI가 바꾸는 일상: 2026년 상반기 기술 결산", summary: "올해 상반기 인공지능 기술이 의료·교육·금융 전반에 걸쳐 큰 변화를 가져왔다. 전문가들은 하반기엔 더욱 빠른 변화가 예상된다고 입을 모은다.", imageUrl: "https://picsum.photos/seed/ai-daily/600/400", category: "종합", author: "김민준 기자", date: TODAY, readTime: "4분 읽기", url: "#" },
    { id: "d2", title: "반도체 슈퍼사이클 재점화… 삼성·SK, 수주 기록 경신", summary: "글로벌 AI 데이터센터 수요 폭증으로 메모리 반도체 시장이 사상 최대 수주를 기록했다. 국내 양대 반도체 기업의 주가도 연중 최고치를 돌파했다.", imageUrl: "https://picsum.photos/seed/semiconductor/600/400", category: "경제", author: "이서연 기자", date: TODAY, readTime: "3분 읽기", url: "#" },
    { id: "d3", title: "한국 첫 달 탐사선, 궤도 진입 성공", summary: "국내 독자 기술로 개발된 달 탐사선 '누리호-L'이 달 궤도 진입에 성공했다. 항공우주연구원은 내년 착륙 임무를 목표로 추가 검증을 이어갈 예정이다.", imageUrl: "https://picsum.photos/seed/space-korea/600/400", category: "과학", author: "박지훈 기자", date: TODAY, readTime: "5분 읽기", url: "#" },
    { id: "d4", title: "서울 집값, 강남 3구 중심 다시 상승세", summary: "규제 완화와 금리 인하 기대감이 맞물리며 강남·서초·송파 아파트 거래량이 전월 대비 32% 증가했다. 전문가들은 추세 지속 여부에 신중한 입장이다.", imageUrl: "https://picsum.photos/seed/seoul-apt/600/400", category: "부동산", author: "최현우 기자", date: TODAY, readTime: "3분 읽기", url: "#" },
    { id: "d5", title: "글로벌 기후협약 긴급 회의… 한국 탄소중립 2045 선언", summary: "제네바에서 열린 긴급 기후정상회의에서 한국이 탄소중립 목표를 기존 2050년에서 2045년으로 앞당기겠다고 공식 선언했다.", imageUrl: "https://picsum.photos/seed/climate/600/400", category: "환경", author: "정수아 기자", date: TODAY, readTime: "4분 읽기", url: "#" },
    { id: "d6", title: "K-콘텐츠, 넷플릭스 글로벌 1위 3주 연속 달성", summary: "한국 오리지널 드라마가 넷플릭스 전 세계 시청 순위 1위를 3주 연속 지키며 한류 열풍을 이어가고 있다. 제작사 주가도 덩달아 강세를 보였다.", imageUrl: "https://picsum.photos/seed/kdrama/600/400", category: "연예", author: "한소영 기자", date: TODAY, readTime: "2분 읽기", url: "#" },
    { id: "d7", title: "의료 AI 오진율 인간 의사 수준 하회… 의료계 갑론을박", summary: "국내 의료 AI 스타트업이 발표한 논문에 따르면 자사 모델의 폐암 진단 오진율이 전문의 평균보다 낮은 것으로 나타났다. 의료계는 제도 정비를 촉구하고 있다.", imageUrl: "https://picsum.photos/seed/medical-ai/600/400", category: "건강", author: "오지은 기자", date: TODAY, readTime: "5분 읽기", url: "#" },
    { id: "d8", title: "코스피 2,900선 재돌파… 외국인 순매수 전환", summary: "외국인 투자자가 10거래일 만에 순매수로 전환하며 코스피가 2,900선을 다시 넘어섰다. 반도체·배터리 업종이 지수 상승을 이끌었다.", imageUrl: "https://picsum.photos/seed/stock-kr/600/400", category: "경제", author: "윤태호 기자", date: TODAY, readTime: "3분 읽기", url: "#" },
    { id: "d9", title: "교육부, 2027년부터 AI 리터러시 필수 교과 도입", summary: "교육부가 초·중·고 전 학년에 AI 리터러시 과목을 정규 교과로 편성한다고 밝혔다. 교육계는 교사 재교육 인프라 부족을 우려하고 있다.", imageUrl: "https://picsum.photos/seed/edu-ai/600/400", category: "교육", author: "강나현 기자", date: TODAY, readTime: "4분 읽기", url: "#" },
  ],
  trending: [
    { id: "t1", title: "[속보] 카카오, 자체 LLM '카나' 공개… GPT-4o에 도전장", summary: "카카오가 자체 개발한 초거대 언어모델 '카나(KANA)'를 공개하며 국내 AI 시장 경쟁이 본격화됐다. 한국어 특화 성능에서 해외 모델을 앞선다는 평가다.", imageUrl: "https://picsum.photos/seed/kakao-llm/600/400", category: "인기", author: "이민석 기자", date: TODAY, readTime: "4분 읽기", url: "#" },
    { id: "t2", title: "전기차 화재 보험료 40% 인상 예고… 소비자 반발", summary: "주요 손보사들이 전기차 화재 위험을 이유로 보험료를 대폭 올릴 계획이라고 밝혀 소비자 단체가 강하게 반발하고 있다.", imageUrl: "https://picsum.photos/seed/ev-fire/600/400", category: "인기", author: "박민지 기자", date: TODAY, readTime: "3분 읽기", url: "#" },
    { id: "t3", title: "BTS 진, 전역 후 첫 솔로 앨범 발매… 글로벌 차트 석권", summary: "BTS 멤버 진이 군 전역 후 발매한 솔로 앨범이 스포티파이·애플뮤직 글로벌 차트 1위를 동시 달성했다.", imageUrl: "https://picsum.photos/seed/bts-jin/600/400", category: "연예", author: "김하늘 기자", date: TODAY, readTime: "2분 읽기", url: "#" },
    { id: "t4", title: "치킨 한 마리 평균 2만 5천원… 외식 물가 상승 현실화", summary: "주요 치킨 프랜차이즈의 메뉴 가격이 줄줄이 인상되며 외식 물가 부담이 커지고 있다. 소비자들은 자취 요리로 눈을 돌리고 있다는 분석이 나왔다.", imageUrl: "https://picsum.photos/seed/chicken-price/600/400", category: "생활", author: "조현빈 기자", date: TODAY, readTime: "3분 읽기", url: "#" },
    { id: "t5", title: "손흥민, 프리미어리그 시즌 15골… 개인 최다 기록 경신", summary: "토트넘의 손흥민이 이번 시즌 EPL 15번째 골을 넣으며 자신의 프리미어리그 개인 최다 득점 기록을 갈아치웠다.", imageUrl: "https://picsum.photos/seed/son-heung/600/400", category: "스포츠", author: "류성민 기자", date: TODAY, readTime: "2분 읽기", url: "#" },
    { id: "t6", title: "제주도 한 달 살기 인기 폭발… 관련 플랫폼 가입자 3배 증가", summary: "'워케이션' 트렌드와 맞물려 제주도 장기 체류를 지원하는 플랫폼 서비스 가입자 수가 6개월 만에 3배 급증했다.", imageUrl: "https://picsum.photos/seed/jeju-trip/600/400", category: "라이프", author: "신예린 기자", date: TODAY, readTime: "3분 읽기", url: "#" },
    { id: "t7", title: "대형마트 주말 자율 영업 허용 추진… 전통시장 반발", summary: "정부가 대형마트 의무휴업 규제를 완화하는 방안을 검토 중인 것으로 알려지면서 전통시장 상인들이 강하게 반대하고 있다.", imageUrl: "https://picsum.photos/seed/mart-open/600/400", category: "사회", author: "문서준 기자", date: TODAY, readTime: "4분 읽기", url: "#" },
    { id: "t8", title: "유튜브 쇼츠, 광고 수익 배분 정책 대폭 개선", summary: "유튜브가 쇼츠 크리에이터에 대한 광고 수익 배분율을 기존 45%에서 60%로 상향 조정한다고 발표해 크리에이터 업계가 들썩이고 있다.", imageUrl: "https://picsum.photos/seed/youtube-shorts/600/400", category: "테크", author: "임지수 기자", date: TODAY, readTime: "3분 읽기", url: "#" },
    { id: "t9", title: "강남 성형외과 외국인 환자 하루 1,000명 돌파", summary: "의료 관광 플랫폼 통계에 따르면 강남 성형외과 방문 외국인 환자 수가 지난달 처음으로 하루 평균 1,000명을 넘어섰다.", imageUrl: "https://picsum.photos/seed/meditour/600/400", category: "사회", author: "황수민 기자", date: TODAY, readTime: "3분 읽기", url: "#" },
  ],
  world: [
    { id: "w1", title: "미·중 AI 패권 경쟁 격화… 칩 수출 규제 추가 확대", summary: "미국 상무부가 중국향 AI 반도체 수출 제한 품목을 추가 확대한다고 발표했다. 이에 중국은 희토류 수출 통제로 맞대응할 것이라 경고했다.", imageUrl: "https://picsum.photos/seed/us-china/600/400", category: "국제", author: "김태양 기자", date: TODAY, readTime: "5분 읽기", url: "#" },
    { id: "w2", title: "우크라이나 평화협상 재개… 유럽 3국 중재 나서", summary: "독일·프랑스·폴란드가 공동 중재자로 나서며 우크라이나 평화협상이 2년여 만에 공식 재개됐다. 양측은 휴전선 획정을 최우선 의제로 논의할 예정이다.", imageUrl: "https://picsum.photos/seed/ukraine-peace/600/400", category: "국제", author: "이수빈 기자", date: TODAY, readTime: "5분 읽기", url: "#" },
    { id: "w3", title: "일본 AI 규제법 시행… 아시아 첫 AI 기본법 발효", summary: "일본이 아시아 최초의 포괄적 AI 기본법을 시행하기 시작했다. 법안은 고위험 AI 시스템에 대한 인증 의무화와 피해 구제 절차를 핵심으로 담고 있다.", imageUrl: "https://picsum.photos/seed/japan-ai-law/600/400", category: "국제", author: "박준혁 기자", date: TODAY, readTime: "4분 읽기", url: "#" },
    { id: "w4", title: "인도 경제 규모 일본 추월… 세계 3위 등극 초읽기", summary: "IMF 최신 보고서에 따르면 인도의 GDP가 처음으로 일본을 앞질러 세계 4위에 올랐으며, 이르면 2028년 3위 달성이 가능하다고 전망했다.", imageUrl: "https://picsum.photos/seed/india-economy/600/400", category: "국제", author: "최재원 기자", date: TODAY, readTime: "4분 읽기", url: "#" },
    { id: "w5", title: "아마존강 가뭄 역대 최악… 브라질 비상사태 선포", summary: "아마존강 수위가 관측 사상 최저 수준으로 떨어지면서 브라질 정부가 북부 9개 주에 자연재해 비상사태를 선포했다.", imageUrl: "https://picsum.photos/seed/amazon-drought/600/400", category: "환경", author: "정다은 기자", date: TODAY, readTime: "4분 읽기", url: "#" },
    { id: "w6", title: "EU, 빅테크 게이트키퍼 규제 첫 과징금… 메타에 12억 유로", summary: "유럽연합이 디지털시장법(DMA) 위반을 이유로 메타에 역대 최대 규모인 12억 유로의 과징금을 부과했다.", imageUrl: "https://picsum.photos/seed/eu-meta/600/400", category: "국제", author: "한동훈 기자", date: TODAY, readTime: "3분 읽기", url: "#" },
    { id: "w7", title: "사우디, 2034년 월드컵 개최지 확정… 최대 규모 경기장 건설 착수", summary: "사우디아라비아가 2034년 FIFA 월드컵 개최지로 최종 확정되며 수도 리야드에 15만 석 규모의 신규 경기장 건설에 착수했다.", imageUrl: "https://picsum.photos/seed/saudi-worldcup/600/400", category: "스포츠", author: "오승준 기자", date: TODAY, readTime: "3분 읽기", url: "#" },
    { id: "w8", title: "오픈AI, 아시아 첫 데이터센터 한국 설립 검토", summary: "샘 올트먼 오픈AI CEO가 방한 중 한국 정부와 아시아 최초 데이터센터 설립 협약 가능성을 논의한 것으로 알려졌다.", imageUrl: "https://picsum.photos/seed/openai-korea/600/400", category: "테크", author: "배수진 기자", date: TODAY, readTime: "4분 읽기", url: "#" },
    { id: "w9", title: "대만 반도체 기업 TSMC, 독일 공장 가동 개시", summary: "TSMC 드레스덴 공장이 첫 번째 시험 웨이퍼 생산에 성공하며 유럽 반도체 공급망 다변화의 새 장이 열렸다.", imageUrl: "https://picsum.photos/seed/tsmc-europe/600/400", category: "국제", author: "강준혁 기자", date: TODAY, readTime: "4분 읽기", url: "#" },
  ],
  tech: [
    { id: "tc1", title: "구글 '제미나이 3 울트라' 공개… 추론·코딩 벤치마크 싹쓸이", summary: "구글 딥마인드가 차세대 AI 모델 '제미나이 3 울트라'를 공개했다. MMLU·HumanEval 등 주요 벤치마크에서 GPT-5를 제치고 1위를 기록했다고 밝혔다.", imageUrl: "https://picsum.photos/seed/gemini3/600/400", category: "기술", author: "이준영 기자", date: TODAY, readTime: "5분 읽기", url: "#" },
    { id: "tc2", title: "애플, 2027년 폴더블 아이폰 출시 확정 보도", summary: "블룸버그 마크 거먼이 애플이 폴더블 아이폰 양산을 위해 삼성디스플레이와 패널 공급 계약을 체결했다고 단독 보도했다.", imageUrl: "https://picsum.photos/seed/foldable-iphone/600/400", category: "기술", author: "김성훈 기자", date: TODAY, readTime: "3분 읽기", url: "#" },
    { id: "tc3", title: "국내 스타트업, 배터리 충전 시간 5분으로 단축 소재 개발", summary: "KAIST 스핀오프 스타트업 '애너지'가 충전 속도를 기존 대비 10배 이상 향상시킨 나노 복합 양극재 개발에 성공했다고 발표했다.", imageUrl: "https://picsum.photos/seed/battery-startup/600/400", category: "기술", author: "박소현 기자", date: TODAY, readTime: "4분 읽기", url: "#" },
    { id: "tc4", title: "엔비디아 블랙웰 울트라 GPU 품귀 심화… 대기 기간 6개월", summary: "AI 데이터센터 수요가 공급을 크게 앞지르면서 엔비디아의 최신 GPU 블랙웰 울트라의 납기 대기 기간이 최장 6개월로 늘어났다.", imageUrl: "https://picsum.photos/seed/nvidia-gpu/600/400", category: "기술", author: "최동욱 기자", date: TODAY, readTime: "3분 읽기", url: "#" },
    { id: "tc5", title: "MS, 코파일럿 에이전트 기업용 월 99달러에 출시", summary: "마이크로소프트가 업무 자동화 AI 에이전트 '코파일럿 에이전트'의 기업용 플랜을 월 99달러로 공식 출시하며 엔터프라이즈 AI 시장 공략에 나섰다.", imageUrl: "https://picsum.photos/seed/copilot-agent/600/400", category: "기술", author: "황민호 기자", date: TODAY, readTime: "3분 읽기", url: "#" },
    { id: "tc6", title: "로봇 택시 웨이모, 서울 시범 운행 허가 신청", summary: "구글 자회사 웨이모가 서울시 자율주행 시범 구역 내에서 유상 로보택시 서비스를 운행하기 위한 허가를 국토교통부에 신청했다.", imageUrl: "https://picsum.photos/seed/waymo-seoul/600/400", category: "기술", author: "정민서 기자", date: TODAY, readTime: "4분 읽기", url: "#" },
    { id: "tc7", title: "메타 AR 안경 '오리온 2', 하반기 일반 출시 예정", summary: "메타가 지난해 개발자 버전으로 공개했던 AR 안경 '오리온 2'를 올해 하반기 499달러에 일반 소비자에게 판매할 계획이라고 밝혔다.", imageUrl: "https://picsum.photos/seed/meta-ar/600/400", category: "기술", author: "신지호 기자", date: TODAY, readTime: "3분 읽기", url: "#" },
    { id: "tc8", title: "국내 양자 컴퓨팅 기업, 1,000큐비트 프로세서 공개", summary: "한국 양자 컴퓨팅 스타트업 '퀀텀코리아'가 1,000큐비트 초전도 양자 프로세서를 개발에 성공하며 세계 3위 수준의 기술력을 입증했다.", imageUrl: "https://picsum.photos/seed/quantum-kr/600/400", category: "기술", author: "류지훈 기자", date: TODAY, readTime: "5분 읽기", url: "#" },
    { id: "tc9", title: "애플 인텔리전스 한국어 정식 지원 시작", summary: "애플이 iOS 18.5 업데이트를 통해 한국어 AI 기능 '애플 인텔리전스'를 국내 아이폰 사용자에게 정식 제공하기 시작했다.", imageUrl: "https://picsum.photos/seed/apple-intel-kr/600/400", category: "기술", author: "오민준 기자", date: TODAY, readTime: "3분 읽기", url: "#" },
  ],
  business: [
    { id: "b1", title: "한국 수출, 5개월 연속 성장… 반도체·자동차 쌍끌이", summary: "산업통상자원부 발표에 따르면 4월 수출이 전년 대비 12% 증가하며 5개월 연속 플러스 성장을 기록했다. 반도체와 자동차가 핵심 동력이었다.", imageUrl: "https://picsum.photos/seed/export-korea/600/400", category: "경제", author: "김정우 기자", date: TODAY, readTime: "4분 읽기", url: "#" },
    { id: "b2", title: "카카오뱅크, 기업 대출 시장 진출 선언", summary: "카카오뱅크가 중소기업 대출 시장에 공식 진출한다고 선언했다. 연내 200개 기업 고객 확보를 목표로 AI 기반 신용평가 모델을 도입할 예정이다.", imageUrl: "https://picsum.photos/seed/kakaobank/600/400", category: "경제", author: "이하윤 기자", date: TODAY, readTime: "3분 읽기", url: "#" },
    { id: "b3", title: "현대차, 로보틱스 자회사 분사… 기업가치 10조 목표", summary: "현대자동차그룹이 로보틱스 사업부를 독립 법인으로 분사하며 2027년까지 기업가치 10조 원을 달성하겠다는 계획을 발표했다.", imageUrl: "https://picsum.photos/seed/hyundai-robotics/600/400", category: "경제", author: "박성민 기자", date: TODAY, readTime: "4분 읽기", url: "#" },
    { id: "b4", title: "2026 한국 경제성장률 전망 3.1%로 상향… IMF 발표", summary: "IMF가 한국의 올해 경제성장률 전망치를 기존 2.7%에서 3.1%로 상향 조정했다. 반도체 수출 호조와 내수 회복이 주요 요인으로 꼽혔다.", imageUrl: "https://picsum.photos/seed/imf-korea/600/400", category: "경제", author: "최승훈 기자", date: TODAY, readTime: "4분 읽기", url: "#" },
    { id: "b5", title: "스타벅스 코리아, 연 매출 2조 첫 돌파", summary: "스타벅스 코리아가 지난해 연 매출 2조 원을 처음으로 돌파했다고 밝혔다. 드라이브스루와 모바일 오더 비중이 전체 매출의 60%를 차지했다.", imageUrl: "https://picsum.photos/seed/starbucks-kr/600/400", category: "경제", author: "정나리 기자", date: TODAY, readTime: "3분 읽기", url: "#" },
    { id: "b6", title: "쿠팡, 대만·인도 동시 진출 선언… 아시아 지배력 확장", summary: "쿠팡이 올해 하반기 대만과 인도 시장에 동시 진출한다고 발표했다. 로켓배송 시스템을 현지 물류 인프라에 접목하는 방식으로 운영할 예정이다.", imageUrl: "https://picsum.photos/seed/coupang-asia/600/400", category: "경제", author: "황태연 기자", date: TODAY, readTime: "4분 읽기", url: "#" },
    { id: "b7", title: "원/달러 환율 1,280원대 안착… 달러 약세 지속", summary: "미국 연준의 금리 인하 기대와 달러 약세 흐름이 이어지며 원/달러 환율이 1,280원대에 안착했다. 수입 물가 하락 기대감도 높아지고 있다.", imageUrl: "https://picsum.photos/seed/won-dollar/600/400", category: "금융", author: "임하은 기자", date: TODAY, readTime: "3분 읽기", url: "#" },
    { id: "b8", title: "배달의민족, 요금제 개편… 정액제 도입으로 자영업자 반발", summary: "배달의민족이 수수료 체계를 정액제 중심으로 개편하면서 소규모 자영업자들 사이에서 강한 반발이 일고 있다.", imageUrl: "https://picsum.photos/seed/baemin-fee/600/400", category: "경제", author: "배준혁 기자", date: TODAY, readTime: "3분 읽기", url: "#" },
    { id: "b9", title: "LG에너지솔루션, 북미 배터리 공장 추가 증설 발표", summary: "LG에너지솔루션이 미국 인플레이션감축법(IRA) 세액공제 혜택을 활용해 오하이오·조지아 공장 생산 능력을 각각 30% 늘리기로 결정했다.", imageUrl: "https://picsum.photos/seed/lges-battery/600/400", category: "경제", author: "강은지 기자", date: TODAY, readTime: "4분 읽기", url: "#" },
  ],
  health: [
    { id: "h1", title: "국내 첫 mRNA 독감 백신 임상 3상 진입… 내년 상용화 기대", summary: "SK바이오사이언스가 개발 중인 mRNA 기반 독감 백신이 임상 3상에 진입했다. 기존 백신 대비 항체 생성률이 40% 이상 높은 것으로 확인됐다.", imageUrl: "https://picsum.photos/seed/mrna-vaccine/600/400", category: "건강", author: "이소정 기자", date: TODAY, readTime: "5분 읽기", url: "#" },
    { id: "h2", title: "스마트워치, 수면 무호흡 조기 발견 FDA 승인 획득", summary: "삼성 갤럭시 워치의 수면 무호흡 감지 기능이 미국 FDA 의료기기 승인을 받았다. 국내에서도 내달부터 관련 기능이 활성화될 예정이다.", imageUrl: "https://picsum.photos/seed/smartwatch-health/600/400", category: "건강", author: "김호준 기자", date: TODAY, readTime: "4분 읽기", url: "#" },
    { id: "h3", title: "비만 치료제 위고비, 국내 급여 적용 논의 시작", summary: "보건복지부가 글로벌 비만 치료제 '위고비(세마글루타이드)'의 건강보험 급여 적용 타당성 검토에 착수했다. 의료계는 환영하는 분위기다.", imageUrl: "https://picsum.photos/seed/wegovy-kr/600/400", category: "건강", author: "박혜진 기자", date: TODAY, readTime: "4분 읽기", url: "#" },
    { id: "h4", title: "'걷기만 해도 치매 예방'… 하루 7,000보 효과 입증 연구", summary: "서울대 의대 연구팀이 하루 7,000보 이상 걷는 60대의 알츠하이머 발병률이 그렇지 않은 그룹보다 38% 낮다는 연구 결과를 국제 학술지에 발표했다.", imageUrl: "https://picsum.photos/seed/walking-health/600/400", category: "건강", author: "최은아 기자", date: TODAY, readTime: "3분 읽기", url: "#" },
    { id: "h5", title: "국내 당뇨 환자 600만 돌파… 20·30대 환자 급증 경고", summary: "대한당뇨병학회가 발표한 2026년 보고서에 따르면 국내 당뇨 환자 수가 처음으로 600만 명을 넘었으며, 20~30대 환자 비율도 빠르게 늘고 있다.", imageUrl: "https://picsum.photos/seed/diabetes-kr/600/400", category: "건강", author: "정유민 기자", date: TODAY, readTime: "4분 읽기", url: "#" },
    { id: "h6", title: "정신건강 앱 '마음챙김', 월 이용자 100만 돌파", summary: "국내 명상·정신건강 앱 '마음챙김'이 출시 2년 만에 월간 활성 이용자 100만 명을 돌파했다. 직장인과 대학생의 스트레스 관리 수요가 급증한 영향이다.", imageUrl: "https://picsum.photos/seed/mindfulness-app/600/400", category: "건강", author: "한지현 기자", date: TODAY, readTime: "3분 읽기", url: "#" },
    { id: "h7", title: "커피 하루 3잔, 간암 위험 낮춘다… 국내 코호트 연구 결과", summary: "국립암센터가 10만 명 코호트 데이터를 분석한 결과, 하루 3잔의 커피를 꾸준히 마시는 그룹에서 간암 발생 위험이 유의미하게 낮게 나타났다.", imageUrl: "https://picsum.photos/seed/coffee-health/600/400", category: "건강", author: "오서윤 기자", date: TODAY, readTime: "3분 읽기", url: "#" },
    { id: "h8", title: "AI 피부 진단 앱 정확도 피부과 전문의 수준 도달", summary: "국내 헬스테크 스타트업이 개발한 AI 피부 진단 앱이 임상 시험에서 피부과 전문의와 동등한 수준의 진단 정확도를 달성했다고 발표했다.", imageUrl: "https://picsum.photos/seed/ai-skin/600/400", category: "건강", author: "강다인 기자", date: TODAY, readTime: "4분 읽기", url: "#" },
    { id: "h9", title: "초미세먼지 나쁨 일수, 올해 역대 최저… 대기질 개선 뚜렷", summary: "환경부 집계 결과 올해 1~4월 초미세먼지 '나쁨' 일수가 관측 사상 가장 적었다. 국내 석탄발전 감축과 중국발 배출량 감소가 복합 작용한 것으로 분석된다.", imageUrl: "https://picsum.photos/seed/air-quality/600/400", category: "건강", author: "류다은 기자", date: TODAY, readTime: "3분 읽기", url: "#" },
  ],
  entertainment: [
    { id: "e1", title: "넷플릭스 한국 오리지널 '파친코 시즌3', 제작 확정", summary: "넷플릭스가 한국계 미국 작가 이민진의 소설을 원작으로 한 '파친코' 시즌3 제작을 공식 발표했다. 국내외 팬들의 뜨거운 반응이 이어지고 있다.", imageUrl: "https://picsum.photos/seed/pachinko-s3/600/400", category: "연예", author: "김소율 기자", date: TODAY, readTime: "3분 읽기", url: "#" },
    { id: "e2", title: "블랙핑크 재결합 투어 발표… 서울 공연 5분 만에 매진", summary: "4년 만에 재결합한 블랙핑크가 월드 투어를 공식 발표했다. 서울 상암 공연 티켓은 오픈 5분 만에 전석 매진되며 폭발적인 인기를 입증했다.", imageUrl: "https://picsum.photos/seed/blackpink/600/400", category: "연예", author: "이나윤 기자", date: TODAY, readTime: "2분 읽기", url: "#" },
    { id: "e3", title: "칸 영화제 초청… 봉준호 감독 신작 제목 공개", summary: "봉준호 감독의 신작 '서울의 밤'이 2026 칸 국제영화제 경쟁 부문에 공식 초청됐다. 국내 개봉은 하반기로 예정돼 있다.", imageUrl: "https://picsum.photos/seed/bong-cannes/600/400", category: "연예", author: "박지연 기자", date: TODAY, readTime: "3분 읽기", url: "#" },
    { id: "e4", title: "AI 작곡 음악, 멜론 차트 10위 진입 논란", summary: "AI가 작곡하고 가상 아티스트가 부른 곡이 멜론 차트 10위권에 처음으로 진입하면서 음원 플랫폼의 AI 생성 콘텐츠 정책 논쟁이 불붙고 있다.", imageUrl: "https://picsum.photos/seed/ai-music/600/400", category: "연예", author: "최민재 기자", date: TODAY, readTime: "4분 읽기", url: "#" },
    { id: "e5", title: "웹툰 원작 드라마, 미국 ABC 채널 편성 확정", summary: "국내 인기 웹툰 '내일'을 원작으로 한 미국판 드라마가 ABC 채널 황금 시간대에 편성됐다. K-콘텐츠의 글로벌 IP 영향력이 확대되고 있다.", imageUrl: "https://picsum.photos/seed/webtoon-drama/600/400", category: "연예", author: "정하린 기자", date: TODAY, readTime: "3분 읽기", url: "#" },
    { id: "e6", title: "뮤지컬 '영웅', 브로드웨이 진출 계약 체결", summary: "안중근 의사를 소재로 한 한국 뮤지컬 '영웅'이 브로드웨이 공연 계약을 체결했다. 2027년 봄 시즌 무대에 오를 예정이다.", imageUrl: "https://picsum.photos/seed/musical-hero/600/400", category: "연예", author: "한지우 기자", date: TODAY, readTime: "3분 읽기", url: "#" },
    { id: "e7", title: "세계 최대 게임쇼 E3 부활… 넥슨·크래프톤 단독 쇼케이스", summary: "2024년 폐지됐던 E3가 E3 리부트 형식으로 부활하며 넥슨과 크래프톤이 단독 쇼케이스를 열어 국내 게임계의 글로벌 존재감을 과시했다.", imageUrl: "https://picsum.photos/seed/e3-nexon/600/400", category: "연예", author: "임준서 기자", date: TODAY, readTime: "4분 읽기", url: "#" },
    { id: "e8", title: "이병헌·공유 주연 넷플릭스 영화, 역대 비영어권 1위 기록", summary: "이병헌·공유 주연의 넷플릭스 오리지널 영화가 공개 첫 주 역대 비영어권 영화 중 최다 시청 시간 기록을 달성하며 글로벌 흥행을 이어가고 있다.", imageUrl: "https://picsum.photos/seed/netflix-kr-film/600/400", category: "연예", author: "신다혜 기자", date: TODAY, readTime: "3분 읽기", url: "#" },
    { id: "e9", title: "SM엔터테인먼트, 메타버스 콘서트 플랫폼 '스타스페이스' 론칭", summary: "SM엔터테인먼트가 자체 메타버스 콘서트 플랫폼 '스타스페이스'를 공식 론칭했다. 첫 공연에는 에스파가 등장해 50만 명이 동시 접속했다.", imageUrl: "https://picsum.photos/seed/sm-metaverse/600/400", category: "연예", author: "오예진 기자", date: TODAY, readTime: "3분 읽기", url: "#" },
  ],
};

// 카테고리 매핑
const CATEGORY_MAP: Record<string, string> = {
  dashboard: "dashboard",
  trending: "trending",
  world: "world",
  tech: "tech",
  business: "business",
  health: "health",
  entertainment: "entertainment",
};

export async function fetchNews(category: string = "dashboard"): Promise<NewsArticle[]> {
  if (category === "youtube") {
    return YOUTUBE_SUMMARIES;
  }

  // tech 카테고리: 스크래핑된 실제 데이터가 있으면 우선 사용
  if (category === "tech" && LIVE_TECH_NEWS.length > 0) {
    return LIVE_TECH_NEWS;
  }

  // 디자인 확인용 목업 모드: API 없이 즉시 반환
  if (MOCK_MODE) {
    const key = CATEGORY_MAP[category] || "dashboard";
    return MOCK_DATA[key] ?? MOCK_DATA["dashboard"];
  }

  // ── 실제 API 연동 (MOCK_MODE = false 시 사용) ──────────────────────────────
  // TODO: GEMINI_API_KEY를 .env.local에 설정한 뒤 MOCK_MODE를 false로 변경
  return [];
}

