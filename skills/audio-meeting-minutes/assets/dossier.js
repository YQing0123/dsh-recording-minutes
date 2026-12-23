/* Audio Meeting Minutes — light, dependency-free interaction layer. */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion && document.documentElement) {
    document.documentElement.style.scrollBehavior = "auto";
  }

  /* ---------- reading progress + scroll spy ---------- */
  var progress = document.getElementById("progress");
  var sections = Array.prototype.slice.call(document.querySelectorAll("main section[id]"));
  var navLinks = Array.prototype.slice.call(document.querySelectorAll(".toc a[data-nav]"));
  var ticking = false;

  function sectionTop(el) {
    var rect = el.getBoundingClientRect();
    return rect.top + window.pageYOffset;
  }

  function refreshScrollUi() {
    ticking = false;
    var doc = document.documentElement;
    var y = window.pageYOffset || doc.scrollTop || 0;
    var scrollHeight = Math.max(doc.scrollHeight, document.body.scrollHeight || 0);
    var max = scrollHeight - window.innerHeight;
    if (progress) {
      progress.style.width = (max > 0 ? Math.max(0, Math.min(1, y / max)) * 100 : 0) + "%";
    }
    if (!sections.length) return;
    var probe = y + Math.min(window.innerHeight * 0.30, 250);
    var current = sections[0];
    for (var i = 0; i < sections.length; i++) {
      if (sectionTop(sections[i]) <= probe) current = sections[i];
    }
    var currentId = current ? current.getAttribute("id") : "";
    navLinks.forEach(function (a) {
      var on = a.getAttribute("data-nav") === currentId;
      a.classList.toggle("active", on);
      if (on) a.setAttribute("aria-current", "location");
      else a.removeAttribute("aria-current");
    });
  }

  function onScroll() {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(refreshScrollUi);
    }
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  window.addEventListener("load", refreshScrollUi);
  refreshScrollUi();

  /* ---------- audio player ---------- */
  var audio = document.getElementById("meeting-audio");
  var dock = document.getElementById("audio-dock");
  var toggle = document.getElementById("audio-toggle");
  var seek = document.getElementById("audio-seek");
  var nowEl = document.getElementById("audio-now");
  var totalEl = document.getElementById("audio-total");
  var hint = document.getElementById("audio-hint");
  var chapters = Array.prototype.slice.call(document.querySelectorAll(".chapter[data-start]"));
  var jumpButtons = Array.prototype.slice.call(document.querySelectorAll(".chapter-time[data-start]"));

  function fmt(sec) {
    sec = Math.max(0, Math.floor(Number(sec) || 0));
    var m = Math.floor(sec / 60);
    var s = sec % 60;
    return (m < 10 ? "0" : "") + m + ":" + (s < 10 ? "0" : "") + s;
  }

  function setPlaying(playing) {
    if (!toggle) return;
    toggle.textContent = playing ? "❚❚" : "▶";
    toggle.setAttribute("aria-label", playing ? "暂停录音" : "播放录音");
    if (dock) dock.classList.toggle("is-playing", !!playing);
  }

  function activeChapter(sec) {
    if (!chapters.length) return null;
    var current = null;
    for (var i = 0; i < chapters.length; i++) {
      var ch = chapters[i];
      var start = Number(ch.getAttribute("data-start")) || 0;
      var endRaw = ch.getAttribute("data-end");
      var end = endRaw === null || endRaw === "" ? Infinity : Number(endRaw);
      if (sec >= start && sec < end) { current = ch; break; }
    }
    return current;
  }

  function highlightChapter(sec) {
    if (!chapters.length) return;
    var current = activeChapter(sec);
    chapters.forEach(function (ch) { ch.classList.toggle("active", ch === current); });
  }

  if (audio && toggle && seek) {
    toggle.addEventListener("click", function () {
      if (audio.paused) {
        var p = audio.play();
        if (p && p.catch) p.catch(function () {
          if (hint) hint.textContent = "请先点击播放按钮，或确认本地音频文件存在。";
        });
      } else {
        audio.pause();
      }
    });

    audio.addEventListener("play", function () { setPlaying(true); });
    audio.addEventListener("pause", function () { setPlaying(false); });
    audio.addEventListener("ended", function () { setPlaying(false); });

    audio.addEventListener("loadedmetadata", function () {
      if (isFinite(audio.duration) && audio.duration > 0) {
        seek.max = String(Math.floor(audio.duration));
        if (totalEl) totalEl.textContent = fmt(audio.duration);
      }
    });

    audio.addEventListener("timeupdate", function () {
      var t = Number(audio.currentTime) || 0;
      if (document.activeElement !== seek) seek.value = String(Math.floor(t));
      if (nowEl) nowEl.textContent = fmt(t);
      highlightChapter(t);
    });

    seek.addEventListener("input", function () {
      var v = Number(seek.value) || 0;
      if (audio.readyState >= 1) audio.currentTime = v;
      if (nowEl) nowEl.textContent = fmt(v);
      highlightChapter(v);
    });

    jumpButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var start = Number(btn.getAttribute("data-start")) || 0;
        var jump = function () {
          if (audio.readyState >= 1) audio.currentTime = start;
          highlightChapter(start);
          var p = audio.play();
          if (p && p.catch) p.catch(function () {
            if (hint) hint.textContent = "已定位到章节；点击左侧播放键开始播放。";
          });
        };
        if (audio.readyState >= 1) jump();
        else audio.addEventListener("loadedmetadata", jump, { once: true });
      });
    });

    audio.addEventListener("error", function () {
      if (dock) dock.classList.add("audio-error");
      if (toggle) {
        toggle.disabled = true;
        toggle.style.opacity = "0.45";
        toggle.style.cursor = "default";
      }
      if (hint) hint.textContent = "未找到随附音频：时间码仍可用于逐字转写定位。";
    });

    if (audio.error) {
      if (dock) dock.classList.add("audio-error");
      if (hint) hint.textContent = "未找到随附音频：时间码仍可用于逐字转写定位。";
    }
  }
})();
