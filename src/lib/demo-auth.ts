import { demoUsers } from "@/data/demo-users";
import type { DemoSession, DemoUser, DemoUserRole } from "@/types/demo-user";

const SESSION_KEY = "pre-ecologica-demo-session";

function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

export function authenticateDemoUser(
  email: string,
  password: string,
  role: DemoUserRole,
): DemoUser | null {
  const normalizedEmail = normalizeEmail(email);

  const user = demoUsers.find(
    (demoUser) =>
      demoUser.email.toLowerCase() === normalizedEmail &&
      demoUser.password === password &&
      demoUser.role === role,
  );

  return user ?? null;
}

export function saveDemoSession(user: DemoUser): void {
  if (typeof window === "undefined") return;

  const { password: _password, ...session } = user;

  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
}

export function getDemoSession(): DemoSession | null {
  if (typeof window === "undefined") return null;

  const storedSession = localStorage.getItem(SESSION_KEY);

  if (!storedSession) return null;

  try {
    return JSON.parse(storedSession) as DemoSession;
  } catch {
    localStorage.removeItem(SESSION_KEY);
    return null;
  }
}

export function clearDemoSession(): void {
  if (typeof window === "undefined") return;

  localStorage.removeItem(SESSION_KEY);
}