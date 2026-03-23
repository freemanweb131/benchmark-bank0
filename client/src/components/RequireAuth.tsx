import { useEffect, type ReactNode } from "react";
import { useLocation } from "wouter";
import { isAuthenticated } from "@/lib/auth";

export function RequireAuth({ children }: { children: ReactNode }) {
  const [, setLocation] = useLocation();

  useEffect(() => {
    if (!isAuthenticated()) {
      setLocation("/");
    }
  }, [setLocation]);

  if (!isAuthenticated()) {
    return (
      <div className="min-h-screen bg-[#f5f5f5] flex items-center justify-center p-6">
        <p className="text-gray-600 text-sm">Redirecting to sign in…</p>
      </div>
    );
  }

  return <>{children}</>;
}
