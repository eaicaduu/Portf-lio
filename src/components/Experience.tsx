export default function Experience() {
  return (
    <section id="experiencia">
      <div className="container">
        <p className="eyebrow">Experiência</p>
        <h2 className="section-title">Histórico</h2>

        <ol className="timeline">
          <li className="timeline__item">
            <span className="timeline__period">2025 - atual</span>
            <div className="timeline__body">
              <h3 className="timeline__cargo">Desenvolvedor Full Stack</h3>
              <p className="timeline__empresa">Projetos independentes</p>
              <p className="timeline__desc">
                Desenvolvimento de aplicações web, ajustes de interfaces, manutenção de sistemas e
                organização de dados para tomada de decisão.
              </p>
            </div>
          </li>
          <li className="timeline__item">
            <span className="timeline__period">2024 - 2025</span>
            <div className="timeline__body">
              <h3 className="timeline__cargo">Desenvolvedor Web</h3>
              <p className="timeline__empresa">Ambientes acadêmicos e pessoais</p>
              <p className="timeline__desc">
                Construção de páginas responsivas, componentes reutilizáveis e integrações com foco
                em aprendizado aplicado e entrega prática.
              </p>
            </div>
          </li>
        </ol>
      </div>
    </section>
  )
}
