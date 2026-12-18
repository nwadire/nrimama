/* NRI MAMA'S KITCHEN — shared mobile navigation */

function toggleMenu() {
  const nav = document.getElementById("navLinks");
  const toggle = document.querySelector(".hamburger");
  if (!nav) return;

  if (nav.classList.contains("active")) {
    closeMenu();
    return;
  }

  const body = document.body;
  body.dataset.menuScrollY = String(window.scrollY);
  body.dataset.menuPosition = body.style.position;
  body.dataset.menuTop = body.style.top;
  body.dataset.menuWidth = body.style.width;
  body.dataset.menuOverflow = body.style.overflow;
  body.style.position = "fixed";
  body.style.top = `-${body.dataset.menuScrollY}px`;
  body.style.width = "100%";
  body.style.overflow = "hidden";
  nav.classList.add("active");

  if (toggle) {
    toggle.setAttribute("aria-expanded", "true");
    toggle.setAttribute("aria-label", "Close navigation");
  }
}

function closeMenu() {
  const nav = document.getElementById("navLinks");
  const toggle = document.querySelector(".hamburger");
  if (!nav || !nav.classList.contains("active")) return;

  const body = document.body;
  const scrollY = Number(body.dataset.menuScrollY || 0);
  body.classList.remove("menu-open");
  body.style.position = body.dataset.menuPosition || "";
  body.style.top = body.dataset.menuTop || "";
  body.style.width = body.dataset.menuWidth || "";
  body.style.overflow = body.dataset.menuOverflow || "";
  delete body.dataset.menuScrollY;
  delete body.dataset.menuPosition;
  delete body.dataset.menuTop;
  delete body.dataset.menuWidth;
  delete body.dataset.menuOverflow;
  nav.classList.remove("active");

  if (toggle) {
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open navigation");
    if (window.innerWidth <= 768) toggle.focus();
  }

  window.scrollTo({ top: scrollY, behavior: "auto" });
}

const primaryNavigation = document.getElementById("navLinks");

if (primaryNavigation) {
  primaryNavigation.addEventListener("click", event => {
    if (event.target === primaryNavigation || event.target.closest("a")) closeMenu();
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeMenu();
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 768) closeMenu();
  });
}
