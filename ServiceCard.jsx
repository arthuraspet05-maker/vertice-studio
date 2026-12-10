import { ArrowUpRight } from 'lucide-react';

export default function ServiceCard({ servico, indice }) {
  return (
    <article className="service-card">
      <span className="service-number">{String(indice + 1).padStart(2, '0')}</span>
      <div>
        <p className="service-category">{servico.categoria}</p>
        <h3>{servico.nome}</h3>
        <p>{servico.descricao}</p>
        <strong className="service-price">
          {Number(servico.preco).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
        </strong>
      </div>
      <span className="service-arrow" aria-hidden="true"><ArrowUpRight size={19} /></span>
    </article>
  );
}
