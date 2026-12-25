// ============================
// 1. MOBILE NAVIGATION
// ============================

const menuToggle = document.getElementById("menu-toggle");
const nav = document.getElementById("nav");

menuToggle.addEventListener("click", function () {

    nav.classList.toggle("active");

    const isOpen = nav.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.textContent = isOpen ? "✕" : "☰";

});

// Close menu when clicking a navigation link

const navLinks = document.querySelectorAll(".nav a");

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        nav.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "☰";

    });

});


// ============================
// 2. AUTOMATIC FOOTER YEAR
// ============================

const year = document.getElementById("year");

year.textContent = new Date().getFullYear();


// ============================
// 3. CONTACT FORM
// ============================

const contactForm = document.getElementById("contact-form");
const formMessage = document.getElementById("form-message");

contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    formMessage.textContent =
        "Thanks! Your message is ready to be connected to an email service.";

    contactForm.reset();

});