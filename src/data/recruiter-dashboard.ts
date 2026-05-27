export type DashboardMetricTone = "green" | "red" | "blue";

export type DashboardMetric = {
  id: string;
  title: string;
  value: string;
  comparison: string;
  tone: DashboardMetricTone;
  icon: "resume" | "target" | "error" | "vacancy" | "test";
};

export type RecentCandidateStatus =
  | "Em análise"
  | "Aprovado para entrevista"
  | "Aguardando feedback"
  | "Reprovado";

export type RecentCandidate = {
  id: string;
  initials: string;
  name: string;
  vacancy: string;
  stage: string;
  score: string;
  status: RecentCandidateStatus;
  updatedAt: string;
};

export const dashboardMetrics: DashboardMetric[] = [
  {
    id: "new-resumes",
    title: "Currículos novos",
    value: "24",
    comparison: "+12% em relação à semana anterior",
    tone: "green",
    icon: "resume",
  },
  {
    id: "average-success",
    title: "Taxa média de acerto",
    value: "78%",
    comparison: "+5 p.p. em relação à semana anterior",
    tone: "green",
    icon: "target",
  },
  {
    id: "average-error",
    title: "Taxa média de erro",
    value: "22%",
    comparison: "-5 p.p. em relação à semana anterior",
    tone: "red",
    icon: "error",
  },
  {
    id: "active-vacancies",
    title: "Vagas em andamento",
    value: "6",
    comparison: "2 novas nesta semana",
    tone: "blue",
    icon: "vacancy",
  },
  {
    id: "finished-tests",
    title: "Testes concluídos",
    value: "31",
    comparison: "+9 em relação à semana anterior",
    tone: "blue",
    icon: "test",
  },
];

export const curriculumAnalysis = [
  { label: "Novos", value: 72, color: "bg-(--green-100)" },
  { label: "Em análise", value: 48, color: "bg-(--color-primary)" },
  { label: "Aprovados", value: 31, color: "bg-(--green-200)" },
  { label: "Reprovados", value: 15, color: "bg-[var(--danger)]" },
];

export const vacancyStages = [
  { label: "Triagem inicial", candidates: 48, percentage: 82 },
  { label: "Perfil cadastral", candidates: 32, percentage: 57 },
  { label: "Qualificação técnica", candidates: 18, percentage: 43 },
  { label: "Feedback final", candidates: 9, percentage: 28 },
];

export const recentCandidates: RecentCandidate[] = [
  {
    id: "candidate-table-001",
    initials: "MC",
    name: "Marina Costa",
    vacancy: "Consultor Ambiental",
    stage: "Qualificação técnica",
    score: "87%",
    status: "Em análise",
    updatedAt: "21/05/2026 10:45",
  },
  {
    id: "candidate-table-002",
    initials: "RO",
    name: "Rafael Oliveira",
    vacancy: "Consultor Químico",
    stage: "Perfil cadastral",
    score: "76%",
    status: "Aprovado para entrevista",
    updatedAt: "21/05/2026 09:30",
  },
  {
    id: "candidate-table-003",
    initials: "CF",
    name: "Camila Ferreira",
    vacancy: "Assistente Ambiental",
    stage: "Triagem inicial",
    score: "—",
    status: "Aguardando feedback",
    updatedAt: "20/05/2026 16:20",
  },
  {
    id: "candidate-table-004",
    initials: "BA",
    name: "Bruno Almeida",
    vacancy: "Analista de ESG",
    stage: "Qualificação técnica",
    score: "58%",
    status: "Reprovado",
    updatedAt: "20/05/2026 14:15",
  },
  {
    id: "candidate-table-005",
    initials: "LS",
    name: "Letícia Souza",
    vacancy: "Consultor Ambiental",
    stage: "Feedback final",
    score: "91%",
    status: "Aprovado para entrevista",
    updatedAt: "20/05/2026 11:05",
  },
];

export const nextActions = [
  {
    id: "action-001",
    title: "Revisar 24 novos currículos",
    description: "Recebidos nos últimos 7 dias",
    amount: "24",
  },
  {
    id: "action-002",
    title: "Liberar feedback pendente",
    description: "Aguardando sua avaliação",
    amount: "8",
  },
  {
    id: "action-003",
    title: "Agendar entrevistas",
    description: "Candidatos aprovados",
    amount: "5",
  },
  {
    id: "action-004",
    title: "Encerrar vaga",
    description: "Consultor Ambiental",
    amount: "1",
  },
];