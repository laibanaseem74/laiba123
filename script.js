// ===== 1. Initialize AOS =====
AOS.init({ duration: 800, once: true, offset: 80 });

// ===== 2. Dark / Light mode toggle =====
const themeToggle = document.getElementById("theme-toggle");
const htmlEl = document.documentElement;

themeToggle.addEventListener("click", () => {
  const isDark = htmlEl.getAttribute("data-theme") === "dark";

  if (isDark) {
    htmlEl.removeAttribute("data-theme");
    localStorage.setItem("theme", "light");
  } else {
    htmlEl.setAttribute("data-theme", "dark");
    localStorage.setItem("theme", "dark");
  }
});

// ===== 3. Sticky navbar background on scroll =====
const siteHeader = document.getElementById("site-header");
window.addEventListener("scroll", () => {
  siteHeader.classList.toggle("scrolled", window.scrollY > 20);
});

// ===== 4. Typing effect for the hero title =====
const typedTextEl = document.getElementById("typed-text");
const titles = ["Frontend Developer", "MERN Stack Learner", "Future Software Engineer"];
let titleIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
  const currentTitle = titles[titleIndex];
  charIndex = isDeleting ? charIndex - 1 : charIndex + 1;
  typedTextEl.textContent = currentTitle.substring(0, charIndex);

  let speed = isDeleting ? 40 : 90;

  if (!isDeleting && charIndex === currentTitle.length) {
    speed = 1400;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    titleIndex = (titleIndex + 1) % titles.length;
    speed = 400;
  }

  setTimeout(typeEffect, speed);
}
typeEffect();

// ===== 5. Mobile menu toggle =====
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", () => navLinks.classList.toggle("open"));
document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => navLinks.classList.remove("open"));
});

// ===== 6. Scroll-spy: highlight active nav link =====
const sections = document.querySelectorAll("section[id]");
const navLinkEls = document.querySelectorAll(".nav-link");

const spyObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute("id");
        navLinkEls.forEach((link) => {
          link.classList.toggle("active", link.dataset.section === id);
        });
      }
    });
  },
  { rootMargin: "-40% 0px -55% 0px" }
);
sections.forEach((section) => spyObserver.observe(section));

// ===== 7. Circular skill indicators (SVG stroke-dashoffset animation) =====
// Circumference of a circle with r=52 is 2 * PI * 52 ≈ 326.7
const CIRCUMFERENCE = 2 * Math.PI * 52;

const skillCards = document.querySelectorAll(".skill-card");

const skillObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      const card = entry.target;
      const circle = card.querySelector(".circle-fill");
      const percentLabel = card.querySelector(".skill-percent");
      const percent = parseInt(circle.getAttribute("data-percent"), 10);

      // Move the stroke-dashoffset to reveal the correct percentage of the ring
      const offset = CIRCUMFERENCE - (percent / 100) * CIRCUMFERENCE;
      circle.style.strokeDashoffset = offset;

      // Animate the percentage number counting up alongside the ring
      let current = 0;
      const step = Math.max(1, Math.round(percent / 40));
      const countInterval = setInterval(() => {
        current += step;
        if (current >= percent) {
          current = percent;
          clearInterval(countInterval);
        }
        percentLabel.textContent = current + "%";
      }, 25);

      observer.unobserve(card);
    });
  },
  { threshold: 0.4 }
);
skillCards.forEach((card) => skillObserver.observe(card));

// ===== 8. Animated stat counters (About section) =====
const counters = document.querySelectorAll(".counter");

const counterObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      const counter = entry.target;
      const target = parseInt(counter.getAttribute("data-target"), 10);
      let current = 0;
      const step = Math.max(1, Math.ceil(target / 30));

      const interval = setInterval(() => {
        current += step;
        if (current >= target) {
          current = target;
          clearInterval(interval);
        }
        counter.textContent = current;
      }, 40);

      observer.unobserve(counter);
    });
  },
  { threshold: 0.6 }
);
counters.forEach((counter) => counterObserver.observe(counter));

// ===== 9. Contact form (front-end only for now) =====
const contactForm = document.getElementById("contact-form");
const formNote = document.getElementById("form-note");

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  formNote.textContent = "Thanks for reaching out! I'll get back to you soon.";
  contactForm.reset();
});

// ===== 10. Floating particle background for the Hero section =====
// A lightweight canvas animation: small glowing dots drifting slowly.
// No external library needed - this is plain Canvas API.
const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");
let particles = [];

function resizeCanvas() {
  canvas.width = canvas.offsetWidth;
  canvas.height = canvas.offsetHeight;
}

