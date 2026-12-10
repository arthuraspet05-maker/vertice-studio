const testimonials = [
  {
    quote: 'A equipe conseguiu transformar uma ideia que estava só no papel em uma marca com muita presença.',
    author: 'Marina Alves',
    role: 'Fundadora · Mimo Café'
  },
  {
    quote: 'O site ficou objetivo, moderno e muito mais fácil de apresentar para nossos clientes.',
    author: 'Lucas Prado',
    role: 'Produto · Nexa Tech'
  }
];

export default function Testimonials() {
  return (
    <section className="section testimonials" id="depoimentos">
      <div className="section-heading compact">
        <div>
          <p className="eyebrow">QUEM JÁ TRABALHOU COM A GENTE</p>
          <h2>Feito em conjunto. Percebido de verdade.</h2>
        </div>
      </div>
      <div className="testimonial-grid">
        {testimonials.map((item) => (
          <article className="testimonial-card" key={item.author}>
            <span className="quote-mark">“</span>
            <p>{item.quote}</p>
            <div className="testimonial-author">
              <div className="avatar">{item.author.split(' ').map((name) => name[0]).join('')}</div>
              <div><strong>{item.author}</strong><span>{item.role}</span></div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
