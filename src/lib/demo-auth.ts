import { demoUsers } from "@/data/demo-users";
import type { DemoSession, DemoUser, DemoUserRole,} from "@/types/demo-user";

const SESSION_KEY = "pre-ecologica-demo-session";
const SESSION_EVENT = "pre-ecologica-demo-session-change";

export function authenticateDemoUser(
  email: string,
  password: string,
  role: DemoUserRole,
): DemoUser | null {
  const normalizedEmail = email.trim().toLowerCase();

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
  window.dispatchEvent(new Event(SESSION_EVENT));
}

export function clearDemoSession(): void {
  if (typeof window === "undefined") return;

  localStorage.removeItem(SESSION_KEY);
  window.dispatchEvent(new Event(SESSION_EVENT));
}

export function getDemoSession(): DemoSession | null {
  if (typeof window === "undefined") return null;

  const storedSession = localStorage.getItem(SESSION_KEY);

  if (!storedSession) return null;

  try {
    return JSON.parse(storedSession) as DemoSession;
  } catch {
    return null;
  }
}

export function getDemoSessionSnapshot(): string | null {
  if (typeof window === "undefined") return null;

  return localStorage.getItem(SESSION_KEY);
}

export function subscribeToDemoSession(
  callback: () => void,
): () => void {
  if (typeof window === "undefined") {
    return () => {};
  }

  function handleStorageChange(event: StorageEvent) {
    if (event.key === SESSION_KEY) {
      callback();
    }
  }

  window.addEventListener("storage", handleStorageChange);
  window.addEventListener(SESSION_EVENT, callback);

  return () => {
    window.removeEventListener("storage", handleStorageChange);
    window.removeEventListener(SESSION_EVENT, callback);
  };
}