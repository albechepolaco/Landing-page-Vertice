const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

menuButton.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", isOpen);
  menuButton.textContent = isOpen ? "✕" : "☰";
});

nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.textContent = "☰";
  });
});

// Troque pelo número real da loja, com código do país e DDD.
const whatsappNumber = "5598999999999";
document.querySelector(".whatsapp-link").href =
  `https://wa.me/${whatsappNumber}?text=${encodeURIComponent("Olá! Vi o site da Vértice e gostaria de conhecer as peças.")}`;
