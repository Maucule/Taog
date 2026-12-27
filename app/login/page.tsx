import { AuthSetupNotice } from "@/components/auth/AuthSetupNotice";
import { LoginForm } from "@/components/auth/LoginForm";
import { getSupabaseEnv } from "@/lib/supabase/env";
import { PatternBackground } from "@/components/ui";
import { Suspense } from 'react'


export default function LoginPage() {
  if (!getSupabaseEnv().configured) return <AuthSetupNotice />;
  return (
    <PatternBackground className="login-page">
      <Suspense fallback={<div>Carregando...</div>}>
        <LoginForm />
      </Suspense>
    </PatternBackground>
  );
}