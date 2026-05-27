import type { DemoUser } from "@/types/demo-user";

export const demoUsers: DemoUser[] = [
  {
    id: "candidate-presentation",
    name: "Apresentação do Projeto",
    email: "apresentacao@pre-ecologica.example",
    password: "Apresentacao@123",
    role: "candidate",
    destination: "/candidato/curriculo",
    phase: "curriculum",
    vacancy: "Consultor Químico",
    testScore: 78,
    accessMode: "presentation",
  },
  {
    id: "candidate-001",
    name: "Ana Souza",
    email: "ana.souza@pre-ecologica.example",
    password: "Candidato@123",
    role: "candidate",
    destination: "/candidato/curriculo",
    phase: "curriculum",
    vacancy: "Consultor Químico",
  },
  {
    id: "candidate-002",
    name: "Bruno Almeida",
    email: "bruno.almeida@pre-ecologica.example",
    password: "Candidato@123",
    role: "candidate",
    destination: "/candidato/teste",
    phase: "test",
    vacancy: "Consultor Químico",
  },
  {
    id: "candidate-003",
    name: "Carla Ferreira",
    email: "carla.ferreira@pre-ecologica.example",
    password: "Candidato@123",
    role: "candidate",
    destination: "/candidato/entrevista",
    phase: "interview",
    vacancy: "Consultor Químico",
    testScore: 78,
  },
  {
    id: "recruiter-001",
    name: "Juliana Martins",
    email: "rh@pre-ecologica.demo",
    password: "Recrutador@123",
    role: "recruiter",
    destination: "/recrutador/dashboard",
  },
];

export const candidateDemoUsers = demoUsers.filter(
  (user) => user.role === "candidate",
);

export const recruiterDemoUsers = demoUsers.filter(
  (user) => user.role === "recruiter",
);