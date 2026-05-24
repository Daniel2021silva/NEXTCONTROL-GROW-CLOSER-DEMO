const demoData = {
  empresa: {
    nome: "NextControl Closer IA",
    segmento: "Lojas de celulares",
    unidades: ["Loja Centro", "Loja Bairro"],
    foco: "Atendimento, qualificação e fechamento com IA"
  },

  canais: [
    {
      nome: "WhatsApp",
      status: "Ativo na fase 1",
      descricao: "Atendimento automático, qualificação e encaminhamento para vendedor."
    },
    {
      nome: "Instagram",
      status: "Preparado para fase 2",
      descricao: "Captação de comentários, directs e respostas inteligentes."
    },
    {
      nome: "Site",
      status: "Opcional",
      descricao: "Formulário ou chat integrado para entrada de novos leads."
    }
  ],

  leads: [
    {
      nome: "Bruna",
      origem: "Instagram Comentário",
      dor: "Celular travando",
      loja: "Loja Centro",
      status: "SDR",
      pagamento: "Parcelado",
      urgencia: "Alta"
    },
    {
      nome: "Carlos",
      origem: "WhatsApp",
      dor: "Bateria acaba rápido",
      loja: "Loja Bairro",
      status: "Closer",
      pagamento: "12x sem juros",
      urgencia: "Alta"
    },
    {
      nome: "André",
      origem: "Story Instagram",
      dor: "Quer parcelamento",
      loja: "Loja Centro",
      status: "Fechado",
      pagamento: "Cartão",
      urgencia: "Média"
    },
    {
      nome: "Juliana",
      origem: "Direct Instagram",
      dor: "Câmera ruim",
      loja: "Loja Bairro",
      status: "Follow-up",
      pagamento: "A definir",
      urgencia: "Média"
    },
    {
      nome: "Marcos",
      origem: "WhatsApp",
      dor: "Memória cheia",
      loja: "Loja Centro",
      status: "SDR",
      pagamento: "Parcelado",
      urgencia: "Baixa"
    }
  ],

  planos: [
    {
      nome: "START",
      tag: "Entrada",
      implantacao: "R$ 697",
      mensalidade: "R$ 397/mês",
      descricao: "Atendimento automático simples para WhatsApp.",
      itens: [
        "Atendimento inicial no WhatsApp",
        "Perguntas básicas de qualificação",
        "Encaminhamento para vendedor",
        "Script simples para loja de celulares"
      ]
    },
    {
      nome: "PRO 2 LOJAS",
      tag: "Recomendado",
      implantacao: "R$ 1.497",
      mensalidade: "R$ 797/mês",
      descricao: "SDR IA, separação por loja e dashboard comercial.",
      itens: [
        "Atendimento automático no WhatsApp",
        "SDR IA treinada para celulares",
        "Qualificação por dor, urgência e pagamento",
        "Separação de leads por loja",
        "Dashboard simples de oportunidades",
        "Estrutura preparada para Instagram"
      ]
    },
    {
      nome: "PREMIUM",
      tag: "Completo",
      implantacao: "R$ 2.997",
      mensalidade: "R$ 1.497/mês",
      descricao: "SDR IA, Closer IA, follow-up e relatórios.",
      itens: [
        "Tudo do plano PRO",
        "Closer IA com roteiro de fechamento",
        "Follow-up automático",
        "Recuperação de clientes que sumiram",
        "Dashboard comercial avançado",
        "Relatório semanal"
      ]
    }
  ],

  objeções: [
    {
      objecao: "Tá caro.",
      resposta:
        "Entendo. Mas caro é continuar com um celular que trava, descarrega e pode fazer você perder tempo, cliente ou venda."
    },
    {
      objecao: "Vou pensar.",
      resposta:
        "Claro. Só para eu te ajudar melhor: o que ficou em aberto para você, preço, parcela, modelo ou garantia?"
    },
    {
      objecao: "Vou ver em outra loja.",
      resposta:
        "Perfeito. Só compara três pontos: garantia, condição de pagamento e se o aparelho resolve sua dor principal."
    },
    {
      objecao: "Quero o mais barato.",
      resposta:
        "Certo. Você quer o mais barato possível ou o melhor custo-benefício para não continuar com o mesmo problema?"
    }
  ]
};