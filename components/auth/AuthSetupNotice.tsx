import { ArrowLeft, ShieldCheck } from "lucide-react";
import { ButtonLink, PatternBackground, Wordmark } from "@/components/ui";

export function AuthSetupNotice() {
  return (
    <PatternBackground className="login-page">
      <div className="login-wrap">
        <div className="mb-6">
          <Wordmark href="/" />
        </div>
        <div className="surface login-card">
          <div className="step-icon mb-5">
            <ShieldCheck size={20} />
          </div>
          <p className="eyebrow">Studio access / setup required</p>
          <h1 className="display">Connect Supabase.</h1>
          <p className="muted mt-3">
            Add <code>NEXT_PUBLIC_SUPABASE_URL</code> and <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code> to the
            project environment, then reload this page.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            <ButtonLink href="/" variant="secondary">
              <ArrowLeft size={15} /> Back to landing
            </ButtonLink>
          </div>
        </div>
      </div>
    </PatternBackground>
  );
}
