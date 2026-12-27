import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { Showcase } from "@/lib/mock/showcases";

export async function getShowcaseByToken(token: string) {
  const supabase = await createSupabaseServerClient();
  if (!supabase) return null;
  const { data, error } = await supabase
    .rpc("montra_por_token", { p_token: token })
    .maybeSingle();
  if (error) throw new Error(error.message);
  return data as Showcase | null;
}

export async function getShowcaseById(id: string) {
  const supabase = await createSupabaseServerClient();
  if (!supabase) return null;
  const { data, error } = await supabase
    .from("montras").select("*").eq("id", id).maybeSingle();
  if (error) throw new Error(error.message);
  return data as Showcase | null;
}