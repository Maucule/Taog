"use client";

import { ArrowLeft, ArrowRight, LoaderCircle } from "lucide-react";
import { useState, type FormEvent } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Button, Input, Wordmark } from "@/components/ui";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setLoading(true);

    const supabase = createSupabaseBrowserClient();
    if (!supabase) {
      setError("Supabase is not configured for this environment.");
      setLoading(false);
      return;
    }

    const { error: signInError } = await supabase.auth.signInWithPassword({ email, password });
    if (signInError) {
      setError("Email or password is incorrect.");
      setLoading(false);
      return;
    }

    router.replace(searchParams.get("next") || "/admin/montras");
    router.refresh();
  };

  return (
    <div className="login-wrap">
      <div className="mb-6">
        <Wordmark href="/" />
      </div>
      <div className="surface login-card">
        <p className="eyebrow">Studio access / 01</p>
        <h1 className="display">Come on in.</h1>
        <p className="muted">Sign in with your Supabase account to shape the next showcase.</p>
        <form className="login-form" onSubmit={submit}>
          <Input
            label="Email address"
            id="email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="you@label.studio"
            autoComplete="email"
            required
          />
          <Input
            label="Password"
            id="password"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="••••••••"
            autoComplete="current-password"
            required
          />
          {error && (
            <p className="form-error" role="alert">
              {error}
            </p>
          )}
          <Button type="submit" disabled={loading}>
            {loading ? (
              <>
                <LoaderCircle className="animate-spin" size={16} /> Signing in
              </>
            ) : (
              <>
                Enter studio <ArrowRight size={16} />
              </>
            )}
          </Button>
        </form>
        <p className="login-meta">Protected by Supabase Auth · Email and password</p>
      </div>
      <a className="public-back mt-5 inline-flex items-center gap-2" href="/">
        <ArrowLeft size={14} /> Back to landing
      </a>
    </div>
  );
}
