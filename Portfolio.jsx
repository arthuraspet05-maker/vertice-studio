import { ArrowUpRight } from 'lucide-react';

const conceitos = [
  { nome: 'Forma & contraste', tipo: 'ESTUDO DE IDENTIDADE', classe: 'project-mimo', texto: 'Composição gráfica com formas simples e contraste marcante.' },
  { nome: 'Experiência digital', tipo: 'ESTUDO DE UI/UX', classe: 'project-nexa', texto: 'Exploração visual de telas e elementos para interfaces digitais.' },
  { nome: 'Naturalidade visual', tipo: 'DIREÇÃO DE ARTE', classe: 'project-nativa', texto: 'Estudo de cores, formas e elementos para uma comunicação acolhedora.' }
];

export default function Portfolio() {
  return (
    <section className="section" id="portfolio">
      <div className="section-heading compact">
        <div>
          <p className="eyebrow">DIREÇÃO CRIATIVA</p>
          <h2>Design que comunica<br />antes mesmo das palavras.</h2>
        </div>
        <span className="project-count">03 ESTUDOS VISUAIS</span>
      </div>
      <div className="projects-grid">
        {conceitos.map((item) => (
          <article className={`project-card ${item.classe}`} key={item.nome}>
            <div className="project-visual">
              <span>{item.tipo}</span>
              <div className="visual-shape" />
            </div>
            <div className="project-info">
              <div><h3>{item.nome}</h3><p>{item.texto}</p></div>
              <span className="project-link" aria-hidden="true"><ArrowUpRight size={18} /></span>
            </div>
          </article>
        ))}
      </div>
      <p className="portfolio-note">Os itens acima são estudos visuais ilustrativos da apresentação, não projetos ou clientes reais.</p>
    </section>
  );
}
