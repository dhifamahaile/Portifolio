/*!
 * Start Bootstrap - Grayscale (customized)
 * Licensed under MIT
 */

document.addEventListener("DOMContentLoaded", () => {
  // Navbar shrink
  const navbarShrink = () => {
    const navbar = document.querySelector("#mainNav");
    if (navbar) {
      navbar.classList.toggle("navbar-shrink", window.scrollY > 0);
    }
  };

  navbarShrink();
  window.addEventListener("scroll", navbarShrink);

  // ScrollSpy
  const mainNav = document.querySelector("#mainNav");
  if (mainNav) {
    new bootstrap.ScrollSpy(document.body, {
      target: "#mainNav",
      rootMargin: "0px 0px -40%",
    });
  }

  // Collapse responsive navbar on link click
  const navbarToggler = document.querySelector(".navbar-toggler");
  document.querySelectorAll("#navbarResponsive .nav-link").forEach((item) => {
    item.addEventListener("click", () => {
      if (window.getComputedStyle(navbarToggler).display !== "none") {
        navbarToggler.click();
      }
    });
  });

  // Animate on scroll
  const animateOnScroll = () => {
    const elements = document.querySelectorAll(".animate-on-scroll");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            // observer.unobserve(entry.target); // uncomment for one-time animation
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -10% 0px" },
    );
    elements.forEach((el) => observer.observe(el));
  };

  animateOnScroll();

  // Form handling: validation + AJAX submit
  // Form handling: validation + AJAX submit
  const form = document.querySelector(".form-signup");
  if (form) {
    const emailInput = form.querySelector('input[type="email"]');

    // Reliable email regex
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    form.addEventListener("submit", async (e) => {
      e.preventDefault();

      // Reuse or create message div
      let messageDiv = form.querySelector("#form-message");
      if (!messageDiv) {
        messageDiv = document.createElement("div");
        messageDiv.id = "form-message";
        messageDiv.className = "mt-3 fw-bold"; // already bold
        form.appendChild(messageDiv);
      }

      // Reset styles and content
      messageDiv.textContent = "";
      messageDiv.className = "mt-3 fw-bold";

      const emailValue = emailInput.value.trim();

      // Validation
      if (!emailValue) {
        messageDiv.textContent = "Please enter your email address.";
        messageDiv.style.color = "#dc3545"; // deep red
        emailInput.focus();
        return;
      }

      if (!emailRegex.test(emailValue)) {
        messageDiv.textContent = "Please enter a valid email address.";
        messageDiv.style.color = "#dc3545"; // deep red
        emailInput.focus();
        return;
      }

      // Submission
      try {
        const response = await fetch(form.action, {
          method: "POST",
          body: new FormData(form),
          headers: { Accept: "application/json" },
        });

        if (response.ok) {
          messageDiv.textContent = "Message sent successfully!";
          messageDiv.style.color = "#198754"; // Bootstrap success green
          form.reset();
        } else {
          throw new Error();
        }
      } catch {
        messageDiv.textContent = "Error sending message. Please try again.";
        messageDiv.style.color = "#dc3545"; // deep red for network errors too
      }

      // Auto-clear after 5 seconds
      setTimeout(() => {
        messageDiv.textContent = "";
        messageDiv.style.color = "";
      }, 5000);
    });

    // Real-time feedback
    emailInput.addEventListener("input", () => {
      if (
        emailInput.value.trim() &&
        !emailRegex.test(emailInput.value.trim())
      ) {
        emailInput.classList.add("is-invalid");
      } else {
        emailInput.classList.remove("is-invalid");
      }
    });
  }
});
