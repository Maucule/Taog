"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const collection = [
  {
    id: "signal",
    name: "T-shirt Heavy Signal",
    meta: "280 g / corte largo",
    price: "92 €",
  },
  {
    id: "utility",
    name: "Casaco Utility Study",
    meta: "Repelente à água / curto",
    price: "218 €",
  },
  {
    id: "platform",
    name: "Calças Cargo Platform",
    meta: "Nylon descontraído / articulado",
    price: "164 €",
  },
];

type View = "front" | "back";

export function LandingCollection() {
  const [views, setViews] = useState<Record<string, View>>({});
  const toggleView = (id: string) =>
    setViews((current) => ({ ...current, [id]: current[id] === "back" ? "front" : "back" }));

  return (
    <div className="collection-grid">
      {collection.map((item) => {
        const view = views[item.id] ?? "front";
        const nextView = view === "front" ? "back" : "front";
        return (
          <article className="look-card" key={item.id}>
            <div className="look-visual">
              <Image
                className="look-image"
                src={`/images/collections/${item.id}-${view}.jpeg`}
                alt={`${item.name}, vista ${view === "front" ? "da frente" : "de trás"}`}
                fill
                sizes="(max-width: 850px) 100vw, 33vw"
              />
            </div>
            <div className="look-card-info">
              <h3>{item.name}</h3>
              <span>{item.price}</span>
            </div>
            <p className="look-meta">{item.meta}</p>
            <div className="look-card-actions">
              <button
                className="view-toggle"
                type="button"
                onClick={() => toggleView(item.id)}
                aria-label={`Ver ${nextView === "front" ? "frente" : "trás"} de ${item.name}`}
              >
                Ver {nextView === "front" ? "frente" : "trás"}
              </button>
              <Link className="look-link" href="/m/abc123" aria-label={`Ver peça: ${item.name}`}>
                Ver peça
              </Link>
            </div>
          </article>
        );
      })}
    </div>
  );
}