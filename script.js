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

particlesJS("particles-js", {
  particles: {
    number: { value: 80 },
    size: { value: 3 },
    move: { speed: 2 },
    line_linked: { enable: true }
  }
});

function openProject(link) {
  window.open(link, "_blank");
}

function openResume() {
  window.open("Kewal_Resume.pdf", "_blank");
}