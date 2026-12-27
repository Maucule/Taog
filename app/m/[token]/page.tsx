import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { ButtonLink, Footer, PatternBackground, Wordmark } from "@/components/ui";
import { getShowcaseByToken } from "@/lib/montras";

export default async function PublicShowcasePage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  const showcase = await getShowcaseByToken(token);
  if (!showcase)
    
    return (
      <main className="not-found">
        <div>
          <Wordmark />
          {/*<p className="eyebrow mt-10">Public path / invalid token</p>*/}
          <h1 className="display">Vazio.</h1>
          <p>A montra foi movida, expirou, ou nunca foi publicada.</p>
          <ButtonLink href="/">Voltar para montras</ButtonLink>
        </div>
      </main>
    );
  return (
    <div className="public-page">
      <PatternBackground className="public-hero">
        {showcase.banner.startsWith("http") && (
    // eslint-disable-next-line @next/next/no-img-element
      <img
        src={showcase.banner}
        alt=""
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", opacity: 0.4 }}
      />
      )}
  <div className="shell" style={{ position: "relative", zIndex: 1 }}></div>

        <div className="shell">
          <div className="public-nav">
            <Wordmark />
            <Link className="public-back inline-flex items-center gap-2" href="/">
              <ArrowLeft size={14} /> Taog
            </Link>
          </div>
          <div className="public-content">
            <div className="public-logo" aria-label="Logo">
            <div className="public-logo" aria-label="Logo">
              {showcase.logo.startsWith("http") ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={showcase.logo} alt="Logo" style={{ maxHeight: 56, width: "auto" }} />
              ) : (
                showcase.logo
              )}
            </div>
            </div>
            <p className="eyebrow">{showcase.banner}</p>
            <h1 className="display">{showcase.title}</h1>
            <p>{showcase.description}</p>
          </div>
        </div>
      </PatternBackground>
      <main className="public-main">
        <div className="shell featured-grid">
          <div className="featured-copy">
            <p className="eyebrow">Featured / 01</p>
            <h2 className="display">{showcase.item.name}</h2>
            <p>{showcase.item.description}</p>
            {/*<div className="price">{showcase.item.price}</div>*/} 
            <ButtonLink href="/login" variant="secondary">
              Enter the studio <ArrowUpRight size={16} />
            </ButtonLink>
          </div>
          <div
            className="surface product-visual"
            role="img"
            aria-label={`Monochrome product visual for ${showcase.item.name}`}
          >
           {/* <span className="eyebrow relative z-10">{showcase.item.image}</span>*/}
              {showcase.item.image.startsWith("http") ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={showcase.item.image}
                alt={showcase.item.name}
                style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", zIndex: 1 }}
              />
            ) : (
              <span className="eyebrow relative z-10">{showcase.item.image}</span>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
