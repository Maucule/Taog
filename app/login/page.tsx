import { AuthSetupNotice } from "@/components/auth/AuthSetupNotice";
import { LoginForm } from "@/components/auth/LoginForm";
import { getSupabaseEnv } from "@/lib/supabase/env";
import { PatternBackground } from "@/components/ui";

export default function LoginPage() {
  if (!getSupabaseEnv().configured) return <AuthSetupNotice />;
  return (
    <PatternBackground className="login-page">
      <LoginForm />
    </PatternBackground>
  );
}
