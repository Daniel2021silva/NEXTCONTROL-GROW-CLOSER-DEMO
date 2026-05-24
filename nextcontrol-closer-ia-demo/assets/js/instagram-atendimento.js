document.addEventListener("DOMContentLoaded", function () {
  iniciarComentariosInstagram();
  iniciarDirectInstagram();
});

function iniciarComentariosInstagram() {
  const input = document.getElementById("commentInput");
  const button = document.getElementById("simulateComment");
  const area = document.getElementById("newCommentArea");
  const directChat = document.getElementById("instagramDirectChat");

  if (!input || !button || !area || !directChat) return;

  button.addEventListener("click", responderComentario);

  input.addEventListener("keydown", function (event) {
    if (event.key === "Enter") responderComentario();
  });

  function responderComentario() {
    const texto = input.value.trim();

    if (!texto) return;

    adicionarComentario("cliente_novo", texto, false);

    const respostaPublica = gerarRespostaPublica(texto);

    setTimeout(function () {
      adicionarComentario("loja_celulares", respostaPublica, true);
      abrirDirectPelaNova(texto);
    }, 650);

    input.value = "";
  }

  function gerarRespostaPublica(textoCliente) {
    const texto = normalizar(textoCliente);

    if (tem(texto, ["preco", "preço", "valor", "quanto"])) {
      return "Te explico sim 😊 Vou te chamar no Direct para entender teu uso e te mandar a opção certa, sem te jogar preço seco.";
    }

    if (tem(texto, ["trava", "travando", "lento"])) {
      return "Te chamei no Direct. Se o problema é travamento, vou te mostrar opções que fazem sentido para teu uso.";
    }

    if (tem(texto, ["bateria", "descarrega"])) {
      return "Bateria fraca incomoda mesmo. Te chamei no Direct para ver uma opção que aguente melhor teu dia.";
    }

    if (tem(texto, ["quero", "interesse", "me chama", "chama"])) {
      return "Te chamei no Direct 😊 Vou entender tua necessidade e te mandar duas opções objetivas.";
    }

    return "Te chamei no Direct 😊 Vou entender teu caso e te mandar a melhor opção.";
  }

  function abrirDirectPelaNova(textoCliente) {
    adicionarMensagemDirect(
      "system",
      "Novo comentário capturado no Instagram. NOVA iniciou atendimento no Direct."
    );

    setTimeout(function () {
      adicionarMensagemDirect(
        "bot",
        "Oi! Vi teu comentário no post da loja. Para eu te ajudar certo: você quer trocar por travamento, bateria, câmera, memória ou preço?"
      );
    }, 600);

    setTimeout(function () {
      const texto = normalizar(textoCliente);

      if (tem(texto, ["preco", "preço", "valor", "quanto"])) {
        adicionarMensagemDirect(
          "bot",
          "Antes de te passar valor, me diz uma coisa: você procura o menor preço possível ou quer resolver algum problema do celular atual?"
        );
      } else if (tem(texto, ["trava", "travando", "lento"])) {
        adicionarMensagemDirect(
          "bot",
          "Vi que você comentou sobre travamento. Isso atrapalha mais no WhatsApp, no trabalho ou no uso do dia a dia?"
        );
      } else if (tem(texto, ["bateria", "descarrega"])) {
        adicionarMensagemDirect(
          "bot",
          "Se o problema é bateria, eu já vou evitar te indicar aparelho fraco. Você usa bastante fora de casa?"
        );
      } else {
        adicionarMensagemDirect(
          "bot",
          "Vou ser objetiva: prefere uma opção mais econômica ou uma mais forte para durar mais?"
        );
      }
    }, 1300);
  }

  function adicionarComentario(usuario, texto, ia) {
    const div = document.createElement("div");
    div.className = ia ? "comment-row ai-comment" : "comment-row";
    div.innerHTML = `<strong>${usuario}:</strong> <span>${texto}</span>`;
    area.appendChild(div);
  }

  function adicionarMensagemDirect(tipo, texto) {
    const msg = document.createElement("div");
    msg.className = `message ${tipo}`;
    msg.textContent = texto;
    directChat.appendChild(msg);
    directChat.scrollTop = directChat.scrollHeight;
  }
}

function iniciarDirectInstagram() {
  const input = document.getElementById("directInput");
  const button = document.getElementById("sendDirect");
  const chat = document.getElementById("instagramDirectChat");

  if (!input || !button || !chat) return;

  button.addEventListener("click", enviarDirect);

  input.addEventListener("keydown", function (event) {
    if (event.key === "Enter") enviarDirect();
  });

  function enviarDirect() {
    const texto = input.value.trim();
    if (!texto) return;

    adicionar("user", texto);
    input.value = "";

    setTimeout(function () {
      responderDirect(texto);
    }, 700);
  }

  function responderDirect(textoCliente) {
    const texto = normalizar(textoCliente);

    if (tem(texto, ["trabalho", "whatsapp", "venda", "cliente"])) {
      return adicionar(
        "bot",
        "Perfeito. Então eu não te indicaria o mais básico. Para trabalho, o ideal é uma opção com mais desempenho. Você prefere pagar à vista ou parcelado?"
      );
    }

    if (tem(texto, ["parcelado", "parcela", "cartao", "cartão", "12x"])) {
      adicionar(
        "system",
        "NOVA qualificou: uso profissional + parcelamento. Encaminhando para MAX."
      );

      setTimeout(function () {
        adicionar(
          "bot closer-message",
          "MAX: Pelo teu caso, eu te mostraria duas opções: Samsung A15 em 12x de R$ 99,90 ou Moto G84 em 12x de R$ 133,25. Se couber na parcela, o Moto G84 é melhor para trabalho. Quer ver disponibilidade na Loja Centro ou Bairro?"
        );
      }, 800);

      return;
    }

    if (tem(texto, ["caro", "pesado", "muito"])) {
      return adicionar(
        "bot closer-message",
        "MAX: Entendo. Então eu iria pela opção econômica primeiro. O Samsung A15 resolve bem o básico e não pesa tanto na parcela. Posso reservar essa opção para você ver na loja?"
      );
    }

    if (tem(texto, ["centro", "bairro"])) {
      return adicionar(
        "system",
        "Fechamento encaminhado: cliente escolheu unidade. Próxima ação: confirmar disponibilidade e pagamento."
      );
    }

    if (tem(texto, ["quero", "manda", "pode", "reserva", "fechar"])) {
      return adicionar(
        "bot closer-message",
        "MAX: Perfeito. Para avançar, me confirma só duas coisas: prefere retirar na Loja Centro ou Loja Bairro? E pagamento seria cartão, PIX ou quer parcelamento?"
      );
    }

    adicionar(
      "bot",
      "Entendi. Para eu avançar com você: sua prioridade é menor preço, bateria, desempenho ou câmera?"
    );
  }

  function adicionar(tipo, texto) {
    const msg = document.createElement("div");
    msg.className = `message ${tipo}`;
    msg.textContent = texto;
    chat.appendChild(msg);
    chat.scrollTop = chat.scrollHeight;
  }
}

function normalizar(texto) {
  return texto.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

function tem(texto, palavras) {
  return palavras.some(function (palavra) {
    return texto.includes(normalizar(palavra));
  });
}