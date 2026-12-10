# VERTICE STUDIO — Trabalho avaliativo de Frameworks 2

Este projeto adapta a apresentação da Vertice Studio para buscar os serviços de um arquivo JSON externo, conforme o PDF do segundo bimestre. A logo enviada foi incluída em `public/logo.svg` e a paleta utiliza o preto `#151515` e o verde-limão `#D9FF4A` presentes no arquivo da marca.

## 1. O que está pronto

- Aplicação em React com Vite.
- Identidade visual da Vertice Studio e logo fornecida.
- Arquivo de dados `vertice-studio.json` com os 10 serviços originais, sem alterar nomes, descrições ou preços.
- `fetch()` para solicitar o JSON por uma URL.
- `useEffect()` para executar a busca quando o componente é carregado.
- `useState()` para armazenar os serviços, texto de busca, categoria, carregamento e erro.
- `response.json()` para converter a resposta em dados JavaScript.
- `map()` para gerar os cards dos serviços dinamicamente.
- `filter()` para pesquisar e filtrar os serviços por categoria.
- `useMemo()` para montar a lista de categorias a partir dos dados recebidos.
- Layout responsivo para computador, tablet e celular.
- Estados visuais de carregamento, erro e busca sem resultados.

## 2. Estrutura de pastas

```text
vertice_studio_trabalho/
├── public/
│   ├── logo.svg
│   └── vertice-studio.json
├── src/
│   ├── components/
│   │   ├── Contact.jsx
│   │   ├── Footer.jsx
│   │   ├── Header.jsx
│   │   ├── Hero.jsx
│   │   ├── Portfolio.jsx
│   │   ├── ServiceCard.jsx
│   │   └── Services.jsx
│   ├── config.js
│   ├── App.jsx
│   ├── main.jsx
│   └── styles.css
├── index.html
├── package.json
└── vertice-studio.json
```

## 3. Primeiro passo — publicar o JSON no GitHub e na Vercel

O professor solicita que o arquivo JSON fique em um repositório GitHub e seja publicado pela Vercel. Para seguir o tutorial do PDF, publique o JSON separadamente da aplicação React.

1. Crie uma pasta no computador chamada `vertice-dados`.
2. Coloque dentro dela somente o arquivo `vertice-studio.json`.
3. Abra o Git Bash nessa pasta.
4. Execute os comandos abaixo, configurando nome e e-mail se ainda não estiverem configurados:

```bash
git init
git config --global user.name "Seu Nome"
git config --global user.email "seuemail@exemplo.com"
git add vertice-studio.json
git commit -m "Adiciona dados da Vertice Studio"
git branch -M main
```

5. No GitHub, crie um repositório **Public**, por exemplo `vertice-dados`.
6. Copie o endereço HTTPS do repositório e execute (substitua pelo seu endereço real):

```bash
git remote add origin https://github.com/SEU-USUARIO/vertice-dados.git
git push -u origin main
```

7. Acesse a Vercel e entre usando o GitHub.
8. Clique em **Add New / Project** e importe o repositório `vertice-dados`.
9. Configure **Framework Preset: Other**. Como o repositório contém apenas JSON, não informe Build Command. Mantenha a raiz como diretório do projeto.
10. Clique em **Deploy**.
11. Depois de publicar, a Vercel mostrará um domínio, por exemplo `https://vertice-dados-exemplo.vercel.app`. Esse é apenas um exemplo: use o domínio real exibido na sua conta.
12. Teste o arquivo abrindo no navegador o domínio seguido de `/vertice-studio.json`. O navegador deve mostrar o conteúdo JSON.

## 4. Segundo passo — conectar o React ao JSON publicado

Abra `src/config.js` e troque o endereço de exemplo pela URL real que você testou na etapa anterior:

```js
export const URL_JSON = 'https://SEU-DOMINIO-REAL.vercel.app/vertice-studio.json';
```

Não deixe o texto `SEU-DOMINIO-REAL`: ele precisa ser substituído pelo domínio criado na sua conta Vercel.

## 5. Executar o React no computador

1. Instale o Node.js, se ainda não estiver instalado.
2. Abra o terminal dentro da pasta `vertice_studio_trabalho`.
3. Execute:

```bash
npm install
npm run dev
```

4. Abra no navegador o endereço local que o Vite mostrar no terminal, normalmente `http://localhost:5173`.

Para testar sem publicar o JSON, pode-se alterar temporariamente `src/config.js` para:

```js
export const URL_JSON = '/vertice-studio.json';
```

Antes da entrega final, volte a colocar a URL pública da Vercel, pois esse é um requisito do professor.

## 6. Publicar a aplicação React

A publicação do JSON e a publicação da aplicação são etapas diferentes. Depois de testar a aplicação, envie a pasta deste projeto para outro repositório GitHub e importe-o na Vercel. A Vercel normalmente identifica Vite. Confira: **Build Command** `npm run build` e **Output Directory** `dist`. Faça o Deploy e abra o domínio da aplicação.

## 7. Como a integração funciona

No arquivo `src/components/Services.jsx`:

1. `useState([])` cria o estado inicial vazio para os serviços.
2. `useEffect(..., [])` executa a requisição quando a tela de serviços é carregada.
3. `fetch(URL_JSON)` acessa o endereço público configurado em `src/config.js`.
4. `response.ok` verifica se a resposta HTTP foi bem-sucedida.
5. `response.json()` transforma o conteúdo recebido em uma lista JavaScript.
6. `setServicos(dados)` guarda os registros no estado do React.
7. `servicos.filter(...)` seleciona os serviços conforme o texto digitado e a categoria escolhida.
8. `servicosFiltrados.map(...)` percorre os registros filtrados e cria um `ServiceCard` para cada serviço.
9. O componente `ServiceCard.jsx` recebe cada serviço por `props` e mostra nome, categoria, descrição e preço.

## 8. Relação com os requisitos do PDF

| Exigência do trabalho | Onde foi atendida |
|---|---|
| Usar os dados JSON do negócio | `vertice-studio.json` e `public/vertice-studio.json` |
| Buscar os dados com `fetch()` | `src/components/Services.jsx` |
| Executar a busca no carregamento | `useEffect()` em `Services.jsx` |
| Guardar os dados no React | `useState()` em `Services.jsx` |
| Gerar componentes com os dados | `map()` em `Services.jsx` e `ServiceCard.jsx` |
| Permitir busca/filtro | `filter()` e controles de busca/categoria |
| Manter identidade visual | `public/logo.svg` e `src/styles.css` |
| Hospedar JSON na Vercel | Etapas descritas na seção 3; requer sua conta e publicação |

## 9. Atenção antes de entregar

A integração e os arquivos do projeto estão preparados, mas não é possível criar ou confirmar seu repositório GitHub, projeto Vercel ou URL pública sem entrar nas suas contas. Portanto, ainda é necessário realizar a publicação e substituir a URL de exemplo em `src/config.js`. Não entregue mantendo o endereço `SEU-PROJETO`.

A seção Portfólio contém estudos visuais ilustrativos para compor a página; não são apresentados como clientes ou trabalhos reais. A lista de serviços e os preços exibidos são os que constam no JSON enviado.
