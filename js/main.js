const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

const toggle = document.querySelector(".nav-toggle");
const nav = document.getElementById("nav-links");
if (toggle && nav) {
  function setMenu(open) {
    nav.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
  }
  toggle.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
  document.addEventListener("click", event => {
    if (!toggle.contains(event.target)) setMenu(false);
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && nav.classList.contains("open")) {
      setMenu(false);
      toggle.focus();
    }
  });

  const anchors = [...nav.querySelectorAll("a")];
  const sections = anchors.map(link => document.querySelector(link.hash));
  function highlightSection() {
    const current = sections.findLastIndex(section => section.getBoundingClientRect().top <= 110);
    anchors.forEach((link, i) => {
      if (i === current) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  }
  window.addEventListener("scroll", highlightSection, { passive: true });
  window.addEventListener("resize", highlightSection);
  highlightSection();
}

const filters = document.querySelector(".filters");
if (filters) {
  const cards = document.querySelectorAll(".project-card");
  filters.hidden = false;
  filters.addEventListener("click", event => {
    const selected = event.target.closest("button");
    if (!selected) return;
    const field = selected.dataset.filter;
    filters.querySelectorAll("button").forEach(button => {
      button.setAttribute("aria-pressed", String(button === selected));
    });
    cards.forEach(card => {
      card.hidden = field !== "all" && !card.dataset.category.split(" ").includes(field);
    });
  });
}
