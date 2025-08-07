Amazon Product Scraper

Este projeto é um scraper que extrai informações de produtos da primeira página de resultados de busca da Amazon com base em uma palavra-chave fornecida.
Estrutura do Projeto

backend/: Contém o servidor Bun que faz o scraping da Amazon.
frontend/: Contém a interface web construída com Vite.

Pré-requisitos

Node.js
Bun
Git

Instalação

Clone o repositório:
git clone https://github.com/seu-usuario/amazon-scraper.git
cd amazon-scraper

Configurar o Backend:
cd backend
bun install

Configurar o Frontend:
cd ../frontend
bun install

Executando a Aplicação

Iniciar o Backend:
cd backend
bun run index.js

O servidor estará rodando em http://localhost:3000.

Iniciar o Frontend:
cd frontend
bun run dev

Acesse http://localhost:5173 no navegador.

Digite uma palavra-chave no campo de busca e clique em "Buscar" para ver os resultados.

Observações

A Amazon pode bloquear requisições automatizadas. Considere usar proxies ou serviços como ScraperAPI para uso em produção.
Os seletores CSS podem precisar de ajustes se a estrutura da página da Amazon mudar.
