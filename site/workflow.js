// 작업 과정 페이지의 장면 재생기. 장면마다 화면(캡처 또는 그림)을 바꾸고 확대·커서·클릭을 순서대로 보여 준다.
// 좌표는 모두 화면(1360×880) 기준 %이다.
(function () {
  "use strict";

  // 페이지 언어(<html lang>)에 따른 글자. 영어 페이지는 site/en/workflow.html.
  var EN = document.documentElement.lang === "en";
  var LANES = EN ? {
    prep: "Files",
    editor: "Once · Template editor",
    work: "Every job · Work program"
  } : {
    prep: "파일 준비",
    editor: "처음 한 번 · 템플릿 편집기",
    work: "매 작업 · 작업 프로그램"
  };
  var PLAY = EN ? ["Play", "Pause"] : ["재생", "일시정지"];

  // [시각(ms), 동작, 값...]
  var SCENES = [
    { lane: "prep", time: 5000, acts: [
      [0, "paper", "base"], [1000, "mark", "base", "tags"], [2400, "mark", "base", "area"]] },
    { lane: "editor", time: 3800, acts: [
      [0, "frame", "editor-1"], [0, "cursor", [62, 70]], [500, "cursor", [10, 88.2]], [1300, "click"],
      [1800, "cursor", [45, 5.8]], [2500, "click"]] },
    { lane: "editor", time: 4800, acts: [
      [0, "frame", "editor-1"], [0, "zoom", [20, 0, 55, 36]], [0, "cursor", [45, 5.8]],
      [700, "cursor", [38.5, 13.5]], [1400, "click"], [1700, "zoom", null],
      [1900, "chips", 1, [38.5, 14], [78, 40], "명함-전면.pdf"], [2600, "frame", "editor-2"], [3400, "zoom", [56, 0, 100, 88]],
      [3400, "cursor", null]] },
    { lane: "editor", time: 5400, acts: [
      [0, "frame", "editor-2"], [0, "zoom", [20, 34, 55, 62]], [0, "cursor", [40, 39]],
      [900, "frame", "editor-3"], [1500, "cursor", [51.8, 44.2]], [2100, "click"], [2300, "zoom", null],
      [2300, "cursor", null], [2900, "frame", "editor-4"]] },
    { lane: "editor", time: 4800, acts: [
      [0, "frame", "editor-4"], [0, "zoom", [20, 61, 55, 98]], [0, "cursor", [42, 75]],
      [600, "cursor", [25.5, 88.7]], [1200, "click"], [1400, "frame", "editor-5"],
      [2400, "zoom", [56, 1, 100, 16]], [2400, "cursor", null]] },
    { lane: "editor", time: 3800, acts: [
      [0, "frame", "editor-5"], [0, "cursor", [60, 80]], [500, "cursor", [49.8, 97.4]], [1200, "click"],
      [1400, "frame", "editor-6"], [1900, "zoom", [0, 0, 24, 14]], [1900, "cursor", null]] },
    { lane: "prep", time: 4600, acts: [
      [0, "paper", "cards"], [100, "mark", "cards", "in"]] },
    { lane: "work", time: 4800, acts: [
      [0, "frame", "work-1"], [0, "cursor", [60, 50]], [500, "cursor", [17, 11.4]], [1200, "click"],
      [1500, "frame", "work-2"], [2400, "zoom", [0, 2, 27, 30]], [2400, "cursor", null]] },
    { lane: "work", time: 4600, acts: [
      [0, "frame", "work-2"], [0, "zoom", [0, 30, 27, 46]], [0, "cursor", [22, 41]],
      [500, "cursor", [18, 35.7]], [1000, "click"], [1300, "frame", "work-3"],
      [2300, "zoom", [46, 3, 80, 9]], [2300, "cursor", null]] },
    { lane: "work", time: 7800, acts: [
      [0, "frame", "work-3"], [0, "zoom", [45, 3, 81, 81]], [0, "cursor", [72, 60]],
      [500, "cursor", [53.1, 11.8]], [1000, "click"], [1200, "chips", 4, [40, 95], [56, 14], 0],
      [2000, "frame", "work-4"], [2500, "cursor", [63, 20.5]], [2900, "click"],
      [3100, "chips", 8, [40, 95], [62, 28], 4], [3900, "frame", "work-5"], [4400, "cursor", [53.1, 46.6]],
      [4800, "click"], [5000, "chips", 12, [40, 95], [62, 62], 12], [5900, "frame", "work-6"],
      [6600, "zoom", [0, 55, 55, 95]], [6600, "cursor", null]] },
    { lane: "work", time: 4600, acts: [
      [0, "frame", "work-6"], [0, "zoom", [0, 55, 55, 95]], [0, "cursor", [20, 73]],
      [400, "cursor", [13, 78.6]], [1100, "click"], [1400, "zoom", null], [1600, "dialog"],
      [1600, "cursor", null]] },
    { lane: "prep", time: 5800, acts: [
      [0, "paper", "result"], [1600, "zoom", [20, 0, 62, 42]], [2600, "mark", "result", "tags"]] }
  ];

  var CARD_NAMES = ["명함-1-김하늘.pdf", "명함-2-이바다.pdf", "명함-3-정새봄.pdf",
    "명함-4-한가람.pdf", "명함-5-윤솔.pdf", "명함-6-최온유.pdf"];

  var root = document.getElementById("wf");
  if (!root) {
    return;
  }
  var stage = document.getElementById("wf-stage");
  var cam = document.getElementById("wf-cam");
  var cursor = document.getElementById("wf-cursor");
  var chipBox = document.getElementById("wf-chips");
  var dialog = document.getElementById("wf-dialog");
  var lane = document.getElementById("wf-lane");
  var bar = document.getElementById("wf-bar");
  var playBtn = document.getElementById("wf-play");
  var steps = Array.prototype.slice.call(document.querySelectorAll("#wf-steps li"));
  var frames = {};
  Array.prototype.forEach.call(document.querySelectorAll("#wf-app img[data-frame]"), function (img) {
    frames[img.getAttribute("data-frame")] = img;
  });
  var papers = {};
  Array.prototype.forEach.call(document.querySelectorAll("[data-paper]"), function (el) {
    papers[el.getAttribute("data-paper")] = el;
  });

  var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var current = 0;
  var playing = false;
  var userPaused = false;
  var timers = [];

  function clearTimers() {
    timers.forEach(clearTimeout);
    timers = [];
  }

  function setZoom(rect) {
    var s = 1, tx = 0, ty = 0;
    if (rect) {
      var w = rect[2] - rect[0], h = rect[3] - rect[1];
      s = Math.min(100 / w, 100 / h, 2.4);
      tx = Math.min(0, Math.max(100 - 100 * s, 50 - (rect[0] + w / 2) * s));
      ty = Math.min(0, Math.max(100 - 100 * s, 50 - (rect[1] + h / 2) * s));
    }
    cam.style.transform = "translate(" + tx + "%, " + ty + "%) scale(" + s + ")";
    cam.style.setProperty("--inv", String(1 / s));
  }

  function showFrame(name) {
    Object.keys(frames).forEach(function (key) {
      frames[key].classList.toggle("on", key === name);
    });
    document.getElementById("wf-app").classList.add("on");
    Object.keys(papers).forEach(function (key) {
      papers[key].classList.remove("on");
    });
  }

  function showPaper(name) {
    document.getElementById("wf-app").classList.remove("on");
    Object.keys(papers).forEach(function (key) {
      papers[key].classList.toggle("on", key === name);
      papers[key].classList.remove("tags", "area", "in");
    });
  }

  function moveCursor(point) {
    if (!point) {
      cursor.classList.remove("on");
      return;
    }
    cursor.style.left = point[0] + "%";
    cursor.style.top = point[1] + "%";
    cursor.classList.add("on");
  }

  function click() {
    cursor.classList.remove("click");
    void cursor.offsetWidth;
    cursor.classList.add("click");
  }

  // label: 칩 글자, 또는 카드 순번의 시작(카드마다 4장씩 넣는다).
  function flyChips(count, from, to, label) {
    for (var i = 0; i < count; i++) {
      var chip = document.createElement("span");
      chip.className = "wf-chip";
      chip.textContent = typeof label === "string" ? label : CARD_NAMES[Math.min(5, Math.floor((label + i) / 4))];
      chip.style.left = from[0] + "%";
      chip.style.top = from[1] + "%";
      chip.style.transitionDelay = i * 45 + "ms";
      chipBox.appendChild(chip);
      (function (el) {
        requestAnimationFrame(function () {
          requestAnimationFrame(function () {
            el.style.left = to[0] + "%";
            el.style.top = to[1] + "%";
            el.classList.add("go");
          });
        });
        timers.push(setTimeout(function () {
          el.remove();
        }, 1600 + count * 45));
      })(chip);
    }
  }

  function run(act, animate) {
    switch (act[1]) {
      case "frame": showFrame(act[2]); break;
      case "paper": showPaper(act[2]); break;
      case "zoom": setZoom(act[2]); break;
      case "cursor": moveCursor(act[2]); break;
      case "mark": papers[act[2]].classList.add(act[3]); break;
      case "dialog": dialog.classList.add("on"); break;
      case "click": if (animate) { click(); } break;
      case "chips": if (animate) { flyChips(act[2], act[3], act[4], act[5]); } break;
    }
  }

  function reset() {
    clearTimers();
    chipBox.textContent = "";
    dialog.classList.remove("on");
    cursor.classList.remove("on", "click");
    setZoom(null);
  }

  function describe(index) {
    var item = steps[index];
    var title = item.querySelector("strong").textContent;
    var desc = item.querySelector("span:last-child").innerHTML;
    document.getElementById("wf-title").textContent = title;
    document.getElementById("wf-desc").innerHTML = desc;
    document.getElementById("wf-count").textContent = (index + 1) + " / " + SCENES.length;
    lane.textContent = LANES[SCENES[index].lane];
    lane.setAttribute("data-lane", SCENES[index].lane);
    stage.setAttribute("aria-label", title + ": " + item.querySelector("span:last-child").textContent);
    steps.forEach(function (li, i) {
      li.classList.toggle("on", i === index);
      li.querySelector("button").setAttribute("aria-current", i === index ? "step" : "false");
    });
  }

  // 멈춰 있을 때: 장면의 마지막 모습을 바로 보여 준다.
  function still(index) {
    current = index;
    reset();
    root.classList.add("instant");
    SCENES[index].acts.forEach(function (act) {
      run(act, false);
    });
    describe(index);
    bar.style.transition = "none";
    bar.style.width = "100%";
    void cam.offsetWidth;
    root.classList.remove("instant");
  }

  function play(index) {
    current = index;
    reset();
    var scene = SCENES[index];
    root.classList.add("instant");
    scene.acts.forEach(function (act) {
      if (act[0] === 0) {
        run(act, true);
      }
    });
    void cam.offsetWidth;
    root.classList.remove("instant");
    scene.acts.forEach(function (act) {
      if (act[0] > 0) {
        timers.push(setTimeout(function () {
          run(act, true);
        }, act[0]));
      }
    });
    describe(index);
    bar.style.transition = "none";
    bar.style.width = "0";
    void bar.offsetWidth;
    bar.style.transition = "width " + scene.time + "ms linear";
    bar.style.width = "100%";
    timers.push(setTimeout(function () {
      play((index + 1) % SCENES.length);
    }, scene.time));
  }

  function setPlaying(on) {
    playing = on;
    root.classList.toggle("playing", on);
    playBtn.setAttribute("aria-label", on ? PLAY[1] : PLAY[0]);
    if (on) {
      play(current);
    } else {
      still(current);
    }
  }

  function go(index) {
    index = (index + SCENES.length) % SCENES.length;
    if (playing) {
      play(index);
    } else {
      still(index);
    }
  }

  playBtn.addEventListener("click", function () {
    userPaused = playing;
    setPlaying(!playing);
  });
  document.getElementById("wf-prev").addEventListener("click", function () {
    go(current - 1);
  });
  document.getElementById("wf-next").addEventListener("click", function () {
    go(current + 1);
  });
  steps.forEach(function (li, i) {
    li.querySelector("button").addEventListener("click", function () {
      go(i);
      stage.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "nearest" });
    });
  });

  root.classList.add("ready");
  still(0);

  // 화면에 보일 때만 자동 재생한다. 동작 줄이기 설정이면 자동 재생하지 않는다.
  if (!reduced && "IntersectionObserver" in window) {
    var observer = new IntersectionObserver(function (entries) {
      var visible = entries[0].isIntersecting;
      if (visible && !playing && !userPaused) {
        setPlaying(true);
      } else if (!visible && playing) {
        setPlaying(false);
      }
    }, { threshold: 0.4 });
    observer.observe(stage);
  }
})();
