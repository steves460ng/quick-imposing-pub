# quick-imposing-pub 패치 소식 자동화 핸드오프

## 목표와 범위
quick-imposing 소개 사이트(GitHub Pages, 저장소 steves460ng/quick-imposing-pub)의 홈 "패치 소식"을 사람이 손으로 고치지 않아도 되게 한다. 대상 독자는 프로그램 사용자다.

## 제약과 선호
- 빌드 단계 없는 순수 HTML/CSS/JS. 공개 파일은 `site/` 아래에만 둔다.
- 검사는 `python scripts/check.py <바뀐 경로>`만 쓴다.
- main에 직접 push하지 않는다. 작업 브랜치 → PR → 사용자가 그 PR을 대화에서 명시적으로 승인하면 병합한다. 다른 PR에 대한 이전 승인은 허가가 아니다.
- 답변은 한국어로 한다. 가정과 확인된 사실을 구분한다.

## 확정된 결정
- 패치 소식은 `site/news.js`가 GitHub Releases API(`api.github.com/repos/steves460ng/quick-imposing-pub/releases`)에서 방문자 브라우저로 직접 읽어 보여 준다. 섹션을 삭제하는 대신 이 방식을 택했다.
- 최근 릴리스 3개까지만 보여 준다. 초안과 프리릴리스는 뺀다. 맨 위 항목에 "최신판"을 표시한다.
- 요약에는 각 Releases 설명의 첫 번째 목록 중 맨 위 단계 항목("- ")만 쓴다. 하위 항목, 제목, 두 번째 이후 목록은 빼고, 굵게·코드·링크 표시는 지워서 글자만 남긴다.
- 목록을 불러오지 못하면 "GitHub Releases에서 볼 수 있습니다"라는 안내 링크만 보인다.

## 끝난 작업과 근거
- PR #17 병합(https://github.com/steves460ng/quick-imposing-pub/pull/17): `site/news.js` 추가, `site/index.html`의 손으로 쓴 항목을 빈 목록(`#news-list`)과 안내 문구(`#news-fallback`)로 교체, `CLAUDE.md`·`.claude/notes.md` 갱신. 검사·배포 성공.
- PR #18 병합(https://github.com/steves460ng/quick-imposing-pub/pull/18): 표시 개수 5→3, `index.html`의 `news.js?v=2`, 문서의 개수 표기 수정. 검사·배포 성공. main 커밋 93132ce.
- 배포된 사이트에서 패치 소식이 정상으로 보이는 것을 사용자가 확인했다.

## 제안과 가정
- 가정: 방문자 IP당 시간당 60회인 GitHub API 비로그인 요청 한도는 이 사이트 방문량에서 문제가 되지 않는다. 넘으면 안내 링크만 보인다.

## 미해결 질문과 막힌 점
- 없음.

## 다음 할 일
- 사용자: 새 버전을 Releases에 올릴 때 설명의 맨 위 목록에 사용자용 요약을 쓴다. 그 내용이 사이트에 그대로 뜬다.
- 사이트 쪽에서 패치 소식을 따로 고칠 일은 없다.
- 이전부터 남은 사용자 할 일(`.claude/notes.md` 기준, 상태 미확인): Settings > Pages > Source를 "GitHub Actions"로 설정, Discussions 켜기.

## 참고 자료
- `site/news.js`: 패치 소식 불러오기와 요약 규칙(`MAX = 3`, `summary()` 함수).
- `site/index.html` `#news` 섹션: 목록 자리와 안내 문구.
- `.claude/notes.md`: 세션 시작 때 먼저 읽는 작업 노트.
- `CLAUDE.md`: 저장소 규칙. 패치 소식 항목은 자동 방식에 맞게 수정됨.
