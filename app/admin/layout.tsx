import Link from "next/link";
import { LayoutDashboard, Plus, Settings, Shirt } from "lucide-react";
import { redirect } from "next/navigation";
import { AuthSetupNotice } from "@/components/auth/AuthSetupNotice";
import { LogoutButton } from "@/components/auth/LogoutButton";
import { Wordmark } from "@/components/ui";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createSupabaseServerClient();
  if (!supabase) return <AuthSetupNotice />;

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login?next=/admin/montras");

  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <Wordmark href="/" />
        <nav className="admin-nav" aria-label="Admin navigation">
          <Link className="active" href="/admin/montras">
            <Shirt size={16} />
            <span>Montras</span>
          </Link>
          <Link href="/admin/montras/nova">
            <Plus size={16} />
            <span>Nova montra</span>
          </Link>
          <Link href="/">
            <LayoutDashboard size={16} />
            <span>View site</span>
          </Link>
        </nav>
        <div className="sidebar-foot">
          <Settings size={15} />
          <p>
            {user.email}
            <br />
            Supabase session / active
          </p>
          <LogoutButton />
        </div>
      </aside>
      <main className="admin-main">{children}</main>
    </div>
  );
}
