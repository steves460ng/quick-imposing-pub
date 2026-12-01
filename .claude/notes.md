# 작업 노트 (20줄 이하, 매번 덮어쓴다)
## 현재 상태
- 디자인 시안(인쇄판 콘셉트)을 반영: site/index.html(홈), site/guide.html(사용법), style.css.
- 베이스 설명: 사용법 #base(그림·준비·셀 위치·오버베이스).
- 패치 소식: 홈 #news에 버전·날짜·릴리스 링크 목록(0.14.1, 0.13.2). 버전마다 한두 줄 요약(Releases 설명과 같은 내용, 짧게). 새 Release마다 맨 위에 항목 추가.
- 홍보용 캡처(원본 docs/promo/의 PNG 4개, 가상 데이터)를 site/images/에 넣음. 홈 첫 화면=작업 프로그램, 사용법=편집기·작업 프로그램.
- style.css를 크게 바꾸면 HTML의 style.css?v=N 숫자를 올린다(지금 14).
- 작업 과정 페이지 site/workflow.html + workflow.js: 12장면 재생기(실제 캡처 @2x WebP, site/images/workflow/, 약 1.1MB). 캡처는 원본 promo.py 데이터로 단계별 재촬영. 메뉴·홈 흐름에서 링크.
- workflow.js를 바꾸면 ?v=N을 올린다(지금 4). 좌표는 화면 1360×880 기준 %.
## 다음 할 일 (사용자)
- Settings > Pages > Source를 "GitHub Actions"로, Discussions 켜기
- Releases 설명에 바뀐 점 적기(사이트로 옮김)
## 다음 할 일 (Claude)
- 새 Release가 올라오면 홈 패치 소식에 항목 추가
## 주의할 점
- 사이트 안 링크는 상대경로로 쓴다. 프로젝트 Pages 주소가 /quick-imposing-pub/ 아래라서 "/..."는 깨진다.
- 구현 관련 기술 내용은 쓰지 않는다. 배포 파일은 커밋하지 않는다(Releases로).
