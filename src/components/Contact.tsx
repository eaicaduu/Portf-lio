export default function Contact() {
  return (
    <section id="contato" className="contact">
      <div className="container contact__grid">
        <div>
          <p className="eyebrow">Contato</p>
          <h2 className="section-title">Vamos conversar</h2>
          <p className="section-lead">
            Aberto a oportunidades e projetos que envolvam sistemas de gestão, relatórios ou
            integração de dados.
          </p>
        </div>
        <div className="contact__links">
          <a className="contact__link" href="mailto:contato@carlosgregorio.dev">
            <span>E-mail</span>
            <strong>contato@carlosgregorio.dev</strong>
          </a>
          <a className="contact__link" href="https://github.com/carlosgregorio" target="_blank" rel="noreferrer">
            <span>GitHub</span>
            <strong>github.com/carlosgregorio</strong>
          </a>
          <a
            className="contact__link"
            href="https://www.linkedin.com/in/carlosgregorio"
            target="_blank"
            rel="noreferrer"
          >
            <span>LinkedIn</span>
            <strong>www.linkedin.com/in/carlosgregorio</strong>
          </a>
        </div>
      </div>
    </section>
  )
}
