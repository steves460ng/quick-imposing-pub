# 작업 노트 (20줄 이하, 매번 덮어쓴다)
## 현재 상태
- 디자인 시안(인쇄판 콘셉트)을 반영: site/index.html(홈), site/guide.html(사용법), style.css.
- 베이스 설명: 사용법 #base(그림·준비·셀 위치·오버베이스).
- 패치 소식(자세히: .claude/handoff-news.md): 홈 #news를 site/news.js가 Releases API로 자동 채움(최근 3개, 설명의 첫 번째 "- " 목록만, 하위 항목 제외). 실패 시 Releases 링크 문구만 보임.
- 홍보용 캡처(원본 docs/promo/의 PNG 4개, 가상 데이터)를 site/images/에 넣음. 홈 첫 화면=작업 프로그램, 사용법=편집기·작업 프로그램.
- style.css를 크게 바꾸면 HTML의 style.css?v=N 숫자를 올린다(지금 14).
- 작업 과정 페이지 site/workflow.html + workflow.js: 12장면 재생기(실제 캡처 @2x WebP, site/images/workflow/, 약 1.1MB). 캡처는 원본 promo.py 데이터로 단계별 재촬영. 메뉴·홈 흐름에서 링크.
- workflow.js를 바꾸면 ?v=N을 올린다(지금 5). 좌표는 화면 1360×880 기준 %.
- 영어 페이지 site/en/(index·guide·workflow), 그림 site/images/en/. lang.js: 고른 언어(localStorage qi-lang)나 브라우저 첫 언어로 이동. 한국어 페이지를 고치면 영어 페이지도 고친다. 작업 과정 장면 그림은 한국어 화면 그대로.
- 패치 소식 영어: 릴리스 설명에서 제목에 "English"가 든 절의 첫 목록(news.js ?v=3).
## 다음 할 일 (사용자)
- Settings > Pages > Source를 "GitHub Actions"로, Discussions 켜기
- Releases 설명 첫 목록에 사용자용 요약을 적기(사이트에 그대로 뜸)
- 0.16.0 릴리스 올리기(영어판이 먼저 공개됨). 설명에 `### English` 절도 쓰기(영어 페이지 소식에 뜸)
## 다음 할 일 (Claude)
- (없음)
## 주의할 점
- 사이트 안 링크는 상대경로로 쓴다. 프로젝트 Pages 주소가 /quick-imposing-pub/ 아래라서 "/..."는 깨진다.
- 구현 관련 기술 내용은 쓰지 않는다. 배포 파일은 커밋하지 않는다(Releases로).
