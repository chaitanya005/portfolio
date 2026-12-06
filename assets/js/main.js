(function () {
  /* Theme toggle — by default the page follows the system setting
     (prefers-color-scheme in CSS). Clicking the button sets
     data-theme on <html> for this session, which overrides the
     system setting. If the system changes and no manual choice
     has been made in this session, the button follows it. */
  var rootEl = document.documentElement;
  var themeBtn = document.getElementById("theme-toggle");
  var mqDark = window.matchMedia("(prefers-color-scheme: dark)");
  function effectiveTheme() {
    var attr = rootEl.getAttribute("data-theme");
    if (attr === "dark" || attr === "light") return attr;
    return mqDark.matches ? "dark" : "light";
  }
  function syncThemeBtn() {
    if (!themeBtn) return;
    var cur = effectiveTheme();
    var next = cur === "dark" ? "light" : "dark";
    var moon = themeBtn.querySelector(".icon-moon");
    var sun = themeBtn.querySelector(".icon-sun");
    var label = themeBtn.querySelector(".theme-toggle-text");
    if (moon) moon.style.display = cur === "dark" ? "none" : "";
    if (sun) sun.style.display = cur === "dark" ? "" : "none";
    if (label) label.textContent = next === "dark" ? "Dark" : "Light";
    themeBtn.setAttribute("aria-label", "Switch to " + next + " mode");
    themeBtn.setAttribute("title", "Switch to " + next + " mode");
    themeBtn.setAttribute("aria-pressed", cur === "dark" ? "true" : "false");
  }
  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      var next = effectiveTheme() === "dark" ? "light" : "dark";
      rootEl.setAttribute("data-theme", next);
      syncThemeBtn();
    });
    var onSystemChange = function () {
      if (!rootEl.hasAttribute("data-theme")) syncThemeBtn();
    };
    if (mqDark.addEventListener) mqDark.addEventListener("change", onSystemChange);
    else if (mqDark.addListener) mqDark.addListener(onSystemChange);
    syncThemeBtn();
  }

  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* duplicate marquee content for a seamless loop */
  var mq = document.getElementById("marquee");
  if (mq) mq.innerHTML += mq.innerHTML;

  /* reveal animation trigger: sections are visible by default;
     the observer only adds the entrance animation as they arrive */
  var items = document.querySelectorAll(".rv");
  if (!reduced && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.05, rootMargin: "0px 0px 12% 0px" });
    items.forEach(function (el) { io.observe(el); });
  }

  /* animated counters */
  function countUp(el) {
    var target = parseInt(el.getAttribute("data-count"), 10);
    if (reduced) { el.textContent = target; return; }
    var start = null;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / 1100, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  var counters = document.querySelectorAll("[data-count]");
  var cio = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { countUp(e.target); cio.unobserve(e.target); }
    });
  }, { threshold: 0.6 });
  counters.forEach(function (el) { cio.observe(el); });

  /* Basketo recording: start playing on its own as soon as the
     Basketo project scrolls into view, and pause when it scrolls
     away. It is muted and looping, which is what browsers require
     for autoplay. The normal controls stay on, so the play and
     pause button always works by hand too. */
  var bvid = document.getElementById("basketo-video");
  if (bvid) {
    bvid.muted = true;
    bvid.defaultMuted = true;
    var tryPlay = function () {
      try {
        var p = bvid.play();
        if (p && p.catch) p.catch(function () { /* autoplay blocked: the on-screen play button still works */ });
      } catch (err) { /* same: manual controls remain available */ }
    };
    if (reduced) {
      bvid.removeAttribute("autoplay");
    } else if ("IntersectionObserver" in window) {
      var vio = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) { tryPlay(); } else { bvid.pause(); }
        });
      }, { threshold: 0.35 });
      vio.observe(bvid);
    } else {
      tryPlay();
    }
    /* if the recording file itself cannot be loaded, say so in
       the caption instead of leaving a dead player */
    var bsrc = bvid.querySelector("source");
    var loadFailed = function () {
      var cap = document.getElementById("basketo-cap");
      if (cap) cap.textContent = "Screen recording could not be loaded here · home → create → explore → detail → connect wallet";
    };
    if (bsrc) bsrc.addEventListener("error", loadFailed);
    bvid.addEventListener("error", loadFailed);
  }

  /* rotating role line */
  var roles = ["Software Engineer", "Front-End Developer", "Building AI-powered products"];
  var typer = document.getElementById("typer");
  if (typer && !reduced) {
    var ri = 0, ci = roles[0].length, deleting = true, timer;
    function tick() {
      var word = roles[ri];
      if (deleting) {
        ci--;
        if (ci <= 0) { deleting = false; ri = (ri + 1) % roles.length; timer = setTimeout(tick, 420); typer.textContent = ""; return; }
      } else {
        ci++;
        if (ci >= roles[ri].length) { deleting = true; timer = setTimeout(tick, 2100); typer.textContent = roles[ri]; return; }
      }
      typer.textContent = roles[ri].slice(0, ci);
      timer = setTimeout(tick, deleting ? 34 : 62);
    }
    setTimeout(tick, 1600);
  }
})();
