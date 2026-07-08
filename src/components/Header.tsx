
export default function Header() {
    return (
        <header className="header">
            <div className="container header-row">
                <a href="#topo" draggable={false} className="header-logo" aria-label="Voltar ao topo"> CG </a>
                <nav className="header-nav" aria-label="Menu de navegação">
                    <a href="#sobre" draggable={false}>Sobre</a>
                    <a href="#projetos" draggable={false}>Projetos</a>
                    <a href="#experiencia" draggable={false}>Experiência</a>
                    <a href="#contato" draggable={false}>Contato</a>
                </nav>
            </div>
        </header>
    )
}
