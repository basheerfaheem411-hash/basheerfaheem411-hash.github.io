// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const navItems = document.querySelectorAll(".nav-link");

menuToggle.addEventListener("click", function () {
  const isOpen = navLinks.classList.toggle("show");
  menuToggle.setAttribute("aria-expanded", isOpen);
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
});

// Close the mobile menu after selecting a section
navItems.forEach(function (link) {
  link.addEventListener("click", function () {
    navLinks.classList.remove("show");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Highlight the current navigation link while scrolling
const sections = document.querySelectorAll("main section[id]");
window.addEventListener("scroll", function () {
  let currentSection = "home";

  sections.forEach(function (section) {
    if (window.scrollY >= section.offsetTop - 140) {
      currentSection = section.id;
    }
  });

  navItems.forEach(function (link) {
    link.classList.toggle("active", link.getAttribute("href") === "#" + currentSection);
  });
});

// Update copyright year automatically
document.getElementById("year").textContent = new Date().getFullYear();

// Front-end contact form demo
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const visitorName = document.getElementById("name").value.trim();
  if (!visitorName) {
    formMessage.textContent = "Please enter your name.";
    return;
  }

  formMessage.textContent = "Thank you, " + visitorName + "! Your message is ready. Connect a form backend to receive submissions.";
  contactForm.reset();
});
