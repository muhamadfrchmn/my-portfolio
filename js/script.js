// Setiap fitur punya fungsinya sendiri. Tambah fitur baru lalu panggil di bagian bawah.

function renderIcons() {
  window.lucide?.createIcons();
}

function setCurrentYear() {
  document.querySelector("#year").textContent = new Date().getFullYear();
}

function setupMobileMenu() {
  const toggle = document.querySelector("#menu-toggle");
  const menu = document.querySelector("#nav-links");

  function setOpen(isOpen) {
    menu.classList.toggle("open", isOpen);
    toggle.setAttribute("aria-expanded", String(isOpen));
    toggle.setAttribute(
      "aria-label",
      isOpen ? "Tutup navigasi" : "Buka navigasi",
    );
    toggle.innerHTML = `<i data-lucide="${isOpen ? "x" : "menu"}"></i>`;
    renderIcons();
  }

  document.addEventListener("click", (event) => {
    if (event.target.closest("#menu-toggle")) {
      setOpen(!menu.classList.contains("open"));
    } else if (
      event.target.closest("#nav-links a") ||
      !event.target.closest("#nav-links")
    ) {
      if (menu.classList.contains("open")) setOpen(false);
    }
  });
}

function setupHeaderShadow() {
  const header = document.querySelector(".header");
  const update = () => header.classList.toggle("scrolled", window.scrollY > 20);
  window.addEventListener("scroll", update, { passive: true });
  update();
}

function setupRevealAnimation() {
  if (!("IntersectionObserver" in window)) return;
  document.documentElement.classList.add("js");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.12 },
  );

  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
}

function setupActiveNav() {
  if (!("IntersectionObserver" in window)) return;
  const links = document.querySelectorAll(".nav-link");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((link) =>
          link.classList.toggle("active", link.hash === `#${entry.target.id}`),
        );
      });
    },
    { rootMargin: "-35% 0px -55% 0px" },
  );

  document
    .querySelectorAll("main section[id]")
    .forEach((section) => observer.observe(section));
}

renderIcons();
setCurrentYear();
setupMobileMenu();
setupHeaderShadow();
setupRevealAnimation();
setupActiveNav();
