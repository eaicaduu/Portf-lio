export default function About() {
  return (
    <section id="sobre">
      <div className="container">
        <p className="eyebrow">Sobre</p>
        <h2 className="section-title">Como eu trabalho</h2>
        <p className="section-lead">
          Antes de escrever código, entendo a regra de negócio até o fim — principalmente quando ela
          envolve casos de borda que só aparecem em produção. Essa tabela resume as áreas em que
          atuo com mais frequência.
        </p>

        <div className="skills-grid">
          <div className="skills-grid__col">
            <h3 className="skills-grid__label">Frontend</h3>
            <ul>
              <li>React</li>
              <li>TypeScript</li>
              <li>Vite</li>
              <li>HTML semântico</li>
              <li>CSS responsivo</li>
            </ul>
          </div>
          <div className="skills-grid__col">
            <h3 className="skills-grid__label">Backend</h3>
            <ul>
              <li>Node.js</li>
              <li>PHP</li>
              <li>APIs REST</li>
              <li>Autenticação</li>
              <li>Regras de negócio</li>
            </ul>
          </div>
          <div className="skills-grid__col">
            <h3 className="skills-grid__label">Dados</h3>
            <ul>
              <li>MySQL</li>
              <li>Relatórios</li>
              <li>Dashboards</li>
              <li>Integração de dados</li>
              <li>Consultas SQL</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
