// 화면 언어: 한국어 페이지는 site/, 영어 페이지는 site/en/에 있다.
// 고른 언어가 없으면 브라우저의 첫 번째 언어가 한국어일 때 한국어, 아니면 영어 페이지로 보낸다.
// 메뉴의 언어 링크(data-lang)를 누르면 그 언어를 기억한다.
(function () {
  "use strict";

  var KEY = "qi-lang";
  var here = document.documentElement.lang === "en" ? "en" : "ko";
  var wanted = null;
  try {
    wanted = localStorage.getItem(KEY);
  } catch (e) { /* 저장소를 못 쓰면 브라우저 언어만 본다 */ }
  if (wanted !== "ko" && wanted !== "en") {
    var langs = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || ""];
    wanted = /^ko(-|$)/i.test(langs[0] || "") ? "ko" : "en";
  }
  if (wanted !== here) {
    var file = location.pathname.split("/").pop() || "index.html";
    location.replace((wanted === "en" ? "en/" : "../") + file + location.search + location.hash);
    return;
  }
  document.addEventListener("click", function (ev) {
    var a = ev.target.closest && ev.target.closest("a[data-lang]");
    if (!a) return;
    try {
      localStorage.setItem(KEY, a.getAttribute("data-lang"));
    } catch (e) { /* 기억하지 못해도 링크는 그대로 간다 */ }
  });
})();
