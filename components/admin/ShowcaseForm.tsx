"use client";

import { ChevronDown } from "lucide-react";
import { startTransition, useActionState, useState } from "react";
import { useRouter } from "next/navigation";
import { Button, Card, Input, Textarea } from "@/components/ui";
import type { Showcase } from "@/lib/mock/showcases";
import { criarMontra } from "@/app/admin/montras/nova/actions";

function ImageField({ label, id, current }: { label: string; id: string; current?: string }) {
  return (
    <div>
      <Input label={label} id={id} name={id} type="file" accept="image/png,image/jpeg,image/webp,image/gif" />
      {current?.startsWith("http") && (
        <>
          <input type="hidden" name={`current-${id}`} value={current} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={current} alt="Imagem actual" style={{ maxWidth: 160, marginTop: 8, borderRadius: 8 }} />
        </>
      )}
    </div>
  );
}

export function ShowcaseForm({ initial }: { initial?: Showcase }) {
  const router = useRouter();
  const [status, setStatus] = useState(initial?.status ?? "draft");
  const [error, formAction, pending] = useActionState(criarMontra, null);
  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault(); // evita que o formulário se limpe em caso de erro
    const formData = new FormData(event.currentTarget);
    startTransition(() => formAction(formData));
  };
  return (
    <form onSubmit={submit}>
      {initial && <input type="hidden" name="id" value={initial.id} />}
      <Card className="form-card">
        <section className="form-section">
          <p className="eyebrow">01 / Presentation</p>
          <h2 className="display">Give it a frame.</h2>
          <div className="form-grid">
            <Input
              className="form-full"
              label="Showcase title"
              id="title" name="title"
              defaultValue={initial?.title}
              placeholder="e.g. Night Shift / 01"
              required
            />
            <Textarea
              className="form-full"
              label="Description"
              id="description" name="description"
              defaultValue={initial?.description}
              placeholder="A line or two about the drop."
              required
            />
            <ImageField label="Banner" id="banner" current={initial?.banner} />
            <label className="select-wrap">
              <span>Status</span>
              <span className="relative">
                <select
                  name="status"
                  value={status}
                  onChange={(event) => setStatus(event.target.value as "draft" | "published")}
                >
                  <option value="draft">Draft</option>
                  <option value="published">Published</option>
                </select>
                <ChevronDown className="pointer-events-none absolute right-4 top-4" size={15} />
              </span>
            </label>
          </div>
        </section>
        <section className="form-section">
          <p className="eyebrow">02 / Featured item</p>
          <h2 className="display">Put the piece first.</h2>
          <div className="form-grid">
            <Input
              className="form-full"
              label="Item name"
              id="item-name" name="item-name"
              defaultValue={initial?.item.name}
              placeholder="Signal Heavy Tee"
              required
            />
            <Textarea
              className="form-full"
              label="Item description"
              id="item-description" name="item-description"
              defaultValue={initial?.item.description}
              placeholder="The details people need to know."
              required
            />
            <Input label="Price" id="price" name="price" defaultValue={initial?.item.price} placeholder="$92" required />
            <ImageField label="Item image" id="image" current={initial?.item.image} />
          </div>
        </section>
        {error && <p role="alert">Não foi possível guardar: {error}</p>}
        <div className="form-footer">
          <Button type="button" variant="ghost" onClick={() => router.push("/admin/montras")}>
            Cancel
          </Button>
          <Button type="submit" disabled={pending}>
            {pending ? "Saving..." : "Save showcase"}
          </Button>
        </div>
      </Card>
    </form>
  );
}