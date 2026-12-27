import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { ShowcaseForm } from "@/components/admin/ShowcaseForm";

export default function NewShowcasePage() {
  return (
    <>
      <div className="admin-topbar">
        <div className="admin-heading">
          <Link className="public-back inline-flex items-center gap-2" href="/admin/montras">
            <ArrowLeft size={14} /> Voltar para montras
          </Link>
          <h1 className="display">Nova Montra.</h1>
        </div>
      </div>
      <ShowcaseForm />
    </>
  );
}