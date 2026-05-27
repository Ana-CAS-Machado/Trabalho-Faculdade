export type DemoUserRole = "candidate" | "recruiter";
export type CandidatePhase = "curriculum" | "test" | "interview";
export type DemoAccessMode = "standard" | "presentation";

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
  accessMode?: DemoAccessMode;
};

export type DemoSession = Omit<DemoUser, "password">;