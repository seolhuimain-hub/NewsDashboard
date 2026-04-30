---
name: scrape-tech-news
description: aitimes.com Most Popular 기사를 스크래핑하여 IT/기술 탭 데이터를 갱신한다. 사용자가 "뉴스 업데이트", "기사 스크래핑", "/scrape-tech-news" 를 요청할 때 사용한다.
allowed-tools: Bash
---

다음 명령을 실행하고 결과를 보고하라.

```bash
cd "/Volumes/IRENE 1/역설계/NEWsDashboard/NewsDashboard-main" && npm run scrape
```

실행 후:
- 수집된 기사 수와 제목 목록을 출력한다
- 실패한 기사가 있으면 원인을 알린다
- 성공 시 "IT/기술 탭이 갱신됐습니다" 로 마무리한다
