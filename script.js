
// Mobile Navigation
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");

    menuToggle.setAttribute(
        "aria-expanded",
        String(isOpen)
    );
});

// Close mobile menu after clicking a link
document.querySelectorAll("#navLinks a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
    });
});

// Automatically update copyright year
document.getElementById("year").textContent =
    new Date().getFullYear();

// Contact Form
const form = document.getElementById("contactForm");
const status = document.getElementById("formStatus");

// WhatsApp number: India country code + mobile number
const WHATSAPP_NUMBER = "919177139739";

// Get form information
function getMessage() {
    return {
        name: document.getElementById("name").value.trim(),
        email: document.getElementById("email").value.trim(),
        subject: document.getElementById("subject").value.trim(),
        message: document.getElementById("message").value.trim()
    };
}

// Send message through Email
form.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!form.reportValidity()) return;

    const data = getMessage();

    const body = `Hi Mojesh,

${data.message}

From: ${data.name}
Reply email: ${data.email}`;

    const mailto =
        `mailto:mojeshn246@gmail.com?subject=${encodeURIComponent(data.subject)}&body=${encodeURIComponent(body)}`;

    status.textContent =
        "Opening your email application...";

    window.location.href = mailto;
});

// Send message through WhatsApp
document
    .getElementById("whatsappSubmit")
    .addEventListener("click", () => {

        if (!form.reportValidity()) return;

        const data = getMessage();

        const text = `Hello Mojesh,

${data.message}

Name: ${data.name}
Email: ${data.email}
Subject: ${data.subject}`;

        const url =
            `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

        status.textContent =
            "Opening WhatsApp...";

        window.open(url, "_blank", "noopener,noreferrer");
    });