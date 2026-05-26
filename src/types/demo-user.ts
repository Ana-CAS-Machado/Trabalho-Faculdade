export type DemoUserRole = "candidate" | "recruiter";

export type CandidatePhase = "curriculum" | "test" | "interview";

export type DemoUser = {
  id: string;
  name: string;
  email: string;
  password: string;
  role: DemoUserRole;
  destination: string;
  phase?: CandidatePhase;
  vacancy?: string;
  testScore?: number;
};

export type DemoSession = Omit<DemoUser, "password">;