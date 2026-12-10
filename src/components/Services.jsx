const services = [
  {
    number: '01',
    title: 'Identidade visual',
    text: 'Logotipo, paleta, tipografia e elementos gráficos para construir uma marca reconhecível.'
  },
  {
    number: '02',
    title: 'Design de interfaces',
    text: 'Telas e sistemas visuais pensados para deixar produtos digitais claros, bonitos e fáceis de usar.'
  },
  {
    number: '03',
    title: 'Sites e landing pages',
    text: 'Páginas responsivas que apresentam sua proposta de forma objetiva e ajudam a gerar oportunidades.'
  },
  {
    number: '04',
    title: 'Conteúdo visual',
    text: 'Peças para redes sociais e campanhas com linguagem consistente em todos os pontos de contato.'
  }
];

function ServiceCard({ number, title, text }) {
  return (
    <article className="service-card">
      <span className="service-number">{number}</span>
      <div>
        <h3>{title}</h3>
        <p>{text}</p>
      </div>
      <span className="service-arrow">↗</span>
    </article>
  );
}

export default function Services() {
  return (
    <section className="section services" id="servicos">
      <div className="section-heading">
        <div>
          <p className="eyebrow">O QUE FAZEMOS</p>
          <h2>Da primeira ideia ao detalhe final.</h2>
        </div>
        <p>
          Um processo simples, colaborativo e feito para cada projeto ter personalidade própria.
        </p>
      </div>
      <div className="service-list">
        {services.map((service) => <ServiceCard key={service.number} {...service} />)}
      </div>
    </section>
  );
}
