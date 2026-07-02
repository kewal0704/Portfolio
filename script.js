const texts = [
  "Welcome to My Portfolio",
  "AI Developer",
  "Full Stack Developer",
  "Problem Solver"
];

let index = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
  const typingElement = document.querySelector(".typing");
  if (!typingElement) return;

  let currentText = texts[index];

  if (!isDeleting) {
    typingElement.textContent = currentText.substring(0, charIndex++);
    if (charIndex > currentText.length) {
      isDeleting = true;
      setTimeout(typeEffect, 1000);
      return;
    }
  } else {
    typingElement.textContent = currentText.substring(0, charIndex--);
    if (charIndex === 0) {
      isDeleting = false;
      index = (index + 1) % texts.length;
    }
  }

  setTimeout(typeEffect, 100);
}

window.onload = function () {
  typeEffect();
};

/* ---------- Scroll-reveal animation ---------- */
const revealEls = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // stagger each element slightly so cards don't pop in all at once
        entry.target.style.transitionDelay = `${i * 100}ms`;
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

revealEls.forEach((el) => revealObserver.observe(el));

/* ---------- Cursor-following spotlight glow on cards ---------- */
document.querySelectorAll(".card").forEach((card) => {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.setProperty("--mx", `${x}px`);
    card.style.setProperty("--my", `${y}px`);
  });
});

particlesJS("particles-js", {
  particles: {
    number: { value: 80 },
    size: { value: 3 },
    move: { speed: 2 },
    line_linked: { enable: true }
  }
});

/* ---------- Scroll progress bar ---------- */
const progressBar = document.querySelector(".progress-bar");
window.addEventListener("scroll", () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const percent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  progressBar.style.width = `${percent}%`;
});

/* ---------- Custom cursor: dot snaps instantly, ring eases behind it ---------- */
const cursorDot = document.querySelector(".cursor-dot");
const cursorRing = document.querySelector(".cursor-ring");
let mouseX = 0, mouseY = 0;
let ringX = 0, ringY = 0;

window.addEventListener("mousemove", (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursorDot.style.left = `${mouseX}px`;
  cursorDot.style.top = `${mouseY}px`;
});

function animateRing() {
  ringX += (mouseX - ringX) * 0.15;
  ringY += (mouseY - ringY) * 0.15;
  cursorRing.style.left = `${ringX}px`;
  cursorRing.style.top = `${ringY}px`;
  requestAnimationFrame(animateRing);
}
animateRing();

document.querySelectorAll("a, .card").forEach((el) => {
  el.addEventListener("mouseenter", () => cursorRing.classList.add("hovered"));
  el.addEventListener("mouseleave", () => cursorRing.classList.remove("hovered"));
});

/* ---------- Section heading underline draw-in on scroll ---------- */
const headingEls = document.querySelectorAll(".projects h2, .contact h2");
const headingObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("underline-visible");
        headingObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.5 }
);
headingEls.forEach((el) => headingObserver.observe(el));

function openProject(link) {
  window.open(link, "_blank");
}

function openResume() {
  window.open("Kewal_Resume.pdf", "_blank");
}
