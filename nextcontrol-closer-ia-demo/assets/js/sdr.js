document.addEventListener("DOMContentLoaded", function () {
  iniciarSDRComMax();
});

function iniciarSDRComMax() {
  const input = document.querySelector(".chat-input input");
  const button = document.querySelector(".chat-input button");
  const chatBody = document.querySelector(".chat-body");

  if (!input || !button || !chatBody) return;

  const produtos = {
    economico: {
      nome: "Samsung A15",
      preco: "R$ 1.199",
      parcela: "12x de R$ 99,90",
      argumento: "boa opção para WhatsApp, redes sociais e uso diário"
    },
    forte: {
      nome: "Moto G84",
      preco: "R$ 1.599",
      parcela: "12x de R$ 133,25",
      argumento: "melhor para trabalho, desempenho e mais durabilidade"
    },
    iphone: {
      nome: "iPhone 11 Seminovo",
      preco: "R$ 1.899",
      parcela: "12x de R$ 158,25",
      argumento: "opção para quem quer iPhone com custo menor"
    }
  };

  const lead = {
    responsavel: "nova",
    etapa: "dor",
    dor: "",
    impacto: "",
    pagamento: "",
    decisor: "",
    produto: "",
    loja: "",
    finalizado: false
  };

  button.addEventListener("click", enviar);
  input.addEventListener("keydown", function (event) {
    if (event.key === "Enter") enviar();
  });

  function enviar() {
    const texto = input.value.trim();
    if (!texto) return;

    adicionarMensagem("user", texto);
    input.value = "";

    if (lead.finalizado) {
      setTimeout(function () {
        adicionarMensagem(
          "bot",
          "MAX: Já deixei o atendimento encaminhado. O próximo passo é confirmar disponibilidade e forma de pagamento com a loja."
        );
      }, 600);
      return;
    }

    mostrarDigitando();

    setTimeout(function () {
      removerDigitando();

      if (lead.responsavel === "nova") {
        processarNova(texto);
      } else {
        processarMax(texto);
      }
    }, 700);
  }

  function processarNova(textoOriginal) {
    const texto = normalizar(textoOriginal);

    if (lead.etapa === "dor") {
      lead.dor = identificarDor(texto);

      if (!lead.dor) {
        nova(
          "Para eu te direcionar certo: hoje teu maior problema com o celular é travamento, bateria, câmera, memória ou preço?"
        );
        return;
      }

      lead.etapa = "impacto";

      nova(
        `Entendi. Então o principal problema é ${lead.dor}. Isso te atrapalha mais no trabalho, nos estudos ou no uso do dia a dia?`
      );
      return;
    }

    if (lead.etapa === "impacto") {
      lead.impacto = textoOriginal;
      lead.etapa = "pagamento";

      if (tem(texto, ["trabalho", "whatsapp", "venda", "cliente", "atendimento"])) {
        nova(
          "Perfeito. Então isso não é só incômodo, está atrapalhando teu dia. Para eu te direcionar melhor: você prefere pagar à vista ou parcelado?"
        );
      } else {
        nova(
          "Entendi. Então o ideal é um aparelho que resolva isso sem te incomodar todo dia. Você prefere pagar à vista ou parcelado?"
        );
      }

      return;
    }

    if (lead.etapa === "pagamento") {
      lead.pagamento = identificarPagamento(texto);

      if (!lead.pagamento) {
        nova(
          "Certo. E pensando na compra, você prefere ver opções à vista ou parceladas?"
        );
        return;
      }

      lead.etapa = "decisor";

      nova(
        `Ótimo, vou considerar ${lead.pagamento}. Só para eu te encaminhar certo: quem decide a compra é você mesmo?`
      );
      return;
    }

    if (lead.etapa === "decisor") {
      lead.decisor = identificarDecisor(texto);

      if (!lead.decisor) {
        nova(
          "Sem problema. Você precisa consultar alguém antes ou pode decidir agora se a opção fizer sentido?"
        );
        return;
      }

      encaminharParaMax();
      return;
    }
  }

  function encaminharParaMax() {
    lead.responsavel = "max";
    lead.etapa = "max_opcoes";

    adicionarMensagem("system", montarResumo());

    setTimeout(function () {
      max(
        "Oi, aqui é o MAX. A Nova já me passou teu caso, então não vou te fazer repetir tudo."
      );
    }, 700);

    setTimeout(function () {
      max(
        `Pelo que você falou, teu problema principal é ${lead.dor}. Vou te mostrar só duas opções para facilitar:

1) ${produtos.economico.nome} — ${produtos.economico.preco} ou ${produtos.economico.parcela}.
Indicado para quem quer economizar e resolver o básico.

2) ${produtos.forte.nome} — ${produtos.forte.preco} ou ${produtos.forte.parcela}.
Indicado para quem usa bastante o celular e quer mais desempenho.

Se couber na parcela, eu recomendo o ${produtos.forte.nome}. Você prefere a opção econômica ou a mais forte?`
      );
    }, 1600);
  }

  function processarMax(textoOriginal) {
    const texto = normalizar(textoOriginal);

    if (lead.etapa === "max_opcoes") {
      if (tem(texto, ["economica", "econômica", "barata", "barato", "menor", "a15"])) {
        lead.produto = produtos.economico;
        lead.etapa = "max_loja";

        max(
          `Boa. O ${lead.produto.nome} fica em ${lead.produto.parcela}. É uma opção mais econômica e já resolve bem o básico. Quer retirar na Loja Centro ou Loja Bairro?`
        );
        return;
      }

      if (tem(texto, ["forte", "melhor", "g84", "desempenho", "trabalho", "durabilidade"])) {
        lead.produto = produtos.forte;
        lead.etapa = "max_loja";

        max(
          `Boa escolha. O ${lead.produto.nome} é o que faz mais sentido para quem usa bastante e não quer continuar sofrendo com travamento. Ele fica em ${lead.produto.parcela}. Quer retirar na Loja Centro ou Loja Bairro?`
        );
        return;
      }

      if (tem(texto, ["iphone", "apple", "ios"])) {
        lead.produto = produtos.iphone;
        lead.etapa = "max_loja";

        max(
          `Temos também o ${lead.produto.nome}, por ${lead.produto.preco} ou ${lead.produto.parcela}. É uma opção para quem quer iPhone sem pagar preço de novo. Quer ver disponibilidade na Loja Centro ou Bairro?`
        );
        return;
      }

      if (tem(texto, ["caro", "pesado", "muito"])) {
        lead.produto = produtos.economico;
        lead.etapa = "max_loja";

        max(
          `Entendo. Então eu não iria te empurrar o mais caro. Começaria pelo ${lead.produto.nome}, que fica em ${lead.produto.parcela}. Ele já resolve bem o básico sem pesar tanto. Quer que eu veja na Loja Centro ou Bairro?`
        );
        return;
      }

      if (tem(texto, ["preco", "preço", "valor", "quanto", "parcela"])) {
        max(
          `Claro. Ficaria assim:

${produtos.economico.nome}: ${produtos.economico.parcela}
${produtos.forte.nome}: ${produtos.forte.parcela}

Pelo teu caso, eu só escolheria o mais barato se a parcela for prioridade. Se você usa para trabalho, o ${produtos.forte.nome} é mais seguro. Qual dos dois faz mais sentido?`
        );
        return;
      }

      max(
        "Para avançar, escolhe uma das duas: quer a opção econômica ou a mais forte para trabalho?"
      );
      return;
    }

    if (lead.etapa === "max_loja") {
      if (tem(texto, ["centro"])) {
        lead.loja = "Loja Centro";
        lead.etapa = "max_pagamento";

        max(
          `Perfeito. Vou considerar retirada na ${lead.loja}. O pagamento fica como você comentou antes: ${lead.pagamento}. Posso seguir com essa opção para separar o atendimento?`
        );
        return;
      }

      if (tem(texto, ["bairro"])) {
        lead.loja = "Loja Bairro";
        lead.etapa = "max_pagamento";

        max(
          `Perfeito. Vou considerar retirada na ${lead.loja}. O pagamento fica como você comentou antes: ${lead.pagamento}. Posso seguir com essa opção para separar o atendimento?`
        );
        return;
      }

      max(
        "Certo. Para eu encaminhar do jeito certo: você prefere retirar na Loja Centro ou na Loja Bairro?"
      );
      return;
    }

    if (lead.etapa === "max_pagamento") {
      if (tem(texto, ["sim", "pode", "quero", "manda", "fechar", "reserva", "reservar", "ok", "beleza"])) {
        lead.etapa = "max_fechado";
        lead.finalizado = true;

        adicionarMensagem(
          "system",
          montarFechamento()
        );

        setTimeout(function () {
          max(
            `Perfeito. Vou encaminhar assim:

Produto: ${lead.produto.nome}
Condição: ${lead.produto.parcela}
Retirada: ${lead.loja}
Pagamento: ${lead.pagamento}

Agora o próximo passo é confirmar disponibilidade e te mandar o atendimento da loja para finalizar.`
          );
        }, 700);

        return;
      }

      if (tem(texto, ["pensar", "depois", "vou ver"])) {
        max(
          "Sem problema. Só para eu não te deixar com dúvida: o que falta para decidir — preço, parcela, garantia ou o modelo?"
        );
        return;
      }

      if (tem(texto, ["caro", "pesado"])) {
        max(
          `Entendo. Posso fazer assim: deixo separado primeiro o ${produtos.economico.nome}, que é a opção mais leve na parcela. Assim você não perde a condição e decide com calma. Posso seguir com essa reserva?`
        );
        lead.produto = produtos.economico;
        return;
      }

      max(
        "Para eu encaminhar corretamente: posso seguir com essa opção e confirmar disponibilidade na loja?"
      );
      return;
    }
  }

  function montarResumo() {
    return `
Lead qualificado pela NOVA:
Dor principal: ${lead.dor}
Impacto informado: ${lead.impacto}
Pagamento preferido: ${lead.pagamento}
Decisor: ${lead.decisor}
Próxima ação: MAX apresentar opções e puxar fechamento.
    `.trim();
  }

  function montarFechamento() {
    return `
Venda encaminhada pelo MAX:
Produto: ${lead.produto.nome}
Preço: ${lead.produto.preco}
Condição: ${lead.produto.parcela}
Loja: ${lead.loja}
Pagamento: ${lead.pagamento}
Status: cliente pronto para finalizar com a loja.
    `.trim();
  }

  function identificarDor(texto) {
    if (tem(texto, ["trava", "travando", "lento", "demora", "pesado"])) return "travamento";
    if (tem(texto, ["bateria", "descarrega", "carga", "carregador"])) return "bateria fraca";
    if (tem(texto, ["camera", "câmera", "foto", "video", "vídeo", "reels"])) return "câmera";
    if (tem(texto, ["memoria", "memória", "cheia", "espaco", "espaço", "armazenamento"])) return "memória cheia";
    if (tem(texto, ["preco", "preço", "valor", "barato", "quanto", "custa"])) return "preço";
    if (tem(texto, ["trocar", "novo", "celular novo"])) return "troca de aparelho";
    return "";
  }

  function identificarPagamento(texto) {
    if (tem(texto, ["parcelado", "parcela", "cartao", "cartão", "12x", "credito", "crédito"])) return "parcelado";
    if (tem(texto, ["pix", "a vista", "avista", "dinheiro", "debito", "débito"])) return "à vista";
    return "";
  }

  function identificarDecisor(texto) {
    if (tem(texto, ["sim", "sou eu", "eu mesmo", "eu decido", "decido", "comigo"])) return "sim";
    if (tem(texto, ["esposa", "marido", "mae", "mãe", "pai", "socio", "sócio", "consultar"])) return "precisa consultar";
    return "";
  }

  function nova(texto) {
    adicionarMensagem("bot", "NOVA: " + texto);
  }

  function max(texto) {
    adicionarMensagem("bot", "MAX: " + texto);
  }

  function adicionarMensagem(tipo, texto) {
    const mensagem = document.createElement("div");
    mensagem.className = `message ${tipo}`;
    mensagem.textContent = texto;
    chatBody.appendChild(mensagem);
    chatBody.scrollTop = chatBody.scrollHeight;
  }

  function mostrarDigitando() {
    const digitando = document.createElement("div");
    digitando.className = "message bot typing-message";
    digitando.textContent = lead.responsavel === "nova"
      ? "Nova está digitando..."
      : "MAX está digitando...";

    chatBody.appendChild(digitando);
    chatBody.scrollTop = chatBody.scrollHeight;
  }

  function removerDigitando() {
    const digitando = document.querySelector(".typing-message");
    if (digitando) digitando.remove();
  }

  function normalizar(texto) {
    return texto
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  function tem(texto, palavras) {
    return palavras.some(function (palavra) {
      return texto.includes(normalizar(palavra));
    });
  }
}