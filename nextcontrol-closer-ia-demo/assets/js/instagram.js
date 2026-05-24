document.addEventListener("DOMContentLoaded", function () {
  const simulateButton = document.querySelector("[data-simulate-dm]");
  const dmResult = document.getElementById("dmResult");

  if (!simulateButton || !dmResult) {
    return;
  }

  simulateButton.addEventListener("click", function () {
    dmResult.innerHTML = `
      <div class="dm-result-card">
        <strong>Direct enviado automaticamente</strong>
        <p>
          Oi! Vi que você comentou “tenho interesse”.
          Antes de te passar qualquer opção, me conta:
          hoje você quer trocar de celular por bateria,
          câmera, travamento, memória ou preço?
        </p>
      </div>
    `;

    simulateButton.textContent = "Direct automático enviado";
    simulateButton.disabled = true;
    simulateButton.style.opacity = "0.75";
    simulateButton.style.cursor = "not-allowed";
  });
});