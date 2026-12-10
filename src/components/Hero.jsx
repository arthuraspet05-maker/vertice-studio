export default function Hero() {
  return (
    <section className="hero section" id="inicio">
      <div className="hero-copy">
        <p className="eyebrow">ESTÚDIO CRIATIVO DIGITAL</p>
        <h1>Ideias que encontram <span>direção.</span></h1>
        <p className="hero-text">
          Criamos identidades, páginas e experiências digitais para marcas que querem
          transformar presença em conexão.
        </p>
        <div className="hero-actions">
          <a className="button button-primary" href="#projetos">Conhecer projetos</a>
          <a className="button button-ghost" href="#servicos">Nossos serviços</a>
        </div>
        <div className="hero-stats">
          <div><strong>32</strong><span>projetos criados</span></div>
          <div><strong>12</strong><span>marcas parceiras</span></div>
          <div><strong>4,9</strong><span>avaliação média</span></div>
        </div>
      </div>
      <div className="hero-art" aria-label="Composição visual abstrata do estúdio">
        <div className="orbit orbit-one"></div>
        <div className="orbit orbit-two"></div>
        <div className="art-card art-card-main">
          <span>VÉRTICE</span>
          <strong>BRAND<br />EXPERIENCE</strong>
          <small>Estratégia · Design · Web</small>
        </div>
        <div className="art-card art-card-small">
          <span>01</span>
          <strong>IDEA</strong>
        </div>
        <div className="dot-grid"></div>
      </div>
    </section>
  );
}
