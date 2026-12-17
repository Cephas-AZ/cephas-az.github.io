/* =========================================================
   PORTFOLIO — Interactions JavaScript
   ========================================================= */

/* ---------- 1. Texte qui s'écrit tout seul ---------- */
// ✏️ À MODIFIER : les phrases qui défilent sous ton nom
const roles = [
  "Développeur Web",
  "Étudiant en informatique",
  "Passionné de code",
  "Créateur de solutions",
];

const typedEl = document.getElementById("typed");
let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function typeLoop() {
  const current = roles[roleIndex];

  if (deleting) {
    charIndex--;
  } else {
    charIndex++;
  }

  typedEl.textContent = current.slice(0, charIndex);

  let delay = deleting ? 50 : 100; // effacer va plus vite qu'écrire

  if (!deleting && charIndex === current.length) {
    delay = 1800;        // pause quand le mot est complet
    deleting = true;
  } else if (deleting && charIndex === 0) {
    deleting = false;
    roleIndex = (roleIndex + 1) % roles.length; // mot suivant
    delay = 400;
  }

  setTimeout(typeLoop, delay);
}

typeLoop();

/* ---------- 2. Mode clair / sombre ---------- */
const root = document.documentElement;
const themeBtn = document.getElementById("theme-toggle");

// On retient le choix du visiteur (si le navigateur le permet)
try {
  const saved = localStorage.getItem("theme");
  if (saved) root.dataset.theme = saved;
} catch (e) { /* stockage indisponible : on garde le thème par défaut */ }

themeBtn.addEventListener("click", () => {
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = next;
  try { localStorage.setItem("theme", next); } catch (e) {}
});

/* ---------- 3. Menu mobile (burger) ---------- */
const burger = document.getElementById("nav-burger");
const menu = document.getElementById("nav-menu");

burger.addEventListener("click", () => {
  burger.classList.toggle("open");
  menu.classList.toggle("open");
});

// Fermer le menu quand on clique sur un lien
document.querySelectorAll(".nav__link").forEach((link) => {
  link.addEventListener("click", () => {
    burger.classList.remove("open");
    menu.classList.remove("open");
  });
});

/* ---------- 4. Bordure du header au défilement ---------- */
const header = document.getElementById("header");

window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 20);
});

/* ---------- 5. Lien actif selon la section visible ---------- */
const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".nav__link");

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((link) => {
          link.classList.toggle(
            "active",
            link.getAttribute("href") === "#" + entry.target.id
          );
        });
      }
    });
  },
  { rootMargin: "-45% 0px -50% 0px" } // la section au milieu de l'écran
);

sections.forEach((section) => sectionObserver.observe(section));

/* ---------- 6. Apparition des éléments au défilement ---------- */
const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target); // l'animation ne se joue qu'une fois
      }
    });
  },
  { threshold: 0.15 }
);

document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

/* ---------- 7. Année automatique dans le footer ---------- */
document.getElementById("year").textContent = new Date().getFullYear();