function createParticles() {
  const count = window.innerWidth < 768 ? 25 : 50;
  particles = Array.from({ length: count }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    radius: Math.random() * 2 + 1,
    speedX: (Math.random() - 0.5) * 0.3,
    speedY: (Math.random() - 0.5) * 0.3,
  }));
}

function getParticleColor() {
  // Reads the current theme's primary color so particles match light/dark mode
  return getComputedStyle(document.documentElement)
    .getPropertyValue("--color-primary")
    .trim();
}

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const color = getParticleColor();

  particles.forEach((p) => {
    p.x += p.speedX;
    p.y += p.speedY;

    // Wrap particles around the edges instead of letting them disappear
    if (p.x < 0) p.x = canvas.width;
    if (p.x > canvas.width) p.x = 0;
    if (p.y < 0) p.y = canvas.height;
    if (p.y > canvas.height) p.y = 0;

    ctx.beginPath();
    ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.globalAlpha = 0.4;
    ctx.fill();
  });

  requestAnimationFrame(animateParticles);
}

window.addEventListener("resize", () => {
  resizeCanvas();
  createParticles();
});

resizeCanvas();
createParticles();
animateParticles();

// ===== 11. Scroll progress bar =====
// Recalculates how far down the page the user has scrolled, as a percentage,
// and sets that as the width of the thin bar fixed at the top of the page.
const scrollProgress = document.getElementById("scroll-progress");

window.addEventListener("scroll", () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const percent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  scrollProgress.style.width = percent + "%";
});

// ===== 12. Custom cursor (dot + trailing ring) =====
// Detect touch devices first - phones/tablets don't have a mouse, so we skip all of this.
const isTouchDevice = "ontouchstart" in window || navigator.maxTouchPoints > 0;

if (isTouchDevice) {
  document.body.classList.add("touch-device");
} else {
  const cursorDot = document.getElementById("cursor-dot");
  const cursorRing = document.getElementById("cursor-ring");

  let mouseX = 0, mouseY = 0;   // real mouse position, updates instantly
  let ringX = 0, ringY = 0;     // ring position, eases toward the mouse each frame

  window.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    // The dot follows the mouse exactly, no lag
    cursorDot.style.left = mouseX + "px";
    cursorDot.style.top = mouseY + "px";
  });

  // This loop runs every animation frame, moving the ring a fraction of the
  // remaining distance toward the mouse each time - that's what creates the
  // smooth "trailing" feel instead of the ring snapping to the cursor.
  function animateCursorRing() {
    const ease = 0.15;
    ringX += (mouseX - ringX) * ease;
    ringY += (mouseY - ringY) * ease;
    cursorRing.style.left = ringX + "px";
    cursorRing.style.top = ringY + "px";
    requestAnimationFrame(animateCursorRing);
  }
  animateCursorRing();

  // Make the ring grow slightly whenever hovering something clickable
  const clickableSelectors = "a, button, .skill-card, .project-card";
  document.querySelectorAll(clickableSelectors).forEach((el) => {
    el.addEventListener("mouseenter", () => cursorRing.classList.add("hovering"));
    el.addEventListener("mouseleave", () => cursorRing.classList.remove("hovering"));
  });
}

// ===== 13. Project detail modal =====
const projectModal = document.getElementById("project-modal");
const modalClose = document.getElementById("modal-close");
const modalTitle = document.getElementById("modal-title");
const modalDescription = document.getElementById("modal-description");
const modalTags = document.getElementById("modal-tags");
const modalLive = document.getElementById("modal-live");
const modalCode = document.getElementById("modal-code");

document.querySelectorAll(".project-view-btn").forEach((button) => {
  button.addEventListener("click", () => {
    // Walk up to the parent .project-card to read its data-* attributes
    const card = button.closest(".project-card");

    modalTitle.textContent = card.dataset.title;
    modalDescription.textContent = card.dataset.description;
    modalLive.href = card.dataset.live;
    modalCode.href = card.dataset.code;

    // Rebuild the tag list from the comma-separated data-tags attribute
    modalTags.innerHTML = "";
    card.dataset.tags.split(",").forEach((tag) => {
      const span = document.createElement("span");
      span.textContent = tag.trim();
      modalTags.appendChild(span);
    });

    projectModal.classList.add("open");
    document.body.style.overflow = "hidden"; // prevents background scrolling while modal is open
  });
});

function closeModal() {
  projectModal.classList.remove("open");
  document.body.style.overflow = "";
}

modalClose.addEventListener("click", closeModal);

// Clicking the dark overlay (but not the modal box itself) also closes it
projectModal.addEventListener("click", (e) => {
  if (e.target === projectModal) closeModal();
});

// Pressing Escape closes it too
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeModal();
});