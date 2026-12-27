import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ShowcaseForm } from "@/components/admin/ShowcaseForm";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { Showcase } from "@/lib/mock/showcases";

export default async function EditarMontraPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  const supabase = await createSupabaseServerClient();
  if (!supabase) return <p>Supabase não configurado.</p>;

  const { data, error } = await supabase.from("montras").select("*").eq("id", id).maybeSingle();
  if (error) return <p role="alert">Não foi possível carregar a montra: {error.message}</p>;
  if (!data) notFound();

  return (
    <>
      <div className="admin-topbar">
        <div className="admin-heading">
          <Link className="public-back inline-flex items-center gap-2" href="/admin/montras">
            <ArrowLeft size={14} /> Voltar para montras
          </Link>
          <h1 className="display">Editar Montra.</h1>
        </div>
      </div>
      <ShowcaseForm key={data.id} initial={data as Showcase} />
    </>
  );
}
