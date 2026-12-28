const header = document.getElementById("header");
const progressBar = document.getElementById("progressBar");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const typingText = document.getElementById("typingText");
const year = document.getElementById("year");

if (year) year.textContent = new Date().getFullYear();

const onScroll = () => {
  const scrollY = window.scrollY;
  header.classList.toggle("scrolled", scrollY > 20);

  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = docHeight > 0 ? (scrollY / docHeight) * 100 : 0;
  progressBar.style.width = `${progress}%`;

  const sections = document.querySelectorAll("main section[id]");
  let current = "";
  sections.forEach((section) => {
    if (scrollY >= section.offsetTop - 140) current = section.id;
  });
  document.querySelectorAll(".nav-links a").forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === `#${current}`);
  });
};

window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

menuToggle.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuToggle.classList.toggle("open", open);
  menuToggle.setAttribute("aria-expanded", String(open));
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

const roles = [
  "Desenvolvedor Fullstack",
  "React & Node.js",
  "APIs RESTful",
  "Arquiteturas escaláveis",
];

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function typeLoop() {
  const current = roles[roleIndex];
  typingText.textContent = current.slice(0, charIndex);

  if (!deleting && charIndex < current.length) {
    charIndex++;
    setTimeout(typeLoop, 70);
  } else if (deleting && charIndex > 0) {
    charIndex--;
    setTimeout(typeLoop, 35);
  } else if (!deleting) {
    deleting = true;
    setTimeout(typeLoop, 1800);
  } else {
    deleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    setTimeout(typeLoop, 350);
  }
}

if (reduceMotion) {
  typingText.textContent = roles[0];
} else {
  typeLoop();
}

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);

      entry.target.querySelectorAll(".skill-bar span").forEach((bar) => {
        bar.style.width = `${bar.dataset.width}%`;
      });
    });
  },
  { threshold: 0.15 }
);

document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));
