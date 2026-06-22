"use client";

import { useLenis } from "@/hooks/useLenis";
import { useScrollAnimations } from "@/hooks/useScrollAnimations";

export function AnimationsProvider({ children }: { children: React.ReactNode }) {
  useLenis();
  useScrollAnimations();
  return <>{children}</>;
}
