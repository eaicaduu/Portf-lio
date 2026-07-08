export default function Main() {
  return (
    <section id="topo" className="hero">
      <div className="container hero__grid">
        <div className="hero__content">
          <p className="eyebrow">Desenvolvedor Full Stack</p>
          <h1 className="hero-title">Carlos Gregorio</h1>
          <p className="hero__subtitle">Sistemas, Websites  para operação do mundo real.</p>
          <p className="hero__resumo">
            Crio sistemas web, integrações e relatórios com foco em clareza operacional, manutenção
            simples e entrega consistente.
          </p>
          <div className="hero__cta">
            <a href="#projetos" className="btn btn--primary">
              Ver projetos
            </a>
            <a href="#contato" className="btn btn--ghost">
              Falar comigo
            </a>
          </div>
        </div>
        <aside className="hero__panel" aria-label="Resumo profissional">
          <span className="hero__panel-label">STATUS</span>
          <strong>Disponível para projetos</strong>
          <dl>
            <div>
              <dt>Foco</dt>
              <dd>Web apps</dd>
            </div>
            <div>
              <dt>Entrega</dt>
              <dd>Front + back</dd>
            </div>
            <div>
              <dt>Base</dt>
              <dd>React, PHP, SQL</dd>
            </div>
          </dl>
        </aside>
      </div>
    </section>
  )
}
