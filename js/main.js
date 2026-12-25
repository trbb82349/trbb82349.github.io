// 1) 바닥글 연도 자동 표시
var yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

// 2) 스크롤하면 상단 메뉴 아래에 선 표시
var header = document.querySelector(".site-header");
if (header) {
  window.addEventListener("scroll", function () {
    header.classList.toggle("scrolled", window.scrollY > 8);
  }, { passive: true });
}

// 3) 모바일 메뉴 열고 닫기
var toggle = document.querySelector(".nav-toggle");
var links = document.getElementById("nav-links");
if (toggle && links) {
  toggle.addEventListener("click", function () {
    var open = links.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open);
  });
  links.addEventListener("click", function (e) {
    if (e.target.tagName === "A") {
      links.classList.remove("open");
      toggle.setAttribute("aria-expanded", false);
    }
  });
}

// 4) 카드가 화면에 들어오면 살짝 떠오르게
var items = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  items.forEach(function (el) { io.observe(el); });
} else {
  items.forEach(function (el) { el.classList.add("visible"); });
}

// 5) 첫 화면 숫자가 0부터 올라가게 (움직임 줄이기 설정이면 그대로)
var counters = document.querySelectorAll("[data-count]");
if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  counters.forEach(function (el) {
    var end = +el.getAttribute("data-count"), n = 0;
    el.textContent = "0";
    var timer = setInterval(function () {
      n += 1; el.textContent = n;
      if (n >= end) clearInterval(timer);
    }, Math.max(60, 700 / end));
  });
}
