import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { Showcase } from "@/lib/mock/showcases";
import MontrasList from "./montras-list";

export default async function MontrasPage() {
  const supabase = await createSupabaseServerClient();
  if (!supabase) return <p>Supabase não configurado.</p>;

  const { data, error } = await supabase
    .from("montras")
    .select("*")
    .order("date", { ascending: false });

  if (error) return <p role="alert">Não foi possível carregar as montras: {error.message}</p>;

  return <MontrasList showcases={data as Showcase[]} />;
}