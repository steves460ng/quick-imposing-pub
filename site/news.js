// 패치 소식: GitHub Releases를 읽어 홈 #news 목록을 채운다.
// Releases 설명에서 첫 번째 목록(맨 윗단계 "- " 항목)만 요약으로 보여 준다.
// 불러오지 못하면 HTML에 있는 안내 문구(Releases 링크)가 그대로 남는다.
// 영어 페이지(<html lang="en">)는 제목에 "English"가 든 절의 첫 번째 목록을 쓴다. 그런 절이 없으면 한국어 목록을 쓴다.
(function () {
  "use strict";

  var REPO = "steves460ng/quick-imposing-pub";
  var MAX = 3;
  var list = document.getElementById("news-list");
  var fallback = document.getElementById("news-fallback");
  var EN = document.documentElement.lang === "en";
  var TEXT = EN ? { latest: "Latest", link: "Release notes →", locale: "en-US" }
    : { latest: "최신판", link: "릴리스 보기 →", locale: "ko-KR" };
  if (!list || !window.fetch) return;

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  // 굵게·기울임·코드·링크 표시를 걷어 낸 글자만 남긴다.
  function plain(s) {
    return s
      .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
      .replace(/\*\*([^*]+)\*\*/g, "$1")
      .replace(/__([^_]+)__/g, "$1")
      .replace(/`([^`]+)`/g, "$1")
      .trim();
  }

  // 첫 번째 목록의 맨 윗단계 항목. 목록이 없으면 제목이 아닌 첫 줄.
  function summary(body) {
    var lines = (body || "").replace(/\r/g, "").split("\n");
    if (EN) {
      for (var j = 0; j < lines.length; j++) {
        if (/^#+.*english/i.test(lines[j])) {
          lines = lines.slice(j + 1);
          break;
        }
      }
    }
    var items = [];
    var first = "";
    for (var i = 0; i < lines.length; i++) {
      var line = lines[i];
      var m = /^[-*] +(.+)/.exec(line);
      if (m) {
        items.push(plain(m[1]));
      } else if (items.length && /^#/.test(line)) {
        break;
      } else if (!first && line.trim() && !/^#/.test(line) && !/^\s/.test(line)) {
        first = plain(line);
      }
    }
    return items.length ? items : (first ? [first] : []);
  }

  function date(iso) {
    var d = new Date(iso);
    return {
      iso: d.toLocaleDateString("sv-SE", { timeZone: "Asia/Seoul" }),
      text: d.toLocaleDateString(TEXT.locale, { timeZone: "Asia/Seoul" })
    };
  }

  fetch("https://api.github.com/repos/" + REPO + "/releases?per_page=20", {
    headers: { Accept: "application/vnd.github+json" }
  })
    .then(function (r) {
      if (!r.ok) throw new Error(r.status);
      return r.json();
    })
    .then(function (releases) {
      releases = releases.filter(function (r) { return !r.draft && !r.prerelease; });
      if (!releases.length) return;

      releases.slice(0, MAX).forEach(function (r, i) {
        var li = el("li");
        li.appendChild(el("span", "news-ver", r.tag_name.replace(/^v/, "")));
        if (r.published_at) {
          var d = date(r.published_at);
          var t = el("time", null, d.text);
          t.dateTime = d.iso;
          li.appendChild(t);
        }
        if (i === 0) li.appendChild(el("span", "news-note", TEXT.latest));
        var a = el("a", "text-link", TEXT.link);
        a.href = r.html_url;
        li.appendChild(a);

        var items = summary(r.body);
        if (items.length) {
          var ul = el("ul", "news-body");
          items.forEach(function (s) { ul.appendChild(el("li", null, s)); });
          li.appendChild(ul);
        }
        list.appendChild(li);
      });
      list.hidden = false;
      if (fallback) fallback.hidden = true;
    })
    .catch(function () { /* 안내 문구를 그대로 둔다 */ });
})();
