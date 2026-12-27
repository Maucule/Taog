import { ArrowDown, Boxes, Eye, MoveUpRight, Play } from "lucide-react";
import { ButtonLink, Card, Footer, Navbar, PatternBackground } from "@/components/ui";
import { LandingCollection } from "@/components/landing/LandingCollection";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <section className="hero hero-reframed">
          <div className="shell">
            <div className="hero-grid">
              <div>
                <p className="eyebrow">Uma montra para sua peça</p>
                <h1 className="display hero-title">Taog</h1>
                <p className="hero-copy">
                  Dá a sua próxima peça,  um link directo, uma história
                  bem pensada, encosta e acessa.
                </p>
                <div className="hero-actions">
                  <ButtonLink href="#collection">
                    Explorar a colecção <ArrowDown size={16} />
                  </ButtonLink>
                  <ButtonLink href="#process" variant="ghost">
                    Ver como funciona
                  </ButtonLink>
                </div>
              </div>
              <PatternBackground className="hero-video-stage surface" dense>
                <div className="hero-video-meta">
                  <span></span>
                  <span></span>
                </div>
                <div className="video-frame-lines" aria-hidden="true">
                  <span />
                  <span />
                </div>
                <button className="video-play" type="button" aria-label="Reproduzir filme do lançamento">
                  <Play size={24} fill="currentColor" />
                </button>
                <div className="hero-video-caption">
                  <span></span>
                  <span></span>
                </div>
              </PatternBackground>
            </div>
            <div className="hero-scroll-note">
              <span>Desliza para ver as peças</span>
              <ArrowDown size={14} />
            </div>
          </div>
        </section>

        <section id="collection" className="section collection-section">
          <div className="shell">
            <div className="section-header">
              <div>
                <p className="eyebrow">Selecção actual / 03 peças</p>
                <h2 className="display section-title">Frente. Costas. Visão completa.</h2>
              </div>
              <p className="section-intro">
                Cada peça tem espaço para mostrar a sua construção.
              </p>
            </div>
            <LandingCollection />
          </div>
        </section>

        <section id="process" className="section process-section">
          <div className="shell">
            <div className="section-header">
              <div>
                <p className="eyebrow">O processo</p>
                <h2 className="display section-title">Feito para não estorvar.</h2>
              </div>
              <p className="section-intro">
                Três movimentos entre uma ideia solta e um link que vale a pena partilhar. O foco fica na
                peça, no corte e na atitude.
              </p>
            </div>
            <div className="steps">
              <Card className="step">
                <span className="step-number">CADASTRO</span>
                <div>
                  <div className="step-icon">
                    <Boxes size={20} />
                  </div>
                  <h3 className="display">Faz o cadastro.</h3>
                  <p> O administrador dá um nome, um ambiente e a sua peça.</p>
                </div>
              </Card>
              <Card className="step">
                <span className="step-number">EDIÇÃO</span>
                <div>
                  <div className="step-icon">
                    <Eye size={20} />
                  </div>
                  <h3 className="display">Torna-o claro.</h3>
                  <p>Usa uma composição focada que deixe o material, a silhueta e a visão respirarem.</p>
                </div>
              </Card>
              <Card className="step">
                <span className="step-number">PARTILHA</span>
                <div>
                  <div className="step-icon">
                    <MoveUpRight size={20} />
                  </div>
                  <h3 className="display">Partilha o link.</h3>
                  <p>Quando estiver pronto, tens um único destino para as pessoas que precisam de o ver.</p>
                </div>
              </Card>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

