import { ArrowUpRight } from 'lucide-react';

export default function Contact() {
  return (
    <section className="section contact" id="contato">
      <div className="contact-panel">
        <div>
          <p className="eyebrow">SEU PRÓXIMO PROJETO COMEÇA AQUI</p>
          <h2>Vamos transformar<br />sua ideia em presença?</h2>
          <p>Conheça os serviços da Vertice Studio e escolha a solução que combina com o seu projeto.</p>
        </div>
        <a className="button button-light" href="#servicos">Ver serviços <ArrowUpRight size={18} /></a>
      </div>
    </section>
  );
}
