import { ArrowUpRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="section hero" id="inicio">
      <div>
        <p className="eyebrow">ESTÚDIO CRIATIVO · IDENTIDADE E DESIGN</p>
        <h1>Ideias que ganham <span>forma.</span></h1>
        <p className="hero-text">
          Criamos soluções visuais para marcas que querem comunicar com clareza,
          personalidade e propósito.
        </p>
        <div className="hero-actions">
          <a className="button button-primary" href="#servicos">Conheça os serviços <ArrowUpRight size={17} /></a>
          <a className="button button-ghost" href="#portfolio">Ver conceito visual</a>
        </div>
        <div className="hero-stats">
          <div><strong>01</strong><span>Identidade</span></div>
          <div><strong>02</strong><span>Digital</span></div>
          <div><strong>03</strong><span>Experiência</span></div>
        </div>
      </div>
      <div className="hero-art" aria-label="Composição gráfica abstrata da marca">
        <div className="orbit orbit-one" />
        <div className="orbit orbit-two" />
        <div className="dot-grid" />
        <div className="art-card">
          <div className="art-card-main">
            <span>VERTICE STUDIO / 2026</span>
            <strong>DESIGN<br />WITH<br />PURPOSE.</strong>
            <small>Ideias em movimento.</small>
          </div>
          <span>IDENTIDADE · CRIATIVIDADE · DIREÇÃO</span>
        </div>
        <div className="art-card-small"><strong>V.</strong><br />VISUAL<br />STUDIO</div>
      </div>
    </section>
  );
}
