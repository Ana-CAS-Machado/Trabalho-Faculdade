"use client";

import { useMemo, useSyncExternalStore } from "react";
import {
  getDemoSessionSnapshot,
  subscribeToDemoSession,
} from "@/lib/demo-auth";
import type { DemoSession } from "@/types/demo-user";

export function useDemoSession(): DemoSession | null {
  const storedSession = useSyncExternalStore(
    subscribeToDemoSession,
    getDemoSessionSnapshot,
    () => null,
  );

  return useMemo(() => {
    if (!storedSession) return null;

    try {
      return JSON.parse(storedSession) as DemoSession;
    } catch {
      return null;
    }
  }, [storedSession]);
}