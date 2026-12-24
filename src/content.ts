export const intro = {
  label: "IA sob medida para empresas",
  title: ["Sua empresa", "atendendo e", "vendendo", "24 horas."],
  description:
    "A Avanço AI implanta agentes de WhatsApp e automações que respondem, agendam, qualificam e organizam sua operação — sem parecer robô.",
  diagnostic: "Quero um diagnóstico gratuito",
  demo: "Ver a IA funcionando",
  note: "Diagnóstico inicial sem compromisso.",
};
export const phone = {
  messages: [
    "Vocês têm horário amanhã?",
    "Tenho às 9h ou às 14h. Qual prefere?",
    "14h, por favor.",
    "Pronto. Horário confirmado para amanhã às 14h.",
  ],
  notices: [
    "Novo lead",
    "Horário confirmado",
    "Pedido montado",
    "Equipe acionada",
  ],
};
export const services = [
  "Atendimento 24h",
  "WhatsApp",
  "Agendamento",
  "Vendas",
  "Automação",
  "Integrações",
];
export const problems = [
  ["Fora do horário", "O cliente chama e ninguém responde."],
  ["Equipe ocupada", "O lead esfria esperando retorno."],
  ["Tudo manual", "Agenda, orçamento e follow-up dependem de memória."],
];
export const demo = {
  label: "Demonstração",
  actions: "Nos bastidores",
  play: "Reproduzir",
  skip: "Ver resultado",
};
export const scenarios = [
  {
    name: "Clínica",
    person: "Paciente",
    time: "08:42",
    chat: [
      "Tem consulta na sexta à tarde?",
      "Pode ser às 15h30 ou às 17h?",
      "Às 17h fica ótimo.",
      "Agendado! Te lembro na quinta.",
    ],
    steps: [
      ["Agenda consultada", "Dois horários livres na sexta-feira"],
      ["Horário reservado", "Agenda da clínica atualizada"],
      ["Lembrete programado", "Envio na quinta pelo WhatsApp"],
    ],
    result: "Consulta confirmada",
    detail: "Sexta-feira, às 17h",
  },
  {
    name: "Loja",
    person: "Cliente",
    time: "11:03",
    chat: [
      "Ainda tem a camiseta de linho M?",
      "Sim, em branco e azul. Qual você quer?",
      "Uma de cada, por favor.",
      "Separei as duas e enviei o link para pagar.",
    ],
    steps: [
      ["Estoque consultado", "Linho tamanho M em branco e azul"],
      ["Carrinho montado", "Uma camiseta de cada cor"],
      ["Cobrança gerada", "Link criado no sistema da loja"],
    ],
    result: "Link de pagamento enviado",
    detail: "2 camisetas de linho · M",
  },
  {
    name: "Distribuidora",
    person: "Comprador",
    time: "16:21",
    chat: [
      "Preciso de 8 caixas de leite e 3 de café.",
      "Café em grãos ou moído?",
      "Moído, em pacotes de 500 g.",
      "Pedido feito! A equipe vai confirmar a entrega.",
    ],
    steps: [
      ["Pedido identificado", "8 caixas de leite e 3 de café"],
      ["Produto conferido", "Café moído em pacotes de 500 g"],
      ["Itens registrados", "Quantidades enviadas ao sistema"],
    ],
    result: "Pedido encaminhado",
    detail: "8 caixas de leite e 3 de café moído",
  },
  {
    name: "Serviços",
    person: "Contato",
    time: "09:27",
    chat: [
      "Quero um orçamento de limpeza.",
      "Claro! Qual é o tipo de imóvel e a metragem?",
      "Um escritório de 200 m². Podem ligar às 10h?",
      "Combinado! A equipe liga às 10h.",
    ],
    steps: [
      ["Serviço identificado", "Limpeza de escritório de 200 m²"],
      ["Contato qualificado", "Dados e pedido salvos no CRM"],
      ["Vendedor acionado", "Ligação incluída na agenda de hoje"],
    ],
    result: "Conversa agendada",
    detail: "Hoje, às 10h · limpeza comercial",
  },
];
export const solutions = [
  [
    "Agente de WhatsApp 24h",
    "Atende a qualquer hora com o tom de voz da sua empresa.",
  ],
  [
    "Agendamento inteligente",
    "Consulta horários livres, confirma e envia lembretes.",
  ],
  [
    "Qualificação de leads",
    "Identifica a intenção de compra e prioriza contatos.",
  ],
  [
    "Recuperação de conversas",
    "Retoma o contato no momento combinado com o cliente.",
  ],
  ["Integrações", "Conecta WhatsApp, agenda, CRM, loja e pagamentos."],
  [
    "Painel e controle humano",
    "Sua equipe vê o histórico e pode entrar na conversa.",
  ],
];
export const flow = [
  [
    "Cliente chama.",
    "Uma mensagem chega pelo WhatsApp, mesmo fora do expediente.",
  ],
  [
    "IA entende e consulta o sistema.",
    "Ela identifica o pedido e verifica os dados da sua empresa.",
  ],
  [
    "IA responde, agenda ou vende.",
    "O cliente escolhe o próximo passo ali mesmo, na conversa.",
  ],
  [
    "Equipe acompanha e assume quando precisa.",
    "O histórico fica disponível para quem continuar o atendimento.",
  ],
];
export const comparison = [
  ["Menu fixo de opções", "Entende o contexto da conversa"],
  ["Respostas prontas", "Consulta dados reais da empresa"],
  [
    "Exige que a equipe copie informações",
    "Registra tudo nos sistemas conectados",
  ],
  ["Trava quando o cliente sai do roteiro", "Chama uma pessoa na hora certa"],
];
export const processSteps = [
  [
    "Diagnóstico",
    "Mapeamos onde o atendimento demora e quais tarefas se repetem.",
  ],
  ["Protótipo", "Você testa conversas do seu dia a dia e ajusta o tom da IA."],
  [
    "Implantação",
    "Conectamos o WhatsApp aos seus sistemas e orientamos a equipe.",
  ],
  ["Acompanhamento", "Revisamos as conversas e ajustamos os fluxos com você."],
];
export const questions = [
  [
    "A IA substitui minha equipe?",
    "A IA cuida das tarefas repetitivas. Sua equipe acompanha os atendimentos e assume as conversas que precisam de uma pessoa.",
  ],
  [
    "Ela usa meu número atual?",
    "Em muitos casos, sim. No diagnóstico, verificamos a configuração do seu WhatsApp e as opções para manter o número.",
  ],
  [
    "Entende áudio e imagem?",
    "Sim, quando esses recursos fazem parte da implantação. Podemos configurar a transcrição de áudios e a leitura de imagens conforme a sua rotina.",
  ],
  [
    "E se não souber responder?",
    "A IA pode pedir mais detalhes ou encaminhar a conversa para alguém da equipe, junto com o histórico.",
  ],
  [
    "Preciso trocar meu sistema?",
    "Depende das integrações disponíveis. Primeiro verificamos como conectar sua agenda, loja ou CRM atual.",
  ],
  [
    "Existem custos além da Avanço AI?",
    "Pode haver cobranças de provedores de IA, WhatsApp e outros sistemas. Os custos dependem do volume de uso e das integrações escolhidas.",
  ],
];
export const closing = {
  title: "Descubra onde sua empresa está perdendo vendas.",
  text: "Peça um diagnóstico gratuito e receba um plano simples de automação, sem compromisso.",
  cta: "Falar no WhatsApp",
  footer: "Inteligência artificial sob medida para atendimento e vendas.",
};
export const headings = {
  problem: ["O cliente chama.", "Quem responde primeiro, vende."],
  scenarios: "Veja a IA trabalhando.",
  solutions: "O que a Avanço AI implanta.",
  flow: "Da mensagem ao resultado.",
  comparison: "Não é um chatbot engessado.",
  process: "Implantação sem bagunça.",
  faq: "Perguntas frequentes.",
};

export const examples = {
  chat: [
    "Entregam no meu bairro?",
    "Me passa seu CEP que eu confiro.",
    "Claro! É 01310-100.",
  ],
  leads: ["Novo contato", "Interesse em compra", "Lead qualificado"],
  followTime: "Retomar amanhã às 9h",
  followMessage: "Conseguiu ver o orçamento?",
  handoff: {
    initial: [
      "Posso falar com alguém?",
      "Histórico da conversa",
      "Assumir conversa",
    ],
    active: [
      "Você assumiu a conversa",
      "Agente de IA em pausa",
      "Devolver à IA",
    ],
  },
};
