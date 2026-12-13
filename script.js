// =========================
// MENÚ PARA CELULARES
// =========================

const menuToggle = document.getElementById("menu-toggle");
const nav = document.getElementById("nav");

function closeMenu() {
  nav.classList.remove("active");
  menuToggle.textContent = "☰";
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Abrir menú");
}

menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("active");

  menuToggle.textContent = isOpen ? "✕" : "☰";

  menuToggle.setAttribute("aria-expanded", String(isOpen));

  menuToggle.setAttribute("aria-label", isOpen ? "Cerrar menú" : "Abrir menú");
});

document.querySelectorAll(".nav a").forEach((link) => {
  link.addEventListener("click", closeMenu);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeMenu();
  }
});

const phoneNumber = "";

const message = "Hola, me gustaría recibir información para agendar una cita.";

const demoDialog = document.getElementById("demo-dialog");

document.querySelectorAll("[data-whatsapp]").forEach((button) => {
  button.addEventListener("click", () => {
    if (!/^506\d{8}$/.test(phoneNumber)) {
      demoDialog.showModal();
      return;
    }

    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank", "noopener,noreferrer");
  });
});

// =========================
// AÑO AUTOMÁTICO
// =========================

document.getElementById("year").textContent = new Date().getFullYear();
