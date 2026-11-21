import { Suspense } from "react";
import { AuthSessionGate } from "@/components/auth-session-gate";
import { DeveloperShell } from "@/components/novya/shell";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<div className="nv-loading">Loading your work…</div>}>
      <AuthSessionGate>
        <DeveloperShell>{children}</DeveloperShell>
      </AuthSessionGate>
    </Suspense>
  );
}
