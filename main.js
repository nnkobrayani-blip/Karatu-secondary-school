document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.textContent = open ? "✕" : "☰";
    });
  }
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  const form = document.getElementById("contactForm");
  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const data = new FormData(form);
      const name = data.get("name");
      const email = data.get("email");
      const subject = data.get("subject");
      const message = data.get("message");
      const body = `Name: ${name}%0AEmail: ${email}%0A%0A${encodeURIComponent(message)}`;
      const mailto = `mailto:school@example.com?subject=${encodeURIComponent(subject)}&body=${body}`;
      const output = document.getElementById("formMessage");
      output.textContent = "Your email application will open. Replace school@example.com with the school's verified email address before publishing.";
      window.location.href = mailto;
    });
  }
});