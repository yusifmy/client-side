const toggleBtn = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");
const dropdown = document.querySelector(".dropdown");

if (toggleBtn && navLinks) {
  toggleBtn.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("show");
    toggleBtn.setAttribute("aria-expanded", isOpen);
  });
}

// Mobile: tap to open dropdown
if (dropdown) {
  dropdown.addEventListener("click", (e) => {
    if (window.innerWidth <= 780) {
      e.preventDefault();
      dropdown.classList.toggle("open");
    }
  });
}