import "./style.css";

// Scroll reveal
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.1, rootMargin: "0px 0px -60px 0px" },
);

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

// Nav background on scroll
const nav = document.querySelector("nav");
window.addEventListener(
  "scroll",
  () => {
    if (window.scrollY > 50) {
      nav.style.background = "rgba(10,11,15,0.92)";
    } else {
      nav.style.background = "rgba(10,11,15,0.7)";
    }
  },
  { passive: true },
);
