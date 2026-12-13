# 작업 노트 (20줄 이하, 매번 덮어쓴다)
## 현재 상태
- 디자인 시안(인쇄판 콘셉트)을 반영: site/index.html(홈), site/guide.html(사용법), style.css.
- 베이스 설명: 사용법 #base(그림·준비·셀 위치·오버베이스).
- 패치 소식(자세히: .claude/handoff-news.md): 홈 #news를 site/news.js가 Releases API로 자동 채움(최근 3개, 설명의 첫 번째 "- " 목록만, 하위 항목 제외). 실패 시 Releases 링크 문구만 보임.
- 홍보용 캡처(원본 docs/promo/의 PNG 4개, 가상 데이터)를 site/images/에 넣음. 홈 첫 화면=작업 프로그램, 사용법=편집기·작업 프로그램.
- style.css를 크게 바꾸면 HTML의 style.css?v=N 숫자를 올린다(지금 14).
- 작업 과정 페이지 site/workflow.html + workflow.js: 12장면 재생기(실제 캡처 @2x WebP, site/images/workflow/, 약 1.1MB). 캡처는 원본 promo.py 데이터로 단계별 재촬영. 메뉴·홈 흐름에서 링크.
- workflow.js를 바꾸면 ?v=N을 올린다(지금 4). 좌표는 화면 1360×880 기준 %.
## 다음 할 일 (사용자)
- Settings > Pages > Source를 "GitHub Actions"로, Discussions 켜기
- Releases 설명 첫 목록에 사용자용 요약을 적기(사이트에 그대로 뜸)
## 다음 할 일 (Claude)
- README 영어판 PR(다국어 #34)은 0.16.0 공개 때 병합. 사이트 한국어 · 영어 전환은 아직 안 함
## 주의할 점
- 사이트 안 링크는 상대경로로 쓴다. 프로젝트 Pages 주소가 /quick-imposing-pub/ 아래라서 "/..."는 깨진다.
- 구현 관련 기술 내용은 쓰지 않는다. 배포 파일은 커밋하지 않는다(Releases로).
