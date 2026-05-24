document.addEventListener("DOMContentLoaded", function () {
  iniciarCloserComFechamento();
});

function iniciarCloserComFechamento() {
  const input = document.querySelector(".chat-input input");
  const button = document.querySelector(".chat-input button");
  const chatBody = document.querySelector(".chat-body");

  if (!input || !button || !chatBody) return;

  const oferta = {
    economica: {
      nome: "Samsung A15",
      preco: "R$ 1.199",
      parcela: "12x de R$ 99,90",
      uso: "boa opção para WhatsApp, redes sociais e uso diário"
    },
    forte: {
      nome: "Moto G84",
      preco: "R$ 1.599",
      parcela: "12x de R$ 133,25",
      uso: "melhor para quem quer desempenho, bateria e mais durabilidade"
    },
    seminovo: {
      nome: "iPhone 11 Seminovo",
      preco: "R$ 1.899",
      parcela: "12x de R$ 158,25",
      uso: "opção para quem quer iPhone com custo menor"
    }
  };

  button.addEventListener("click", enviarMensagem);
  input.addEventListener("keydown", function (event) {
    if (event.key === "Enter") enviarMensagem();
  });

  function enviarMensagem() {
    const texto = input.value.trim();
    if (!texto) return;

    adicionarMensagem("user", texto);
    input.value = "";

    mostrarDigitando("MAX está digitando...");

    setTimeout(function () {
      removerDigitando();
      responderCloser(texto);
    }, tempoHumano());
  }

  function responderCloser(textoCliente) {
    const texto = normalizar(textoCliente);

    if (tem(texto, ["oi", "ola", "olá", "bom dia", "boa tarde", "boa noite"])) {
      return falar(
        "Oi! Sou o MAX. A Nova me passou que você busca um celular para resolver travamento e bateria, certo? Vou te mostrar só duas opções para não te confundir: uma econômica e uma mais forte."
      );
    }

    if (tem(texto, ["preco", "preço", "valor", "quanto", "custa"])) {
      return apresentarOpcoes();
    }

    if (tem(texto, ["economica", "econômica", "barata", "barato", "menor preco", "menor preço"])) {
      return falar(
        `Perfeito. Para economia, eu iria no ${oferta.economica.nome}. Ele fica por ${oferta.economica.preco}, ou ${oferta.economica.parcela}. Para WhatsApp, redes sociais e uso normal, já resolve bem. Quer que eu veja disponibilidade na Loja Centro ou Loja Bairro?`
      );
    }

    if (tem(texto, ["forte", "melhor", "duravel", "dura mais", "trabalho", "desempenho"])) {
      return falar(
        `Boa escolha. Para trabalho e mais durabilidade, eu iria no ${oferta.forte.nome}. Ele fica por ${oferta.forte.preco}, ou ${oferta.forte.parcela}. É mais forte para quem não quer continuar sofrendo com travamento. Quer que eu reserve em qual loja: Centro ou Bairro?`
      );
    }

    if (tem(texto, ["iphone", "ios", "apple"])) {
      return falar(
        `Temos também o ${oferta.seminovo.nome}, por ${oferta.seminovo.preco}, ou ${oferta.seminovo.parcela}. É para quem quer entrar no iPhone sem pagar preço de novo. Quer que eu te mande fotos e condição dele?`
      );
    }

    if (tem(texto, ["caro", "muito caro", "pesado", "alto"])) {
      return falar(
        `Entendo. Então eu não te empurraria o mais caro. Eu faria assim: começaria pelo ${oferta.economica.nome}, que fica em ${oferta.economica.parcela}. Ele já resolve o básico sem pesar tanto. Posso te mandar essa opção primeiro?`
      );
    }

    if (tem(texto, ["parcela", "parcelado", "cartao", "cartão", "12x"])) {
      return falar(
        `Perfeito. Trabalhando por parcela, as duas opções ficam assim: ${oferta.economica.nome} em ${oferta.economica.parcela} ou ${oferta.forte.nome} em ${oferta.forte.parcela}. Qual parcela encaixa melhor para você?`
      );
    }

    if (tem(texto, ["pix", "a vista", "avista", "dinheiro"])) {
      return falar(
        "À vista fica melhor para negociar condição. Eu posso verificar uma condição especial na opção econômica ou na opção mais forte. Qual delas você prefere que eu veja primeiro?"
      );
    }

    if (tem(texto, ["garantia", "nota", "procedencia", "procedência", "seguro", "original"])) {
      return falar(
        "Ótima pergunta. Aqui o ponto é você comprar com segurança: aparelho com procedência, orientação correta e garantia da loja. Quer que eu te mande a opção com garantia e disponibilidade agora?"
      );
    }

    if (tem(texto, ["vou pensar", "pensar", "depois", "vou ver", "mais tarde"])) {
      return falar(
        "Claro, sem problema. Só me diz uma coisa para eu não te deixar com dúvida: o que falta para você decidir — preço, parcela, garantia ou escolher o modelo certo?"
      );
    }

    if (tem(texto, ["outra loja", "concorrente", "achei mais barato", "mais barato"])) {
      return falar(
        "Justo comparar. Só compara três coisas: garantia, condição de pagamento e se o aparelho resolve a sua dor. Se você quiser, eu te mando agora a melhor opção custo-benefício para você comparar certo. Posso mandar?"
      );
    }

    if (tem(texto, ["centro", "bairro"])) {
      return fecharComLoja(texto);
    }

    if (tem(texto, ["quero", "manda", "pode", "pode ser", "fechar", "gostei", "reserva", "reservar"])) {
      return iniciarFechamento();
    }

    if (tem(texto, ["sim", "ok", "certo", "beleza", "manda ai", "manda aí"])) {
      return iniciarFechamento();
    }

    falar(
      "Para eu fechar uma indicação certeira: você prefere que eu te mande a opção mais econômica, a mais forte para trabalho ou uma opção de iPhone seminovo?"
    );
  }

  function apresentarOpcoes() {
    falar(
      `Tenho duas opções que fazem sentido para o seu caso:

1) ${oferta.economica.nome} — ${oferta.economica.preco} ou ${oferta.economica.parcela}.
Indicado para quem quer economizar e resolver o básico.

2) ${oferta.forte.nome} — ${oferta.forte.preco} ou ${oferta.forte.parcela}.
Indicado para quem usa bastante o celular e quer mais desempenho.

Pelo que você falou sobre travamento e bateria, eu recomendo a segunda se couber na parcela. Quer a econômica ou a mais forte?`
    );
  }

  function iniciarFechamento() {
    adicionarMensagem(
      "system",
      "Lead em fechamento: cliente aceitou receber opção. Próxima ação: confirmar loja, forma de pagamento e enviar link/atendimento humano."
    );

    setTimeout(function () {
      falar(
        "Perfeito. Para eu avançar: você prefere retirar na Loja Centro ou na Loja Bairro? E o pagamento seria no cartão, PIX ou quer ver parcelamento?"
      );
    }, 600);
  }

  function fecharComLoja(texto) {
    const loja = tem(texto, ["centro"]) ? "Loja Centro" : "Loja Bairro";

    adicionarMensagem(
      "system",
      `Fechamento encaminhado: ${loja} selecionada. Enviar disponibilidade, condição de pagamento e chamar vendedor humano.`
    );

    setTimeout(function () {
      falar(
        `Combinado. Vou encaminhar para a ${loja}. Agora o próximo passo é confirmar disponibilidade e te mandar a condição de pagamento. Quer que eu siga com a opção econômica ou com a mais forte?`
      );
    }, 600);
  }

  function falar(texto) {
    adicionarMensagem("bot", texto);
  }

  function adicionarMensagem(tipo, texto) {
    const mensagem = document.createElement("div");
    mensagem.className = `message ${tipo}`;
    mensagem.textContent = texto;
    chatBody.appendChild(mensagem);
    chatBody.scrollTop = chatBody.scrollHeight;
  }

  function mostrarDigitando(texto) {
    const digitando = document.createElement("div");
    digitando.className = "message bot typing-message";
    digitando.textContent = texto;
    chatBody.appendChild(digitando);
    chatBody.scrollTop = chatBody.scrollHeight;
  }

  function removerDigitando() {
    const digitando = document.querySelector(".typing-message");
    if (digitando) digitando.remove();
  }

  function tempoHumano() {
    return Math.floor(Math.random() * 650) + 700;
  }

  function normalizar(texto) {
    return texto.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  }

  function tem(texto, palavras) {
    return palavras.some(function (palavra) {
      return texto.includes(normalizar(palavra));
    });
  }
}