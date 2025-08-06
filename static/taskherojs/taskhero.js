// === Main JS (shared across all pages) ===

document.addEventListener("DOMContentLoaded", () => {
  console.log("TaskHero site loaded");

  // Example: highlight nav link if it matches current URL
  const links = document.querySelectorAll(".nav-links a");
  links.forEach(link => {
    if (link.href === window.location.href) {
      link.classList.add("active-link");
    }
  });
});

// === Landing Page JS ===
document.addEventListener("DOMContentLoaded", () => {
  const cta = document.querySelector(".landing-cta-button");

  if (cta) {
    cta.addEventListener("click", () => {
      console.log("CTA button clicked — redirecting to signup.");
    });
  }
});
