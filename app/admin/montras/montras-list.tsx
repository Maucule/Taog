"use client";

import Link from "next/link";
import { ArrowUpRight, ExternalLink, Pencil, Plus, Trash2 } from "lucide-react";
import { useState, useTransition } from "react";
import { Badge, ButtonLink, Card, LinkModal } from "@/components/ui";
import { formatDate } from "@/lib/utils";
import type { Showcase } from "@/lib/mock/showcases";
import { eliminarMontra } from "./actions";

export default function MontrasList({ showcases }: { showcases: Showcase[] }) {
  const [modalToken, setModalToken] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  const [erro, setErro] = useState<string | null>(null);

  const eliminar = (showcase: Showcase) => {
    if (!window.confirm(`Eliminar a montra "${showcase.title}"? Esta acção não pode ser desfeita.`)) return;
    setErro(null);
    startTransition(async () => {
      const resultado = await eliminarMontra(showcase.id);
      if (resultado) setErro(resultado);
    });
  };

  const published = showcases.filter((item) => item.status === "published").length;
  return (
    <>
      <div className="admin-topbar">
        <div className="admin-heading">
          <p className="eyebrow">Painel Administrativo / Montras</p>
          <h1 className="display">Montras.</h1>
        </div>
        <div className="admin-actions">
          <ButtonLink href="/" variant="ghost">
            <ExternalLink size={15} /> Ver site
          </ButtonLink>
          <ButtonLink href="/admin/montras/nova">
            <Plus size={16} /> Nova montra
          </ButtonLink>
        </div>
      </div>
      <div className="stats">
        <Card className="stat">
          <span>Total montras</span>
          <strong>{showcases.length.toString().padStart(2, "0")}</strong>
        </Card>
        <Card className="stat">
          <span>Publicado</span>
          <strong>{published.toString().padStart(2, "0")}</strong>
        </Card>
        <Card className="stat">
          <span>Última montra</span>
          <strong>{showcases[0] ? formatDate(showcases[0].date) : "—"}</strong>
        </Card>
      </div>
      {erro && <p role="alert">Não foi possível eliminar: {erro}</p>}
      <div className="showcase-list">
        {showcases.length === 0 && <p>Ainda não há montras.</p>}
        {showcases.map((showcase) => (
          <Card className="showcase-row" key={showcase.id}>
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Badge tone={showcase.status === "published" ? "light" : "dark"}>{showcase.status}</Badge>
              </div>
              <h2 className="display">{showcase.title}</h2>
              <p>{showcase.description}</p>
            </div>
            <div className="row-data">
              <span>Date</span>
              <strong>{formatDate(showcase.date)}</strong>
            </div>
            <div className="row-data">
              <span>Public path</span>
              <strong>/m/{showcase.token}</strong>
            </div>
            <div className="row-actions">
              <Link
                className="icon-button"
                href={`/admin/montras/${showcase.id}/editar`}
                aria-label={`Edit ${showcase.title}`}
              >
                <Pencil size={16} />
              </Link>
              <button
                className="icon-button"
                aria-label={`Generate link for ${showcase.title}`}
                onClick={() => setModalToken(showcase.token)}
              >
                <ArrowUpRight size={16} />
              </button>
              <button
                className="icon-button"
                aria-label={`Delete ${showcase.title}`}
                disabled={pending}
                onClick={() => eliminar(showcase)}
              >
                <Trash2 size={16} />
              </button>
            </div>
          </Card>
        ))}
      </div>
      <LinkModal open={Boolean(modalToken)} onClose={() => setModalToken(null)} token={modalToken ?? ""} />
    </>
  );
}