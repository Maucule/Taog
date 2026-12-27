"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase/server";

const MARCADOR = "/storage/v1/object/public/montras/";

// Converte o endereço público de uma imagem no caminho dentro do bucket.
function caminhoNoStorage(url?: string | null) {
  if (!url) return null;
  const i = url.indexOf(MARCADOR);
  return i === -1 ? null : decodeURIComponent(url.slice(i + MARCADOR.length));
}

// Devolve null se correu bem, ou a mensagem de erro.
export async function eliminarMontra(id: string): Promise<string | null> {
  const supabase = await createSupabaseServerClient();
  if (!supabase) return "Supabase não configurado";

  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: montra } = await supabase
    .from("montras")
    .select("logo, banner, item")
    .eq("id", id)
    .maybeSingle();

  const { data: apagadas, error } = await supabase
    .from("montras")
    .delete()
    .eq("id", id)
    .select("id");

  if (error) {
    console.error("eliminarMontra:", error);
    return error.message;
  }
  if (!apagadas?.length) return "Montra não encontrada ou sem permissão para a eliminar.";

  // Apaga também as imagens do Storage (não bloqueia se falhar).
  const caminhos = [montra?.logo, montra?.banner, montra?.item?.image]
    .map(caminhoNoStorage)
    .filter((c): c is string => Boolean(c));
  if (caminhos.length) {
    const { error: erroStorage } = await supabase.storage.from("montras").remove(caminhos);
    if (erroStorage) console.error("remover imagens:", erroStorage);
  }

  revalidatePath("/admin/montras");
  return null;
}