document.addEventListener("DOMContentLoaded", function () {
  configurarChatWhatsApp();
});

function configurarChatWhatsApp() {
  const input = document.querySelector(".chat-input input");
  const button = document.querySelector(".chat-input button");
  const chatBody = document.querySelector(".chat-body");

  if (!input || !button || !chatBody) {
    return;
  }

  button.addEventListener("click", enviarMensagemCliente);

  input.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
      enviarMensagemCliente();
    }
  });

  function enviarMensagemCliente() {
    const texto = input.value.trim();

    if (!texto) {
      return;
    }

    adicionarMensagem("user", texto);
    input.value = "";

    setTimeout(function () {
      responderWhatsApp(texto);
    }, 700);
  }

  function responderWhatsApp(textoCliente) {
    const texto = textoCliente.toLowerCase();

    if (
      texto.includes("preço") ||
      texto.includes("valor") ||
      texto.includes("quanto") ||
      texto.includes("custa")
    ) {
      adicionarMensagem(
        "bot",
        "Te explico sim. Para eu não te passar uma opção errada: hoje você procura celular por menor preço, bateria forte, câmera boa ou desempenho sem travar?"
      );
      return;
    }

    if (
      texto.includes("bom") ||
      texto.includes("barato") ||
      texto.includes("custo")
    ) {
      adicionarMensagem(
        "bot",
        "Perfeito. Você quer o mais barato possível ou o melhor custo-benefício para não ter dor de cabeça com travamento e bateria?"
      );
      return;
    }

    if (
      texto.includes("trava") ||
      texto.includes("lento") ||
      texto.includes("travando")
    ) {
      adicionarMensagem(
        "bot",
        "Entendi. Travamento incomoda bastante. Isso atrapalha mais no WhatsApp, nos aplicativos, nas fotos ou no trabalho?"
      );
      return;
    }

    if (
      texto.includes("bateria") ||
      texto.includes("descarrega") ||
      texto.includes("carga")
    ) {
      adicionarMensagem(
        "bot",
        "Certo. Você precisa de um aparelho que aguente o dia todo ou usa mais em horários específicos?"
      );
      return;
    }

    if (
      texto.includes("camera") ||
      texto.includes("câmera") ||
      texto.includes("foto") ||
      texto.includes("vídeo")
    ) {
      adicionarMensagem(
        "bot",
        "Boa. Nesse caso eu te indicaria olhar modelos com câmera melhor. Você usa mais para fotos pessoais, redes sociais ou trabalho?"
      );
      return;
    }

    if (
      texto.includes("parcelado") ||
      texto.includes("parcela") ||
      texto.includes("12x") ||
      texto.includes("cartão")
    ) {
      adicionarMensagem(
        "bot",
        "Ótimo. Trabalhamos com opções parceladas. Para eu te direcionar melhor: você quer uma parcela menor ou um aparelho mais forte para durar mais?"
      );
      return;
    }

    if (
      texto.includes("garantia") ||
      texto.includes("nota") ||
      texto.includes("novo") ||
      texto.includes("usado")
    ) {
      adicionarMensagem(
        "bot",
        "Boa pergunta. A loja pode te orientar sobre garantia, procedência e melhor opção conforme seu uso. Você procura aparelho novo, seminovo ou quer comparar os dois?"
      );
      return;
    }

    if (
      texto.includes("quero") ||
      texto.includes("manda") ||
      texto.includes("opção") ||
      texto.includes("opções")
    ) {
      adicionarMensagem(
        "system",
        "Lead com intenção de compra. Próxima ação: enviar opções ou encaminhar para vendedor."
      );

      setTimeout(function () {
        adicionarMensagem(
          "bot",
          "Perfeito. Vou separar duas opções para você: uma mais econômica e outra com melhor desempenho. Assim você compara sem perder tempo."
        );
      }, 700);

      return;
    }

    adicionarMensagem(
      "bot",
      "Entendi. Para eu te ajudar melhor: o que mais pesa na sua escolha hoje — preço, bateria, câmera, memória ou desempenho?"
    );
  }

  function adicionarMensagem(tipo, texto) {
    const mensagem = document.createElement("div");
    mensagem.className = `message ${tipo}`;
    mensagem.textContent = texto;

    chatBody.appendChild(mensagem);
    chatBody.scrollTop = chatBody.scrollHeight;
  }
}