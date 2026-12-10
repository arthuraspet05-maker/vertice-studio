import Logo from '../assets/logo.svg';

export default function Header() {
  return (
    <header className="site-header">
      <a className="brand" href="#inicio" aria-label="Vértice Studio - início">
        <img src={Logo} alt="Logo Vértice Studio" />
        <span>VÉRTICE<span>STUDIO</span></span>
      </a>
      <nav className="nav" aria-label="Navegação principal">
        <a href="#servicos">Serviços</a>
        <a href="#projetos">Projetos</a>
        <a href="#depoimentos">Depoimentos</a>
        <a href="#contato">Contato</a>
      </nav>
      <a className="header-button" href="#contato">Falar com a gente</a>
    </header>
  );
}
