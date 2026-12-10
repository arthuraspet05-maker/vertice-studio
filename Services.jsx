import { useEffect, useMemo, useState } from 'react';
import ServiceCard from './ServiceCard';
import { URL_JSON } from '../config';

export default function Services() {
  const [servicos, setServicos] = useState([]);
  const [busca, setBusca] = useState('');
  const [categoria, setCategoria] = useState('Todas');
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');

  useEffect(() => {
    fetch(URL_JSON)
      .then((response) => {
        if (!response.ok) throw new Error('Não foi possível buscar o arquivo JSON.');
        return response.json();
      })
      .then((dados) => {
        if (!Array.isArray(dados)) throw new Error('O JSON precisa conter uma lista de serviços.');
        setServicos(dados);
      })
      .catch((erroFetch) => {
        console.error('Erro na requisição:', erroFetch);
        setErro('Não foi possível carregar os serviços. Confira a URL pública em src/config.js.');
      })
      .finally(() => setCarregando(false));
  }, []);

  const categorias = useMemo(
    () => [...new Set(servicos.map((servico) => servico.categoria))].sort(),
    [servicos]
  );

  const servicosFiltrados = servicos.filter((servico) => {
    const termo = `${servico.nome} ${servico.categoria} ${servico.descricao}`.toLowerCase();
    const correspondeBusca = termo.includes(busca.toLowerCase());
    const correspondeCategoria = categoria === 'Todas' || servico.categoria === categoria;
    return correspondeBusca && correspondeCategoria;
  });

  return (
    <section className="section" id="servicos">
      <div className="section-heading">
        <div>
          <p className="eyebrow">O QUE FAZEMOS</p>
          <h2>Soluções criativas<br />para cada projeto.</h2>
        </div>
        <p>Explore os serviços da Vertice Studio. Os nomes, categorias, descrições e preços desta lista são carregados diretamente do arquivo JSON externo.</p>
      </div>

      <div className="service-filters">
        <input
          type="search"
          placeholder="Buscar por nome, categoria ou descrição..."
          aria-label="Buscar serviços"
          value={busca}
          onChange={(evento) => setBusca(evento.target.value)}
        />
        <select aria-label="Filtrar por categoria" value={categoria} onChange={(evento) => setCategoria(evento.target.value)}>
          <option value="Todas">Todas as categorias</option>
          {categorias.map((item) => <option key={item} value={item}>{item}</option>)}
        </select>
      </div>

      {carregando && <p className="status-message">Carregando serviços...</p>}
      {!carregando && erro && <p className="status-message error-message">{erro}</p>}
      {!carregando && !erro && servicosFiltrados.length === 0 && (
        <p className="status-message">Nenhum serviço encontrado para essa busca.</p>
      )}
      {!carregando && !erro && servicosFiltrados.length > 0 && (
        <div className="service-list">
          {servicosFiltrados.map((servico, indice) => (
            <ServiceCard key={`${servico.nome}-${indice}`} servico={servico} indice={indice} />
          ))}
        </div>
      )}
      {!carregando && !erro && (
        <p className="project-count">{servicosFiltrados.length} serviço(s) encontrado(s)</p>
      )}
    </section>
  );
}
