document.addEventListener("DOMContentLoaded", function () {
  marcarMenuAtivo();
  animarCards();
  prepararBotoesDemo();
});

function marcarMenuAtivo() {
  const paginaAtual = window.location.pathname.split("/").pop() || "index.html";
  const links = document.querySelectorAll(".menu a");

  links.forEach(function (link) {
    const destino = link.getAttribute("href");

    if (destino === paginaAtual) {
      link.classList.add("active-link");
    }
  });
}

function animarCards() {
  const elementos = document.querySelectorAll(
    ".feature-card, .dash-card, .plan-card, .metric-card, .mini-card, .proposal-highlight"
  );

  elementos.forEach(function (item, index) {
    item.style.opacity = "0";
    item.style.transform = "translateY(18px)";
    item.style.transition = "0.45s ease";

    setTimeout(function () {
      item.style.opacity = "1";
      item.style.transform = "translateY(0)";
    }, 90 * index);
  });
}

function prepararBotoesDemo() {
  const botoes = document.querySelectorAll("[data-demo-alert]");

  botoes.forEach(function (botao) {
    botao.addEventListener("click", function () {
      alert("Essa é uma simulação visual da demo NextControl Closer IA.");
    });
  });
}