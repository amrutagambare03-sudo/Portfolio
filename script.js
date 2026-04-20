const typingElement = document.getElementById("typingText");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const scrollProgress = document.querySelector(".scroll-progress");
const cursorGlow = document.querySelector(".cursor-glow");
const particleCanvas = document.getElementById("particles");
const revealElements = document.querySelectorAll(".reveal");
const skillMeters = document.querySelectorAll(".skill-meter");
const contactForm = document.querySelector(".contact-form");
const formNote = document.getElementById("formNote");
const magneticItems = document.querySelectorAll(".magnetic");
const visualPanel = document.querySelector(".visual-panel");

const typingPhrases = [
  "Software Engineer",
  "Web Developer",
  "Robotics Enthusiast"
];

let phraseIndex = 0;
let charIndex = 0;
let deleting = false;

function typeLoop() {
  if (!typingElement) {
    return;
  }

  const currentPhrase = typingPhrases[phraseIndex];
  typingElement.textContent = currentPhrase.slice(0, charIndex);

  let delay = deleting ? 55 : 95;

  if (!deleting && charIndex < currentPhrase.length) {
    charIndex += 1;
  } else if (deleting && charIndex > 0) {
    charIndex -= 1;
  } else if (!deleting && charIndex === currentPhrase.length) {
    deleting = true;
    delay = 1500;
  } else {
    deleting = false;
    phraseIndex = (phraseIndex + 1) % typingPhrases.length;
    delay = 280;
  }

  window.setTimeout(typeLoop, delay);
}

function toggleMenu() {
  if (!menuToggle || !navLinks) {
    return;
  }

  const open = navLinks.classList.toggle("open");
  menuToggle.classList.toggle("active", open);
  menuToggle.setAttribute("aria-expanded", String(open));
  document.body.classList.toggle("nav-open", open);
}

function closeMenu() {
  if (!menuToggle || !navLinks) {
    return;
  }

  navLinks.classList.remove("open");
  menuToggle.classList.remove("active");
  menuToggle.setAttribute("aria-expanded", "false");
  document.body.classList.remove("nav-open");
}

function updateScrollProgress() {
  if (!scrollProgress) {
    return;
  }

  const scrollTop = window.scrollY;
  const pageHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = pageHeight > 0 ? (scrollTop / pageHeight) * 100 : 0;
  scrollProgress.style.width = `${progress}%`;
}

function setRevealObserver() {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.16 }
  );

  revealElements.forEach((element) => revealObserver.observe(element));
}

function animateSkillMeters() {
  if (!skillMeters.length) {
    return;
  }

  const meterObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          return;
        }

        const meterFill = entry.target.querySelector(".bar-track span");
        const progress = entry.target.dataset.progress || "0";

        if (meterFill) {
          meterFill.style.width = `${progress}%`;
        }

        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.5 }
  );

  skillMeters.forEach((meter) => meterObserver.observe(meter));
}

function trackCursorGlow(event) {
  if (!cursorGlow || window.innerWidth < 768) {
    return;
  }

  cursorGlow.classList.add("active");
  cursorGlow.style.left = `${event.clientX}px`;
  cursorGlow.style.top = `${event.clientY}px`;
}

function setMagneticEffect() {
  magneticItems.forEach((item) => {
    item.addEventListener("mousemove", (event) => {
      const rect = item.getBoundingClientRect();
      const offsetX = event.clientX - rect.left - rect.width / 2;
      const offsetY = event.clientY - rect.top - rect.height / 2;
      item.style.transform = `translate(${offsetX * 0.08}px, ${offsetY * 0.08}px)`;
    });

    item.addEventListener("mouseleave", () => {
      item.style.transform = "";
    });
  });
}

function setHeroParallax() {
  if (!visualPanel) {
    return;
  }

  window.addEventListener("mousemove", (event) => {
    if (window.innerWidth < 980) {
      visualPanel.style.transform = "";
      return;
    }

    const x = (event.clientX / window.innerWidth - 0.5) * 10;
    const y = (event.clientY / window.innerHeight - 0.5) * -10;
    visualPanel.style.transform = `rotateX(${y * 0.35}deg) rotateY(${x * 0.45}deg)`;
  });

  window.addEventListener("mouseleave", () => {
    visualPanel.style.transform = "";
  });
}

function initParticles() {
  if (!particleCanvas) {
    return;
  }

  const context = particleCanvas.getContext("2d");
  let animationFrame = 0;
  let particles = [];
  let particleCount = window.innerWidth < 768 ? 36 : 64;

  function resizeCanvas() {
    particleCanvas.width = window.innerWidth;
    particleCanvas.height = window.innerHeight;
    particleCount = window.innerWidth < 768 ? 36 : 64;
  }

  function seedParticles() {
    particles = Array.from({ length: particleCount }, () => ({
      x: Math.random() * particleCanvas.width,
      y: Math.random() * particleCanvas.height,
      radius: Math.random() * 1.8 + 0.6,
      speedX: (Math.random() - 0.5) * 0.32,
      speedY: (Math.random() - 0.5) * 0.32,
      hue: Math.random() > 0.5 ? 195 : 260
    }));
  }

  function render() {
    context.clearRect(0, 0, particleCanvas.width, particleCanvas.height);

    particles.forEach((particle, index) => {
      particle.x += particle.speedX;
      particle.y += particle.speedY;

      if (particle.x < 0 || particle.x > particleCanvas.width) {
        particle.speedX *= -1;
      }

      if (particle.y < 0 || particle.y > particleCanvas.height) {
        particle.speedY *= -1;
      }

      context.beginPath();
      context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
      context.fillStyle = `hsla(${particle.hue}, 100%, 72%, 0.8)`;
      context.fill();

      for (let next = index + 1; next < particles.length; next += 1) {
        const other = particles[next];
        const distance = Math.hypot(particle.x - other.x, particle.y - other.y);

        if (distance < 115) {
          context.beginPath();
          context.moveTo(particle.x, particle.y);
          context.lineTo(other.x, other.y);
          context.strokeStyle = `rgba(120, 194, 255, ${0.08 - distance / 1800})`;
          context.lineWidth = 1;
          context.stroke();
        }
      }
    });

    animationFrame = window.requestAnimationFrame(render);
  }

  resizeCanvas();
  seedParticles();
  render();

  window.addEventListener("resize", () => {
    window.cancelAnimationFrame(animationFrame);
    resizeCanvas();
    seedParticles();
    render();
  });
}

function handleFormSubmit(event) {
  event.preventDefault();

  if (!formNote || !contactForm) {
    return;
  }

  formNote.textContent = "Thanks for reaching out. This demo form is ready for backend integration.";
  contactForm.reset();
}

if (menuToggle) {
  menuToggle.addEventListener("click", toggleMenu);
}

if (navLinks) {
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });
}

if (contactForm) {
  contactForm.addEventListener("submit", handleFormSubmit);
}

window.addEventListener("scroll", updateScrollProgress, { passive: true });
window.addEventListener("mousemove", trackCursorGlow);
window.addEventListener("mouseleave", () => {
  if (cursorGlow) {
    cursorGlow.classList.remove("active");
  }
});

typeLoop();
updateScrollProgress();
setRevealObserver();
animateSkillMeters();
setMagneticEffect();
setHeroParallax();
initParticles();
