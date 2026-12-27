"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase/server";

type Cliente = NonNullable<Awaited<ReturnType<typeof createSupabaseServerClient>>>;

const MAX_BYTES = 5 * 1024 * 1024;

// Envia a imagem do campo (se houver) para o Storage e devolve o endereço público.
// Se não for escolhido ficheiro, mantém a imagem actual (edição).
async function enviarImagem(
  supabase: Cliente,
  userId: string,
  formData: FormData,
  campo: string,
): Promise<{ url: string } | { erro: string }> {
  const actual = String(formData.get(`current-${campo}`) ?? "");
  const ficheiro = formData.get(campo);
  if (!(ficheiro instanceof File) || ficheiro.size === 0) return { url: actual };

  if (!ficheiro.type.startsWith("image/")) return { erro: "O ficheiro tem de ser uma imagem." };
  if (ficheiro.size > MAX_BYTES) return { erro: "A imagem não pode ter mais de 5 MB." };

  const extensao = (ficheiro.name.split(".").pop() ?? "jpg").toLowerCase().replace(/[^a-z0-9]/g, "");
  const caminho = `${userId}/${crypto.randomUUID()}.${extensao || "jpg"}`;

  const { error } = await supabase.storage
    .from("montras")
    .upload(caminho, ficheiro, { contentType: ficheiro.type });
  if (error) {
    console.error(`upload ${campo}:`, error);
    return { erro: `Erro no upload (${campo}): ${error.message}` };
  }
  return { url: supabase.storage.from("montras").getPublicUrl(caminho).data.publicUrl };
}

export async function criarMontra(_anterior: string | null, formData: FormData) {
  const supabase = await createSupabaseServerClient();
  if (!supabase) return "Supabase não configurado";

  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const texto = (campo: string) => String(formData.get(campo) ?? "").trim();

  const banner = await enviarImagem(supabase, user.id, formData, "banner");
  if ("erro" in banner) return banner.erro;
  const imagem = await enviarImagem(supabase, user.id, formData, "image");
  if ("erro" in imagem) return imagem.erro;

  const montra = {
    title: texto("title"),
    description: texto("description"),
    banner: banner.url,
    status: texto("status"),
    item: {
      name: texto("item-name"),
      description: texto("item-description"),
      price: texto("price"),
      image: imagem.url,
    },
  };

  const id = texto("id"); // só existe na edição
  const tabela = supabase.from("montras");
  const { error } = await (id
    ? tabela.update(montra).eq("id", id)
    : tabela.insert(montra)
  ).select().single();

  if (error) {
    console.error("criarMontra:", error);
    return error.message;
  }

  revalidatePath("/admin/montras");
  redirect("/admin/montras");
}