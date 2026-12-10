import { ArrowUpRight } from 'lucide-react';

export default function Header() {
  return (
    <header className="site-header">
      <a className="brand" href="#inicio" aria-label="Vertice Studio - início">
        <img src="/logo.svg" alt="Logo Vertice Studio" />
        <span>VERTICE <span>STUDIO</span></span>
      </a>
      <nav className="nav" aria-label="Navegação principal">
        <a href="#servicos">Serviços</a>
        <a href="#portfolio">Portfólio</a>
        <a href="#contato">Contato</a>
      </nav>
      <a className="header-button" href="#contato">Vamos conversar <ArrowUpRight size={15} /></a>
    </header>
  );
}
