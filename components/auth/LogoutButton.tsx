"use client";

import { LogOut } from "lucide-react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

export function LogoutButton() {
  const router = useRouter();
  const logout = async () => {
    const supabase = createSupabaseBrowserClient();
    await supabase?.auth.signOut();
    router.replace("/login");
    router.refresh();
  };

  return (
    <Button variant="ghost" onClick={logout}>
      <LogOut size={14} /> Sign out
    </Button>
  );
}
