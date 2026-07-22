// ===============================
// Sticky Header
// ===============================

window.addEventListener("scroll", function () {
    const header = document.querySelector(".header");
    header.classList.toggle("sticky", window.scrollY > 50);
});

// ===============================
// Active Navigation
// ===============================

const navLinks = document.querySelectorAll(".navbar a");

navLinks.forEach(link => {
    link.addEventListener("click", function () {
        navLinks.forEach(nav => nav.classList.remove("active"));
        this.classList.add("active");
    });
});

// ===============================
// Claim Form Validation
// ===============================

const claimForm = document.querySelector("form");

if (claimForm) {

    claimForm.addEventListener("submit", function (e) {

        e.preventDefault();

        alert("✅ Your insurance claim has been submitted successfully!");

        claimForm.reset();

    });

}

// ===============================
// Contact Form Validation
// ===============================

const contactForm = document.querySelector(".contact-form form");

if (contactForm) {

    contactForm.addEventListener("submit", function (e) {

        e.preventDefault();

        alert("📩 Thank you! Your message has been sent.");

        contactForm.reset();

    });

}