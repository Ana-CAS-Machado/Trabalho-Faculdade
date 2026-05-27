export type AnswerOption = "a" | "b" | "c" | "d";

export type TestQuestion = {
  id: number;
  question: string;
  options: Record<AnswerOption, string>;
  correctAnswer: AnswerOption;
};

export const testQuestions: TestQuestion[] = [
  {
    id: 1,
    question: "Qual é o principal objetivo das normas técnicas em uma empresa?",
    options: {
      a: "Aumentar a quantidade de documentos sem necessidade.",
      b: "Padronizar processos, reduzir riscos e melhorar a qualidade das atividades.",
      c: "Substituir completamente a análise profissional.",
      d: "Impedir que a empresa realize mudanças internas.",
    },
    correctAnswer: "b",
  },
  {
    id: 2,
    question:
      "Em uma consultoria ambiental, por que o conhecimento em legislação é importante?",
    options: {
      a: "Porque permite ignorar exigências legais quando houver urgência.",
      b: "Porque ajuda a orientar empresas no cumprimento de obrigações ambientais e regulatórias.",
      c: "Porque elimina a necessidade de relatórios técnicos.",
      d: "Porque serve apenas para empresas de grande porte.",
    },
    correctAnswer: "b",
  },
  {
    id: 3,
    question:
      "Qual alternativa representa uma boa prática relacionada à segurança química?",
    options: {
      a: "Armazenar todos os produtos químicos juntos para economizar espaço.",
      b: "Manter produtos identificados, armazenados corretamente e com acesso controlado.",
      c: "Retirar rótulos dos produtos para evitar confusão visual.",
      d: "Utilizar qualquer recipiente disponível para guardar substâncias.",
    },
    correctAnswer: "b",
  },
  {
    id: 4,
    question: "Em relação às normas ISO, é correto afirmar que elas:",
    options: {
      a: "São usadas apenas por empresas internacionais.",
      b: "Auxiliam na padronização de processos, qualidade, gestão ambiental e melhoria contínua.",
      c: "Substituem todas as leis ambientais brasileiras.",
      d: "São obrigatórias para qualquer pessoa física.",
    },
    correctAnswer: "b",
  },
  {
    id: 5,
    question: "A ISO 14001 está relacionada principalmente a:",
    options: {
      a: "Gestão ambiental.",
      b: "Gestão financeira.",
      c: "Marketing digital.",
      d: "Contratação de funcionários.",
    },
    correctAnswer: "a",
  },
  {
    id: 6,
    question: "A ISO 9001 está relacionada principalmente a:",
    options: {
      a: "Gestão da qualidade.",
      b: "Controle de redes sociais.",
      c: "Segurança patrimonial.",
      d: "Desenvolvimento de aplicativos móveis.",
    },
    correctAnswer: "a",
  },
  {
    id: 7,
    question:
      "Qual é uma atitude adequada ao identificar risco ambiental em uma empresa cliente?",
    options: {
      a: "Ignorar o risco caso ele ainda não tenha causado problema.",
      b: "Registrar a situação, avaliar o impacto e propor medidas corretivas.",
      c: "Ocultar a informação para evitar preocupação.",
      d: "Esperar o cliente solicitar uma análise formal.",
    },
    correctAnswer: "b",
  },
  {
    id: 8,
    question: "O licenciamento ambiental tem como finalidade:",
    options: {
      a: "Permitir que qualquer atividade seja realizada sem controle.",
      b: "Avaliar e autorizar atividades que possam causar impacto ambiental, conforme exigências legais.",
      c: "Substituir a fiscalização de segurança do trabalho.",
      d: "Eliminar a necessidade de documentos técnicos.",
    },
    correctAnswer: "b",
  },
  {
    id: 9,
    question: "No tratamento de efluentes, o principal objetivo é:",
    options: {
      a: "Descartar resíduos líquidos sem análise.",
      b: "Reduzir ou controlar contaminantes antes do descarte adequado.",
      c: "Misturar efluentes com água limpa para esconder impurezas.",
      d: "Armazenar indefinidamente todos os resíduos líquidos.",
    },
    correctAnswer: "b",
  },
  {
    id: 10,
    question:
      "Qual documento costuma ser importante para orientar o manuseio seguro de produtos químicos?",
    options: {
      a: "Catálogo de vendas.",
      b: "Ficha com informações de segurança do produto químico.",
      c: "Cartão de visita da empresa.",
      d: "Manual de identidade visual.",
    },
    correctAnswer: "b",
  },
  {
    id: 11,
    question:
      "Sobre a ANVISA, é correto afirmar que ela atua em áreas relacionadas a:",
    options: {
      a: "Vigilância sanitária, controle de riscos sanitários e regulamentação de produtos e serviços sujeitos à vigilância.",
      b: "Controle exclusivo de obras civis.",
      c: "Fiscalização de redes sociais.",
      d: "Emissão de notas fiscais para consultorias.",
    },
    correctAnswer: "a",
  },
  {
    id: 12,
    question: "Uma empresa que trabalha com produtos químicos deve priorizar:",
    options: {
      a: "Apenas a produtividade, mesmo que haja riscos.",
      b: "Segurança, identificação correta, controle de armazenamento e orientação aos trabalhadores.",
      c: "A eliminação de todos os registros técnicos.",
      d: "O uso de produtos sem procedência definida.",
    },
    correctAnswer: "b",
  },
  {
    id: 13,
    question: "Em uma análise de conformidade, o consultor deve:",
    options: {
      a: "Verificar se as práticas da empresa estão alinhadas às normas e exigências aplicáveis.",
      b: "Criar resultados favoráveis mesmo sem evidências.",
      c: "Avaliar apenas a aparência do ambiente.",
      d: "Evitar registrar não conformidades.",
    },
    correctAnswer: "a",
  },
  {
    id: 14,
    question: "Qual alternativa representa uma não conformidade?",
    options: {
      a: "Produto químico armazenado em local adequado e identificado.",
      b: "Treinamento registrado para equipe que manipula substâncias.",
      c: "Resíduo perigoso descartado sem controle ou documentação.",
      d: "Procedimento operacional disponível para consulta.",
    },
    correctAnswer: "c",
  },
  {
    id: 15,
    question:
      "Em relação aos relatórios técnicos, espera-se que o consultor:",
    options: {
      a: "Escreva de forma clara, objetiva e baseada em evidências.",
      b: "Use linguagem confusa para parecer mais técnico.",
      c: "Evite registrar problemas encontrados.",
      d: "Apresente somente opiniões pessoais.",
    },
    correctAnswer: "a",
  },
  {
    id: 16,
    question:
      "Qual atitude demonstra responsabilidade profissional em uma consultoria?",
    options: {
      a: "Prometer aprovação em órgãos reguladores sem análise.",
      b: "Informar riscos, orientar corretamente o cliente e registrar as recomendações.",
      c: "Alterar dados para agradar o cliente.",
      d: "Copiar relatórios de outras empresas sem adaptação.",
    },
    correctAnswer: "b",
  },
  {
    id: 17,
    question:
      "Quando uma empresa não possui processos padronizados, uma consequência provável é:",
    options: {
      a: "Melhor controle automático das atividades.",
      b: "Maior chance de erros, retrabalho e dificuldade de acompanhamento.",
      c: "Eliminação de riscos operacionais.",
      d: "Redução garantida de custos sem análise.",
    },
    correctAnswer: "b",
  },
  {
    id: 18,
    question: "Em segurança do trabalho, o uso de EPIs deve ser:",
    options: {
      a: "Opcional em qualquer situação.",
      b: "Definido conforme os riscos da atividade e orientado por procedimentos adequados.",
      c: "Substituído por avisos verbais.",
      d: "Usado apenas durante visitas externas.",
    },
    correctAnswer: "b",
  },
  {
    id: 19,
    question:
      "Ao encontrar informações incompletas em documentos ambientais de um cliente, o consultor deve:",
    options: {
      a: "Finalizar o relatório mesmo assim, sem observação.",
      b: "Solicitar complementação, registrar pendências e orientar os próximos passos.",
      c: "Apagar os dados incompletos.",
      d: "Considerar tudo aprovado automaticamente.",
    },
    correctAnswer: "b",
  },
  {
    id: 20,
    question:
      "Qual alternativa melhor representa o papel de um consultor químico/ambiental?",
    options: {
      a: "Apenas preencher documentos sem análise técnica.",
      b: "Orientar empresas com base em normas, legislação, segurança, qualidade e práticas ambientais adequadas.",
      c: "Realizar somente atendimento comercial.",
      d: "Substituir todos os setores da empresa cliente.",
    },
    correctAnswer: "b",
  },
];