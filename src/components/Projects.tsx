export default function Projects() {
  return (
    <section id="projetos">
      <div className="container">
        <p className="eyebrow">Projetos</p>
        <h2 className="section-title">Relatório de projetos</h2>
        <p className="section-lead">
          Uma seleção de sistemas em que trabalhei recentemente, no mesmo formato que uso todo dia
          para reportar produção.
        </p>

        <div className="report-table" role="table">
          <div className="report-table__row report-table__row--head" role="row">
            <span role="columnheader">ID</span>
            <span role="columnheader">Projeto / Stack</span>
            <span role="columnheader">Status</span>
          </div>
          <a className="report-table__row report-table__row--body" role="row" href="#contato">
            <span role="cell" className="report-table__id">
              PRJ-001
            </span>
            <span role="cell">
              <span className="report-table__name">Painel Administrativo</span>
              <span className="report-table__stack">React, TypeScript, API REST</span>
              <span className="report-table__desc">
                Interface para acompanhar cadastros, indicadores e tarefas do time em tempo real.
              </span>
            </span>
            <span role="cell">
              <span className="badge badge--publicado">Publicado</span>
            </span>
          </a>
          <a className="report-table__row report-table__row--body" role="row" href="#contato">
            <span role="cell" className="report-table__id">
              PRJ-002
            </span>
            <span role="cell">
              <span className="report-table__name">Sistema de Gestão</span>
              <span className="report-table__stack">PHP, MySQL, JavaScript</span>
              <span className="report-table__desc">
                Fluxo para controle de produtos, perfis e buscas com telas simples para operação
                diária.
              </span>
            </span>
            <span role="cell">
              <span className="badge badge--em-evolução">Em evolução</span>
            </span>
          </a>
          <a className="report-table__row report-table__row--body" role="row" href="#contato">
            <span role="cell" className="report-table__id">
              PRJ-003
            </span>
            <span role="cell">
              <span className="report-table__name">Relatórios Operacionais</span>
              <span className="report-table__stack">SQL, Excel, automações</span>
              <span className="report-table__desc">
                Consultas e exportações para transformar dados dispersos em relatórios acionáveis.
              </span>
            </span>
            <span role="cell">
              <span className="badge">Interno</span>
            </span>
          </a>
        </div>
      </div>
    </section>
  )
}
