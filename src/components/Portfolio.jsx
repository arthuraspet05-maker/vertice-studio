const projects = [
  {
    category: 'Branding',
    title: 'Mimo Café',
    description: 'Identidade visual com foco em acolhimento e experiência artesanal.',
    className: 'project-mimo'
  },
  {
    category: 'Web Design',
    title: 'Nexa Tech',
    description: 'Landing page para uma solução digital com comunicação direta.',
    className: 'project-nexa'
  },
  {
    category: 'Conteúdo',
    title: 'Casa Nativa',
    description: 'Sistema visual para apresentar uma nova coleção de produtos.',
    className: 'project-nativa'
  }
];

function ProjectCard({ category, title, description, className }) {
  return (
    <article className={`project-card ${className}`}>
      <div className="project-visual">
        <span>{category}</span>
        <div className="visual-shape"></div>
      </div>
      <div className="project-info">
        <div>
          <h3>{title}</h3>
          <p>{description}</p>
        </div>
        <span className="project-link">↗</span>
      </div>
    </article>
  );
}

export default function Portfolio() {
  return (
    <section className="section portfolio" id="projetos">
      <div className="section-heading compact">
        <div>
          <p className="eyebrow">PROJETOS SELECIONADOS</p>
          <h2>Trabalhos com identidade própria.</h2>
        </div>
        <span className="project-count">03 / 03</span>
      </div>
      <div className="projects-grid">
        {projects.map((project) => <ProjectCard key={project.title} {...project} />)}
      </div>
    </section>
  );
}
