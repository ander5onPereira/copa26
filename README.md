<h1 align="center">
  <img alt="Hero" title="Hero" src=".github/logomarca.png" width="20%" />
</h1>

<p align="center">
  <img alt="License" src="https://img.shields.io/static/v1?label=license&message=MIT&color=32B768&labelColor=000000" />
</p>

<br />

<p align="center">
  <img alt="Hero" src=".github/aplication.png" width="100%" />
</p>

## ✨ Tecnologias

Este projeto foi desenvolvido com:

- [React](https://pt-br.reactjs.org/)
- [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vitejs.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [React Router](https://reactrouter.com/)
- [Radix UI](https://www.radix-ui.com/)
- [Lucide Icons](https://lucide.dev/)
- [Framer Motion](https://www.framer.com/motion/)
- [Recharts](https://recharts.org/)
- [Zustand](https://zustand-demo.pmnd.rs/)

## 💻 Sobre o projeto

Copa 2026 Explorer é uma SPA construída em React/Vite para explorar seleções, resultados e o torneio da Copa do Mundo de 2026.

A aplicação utiliza dados de países, jogos, estádios e brackets para montar páginas de seleção, resultados, fases do torneio e informações de cada país.

## 🧠 Funcionalidades principais

- Visualização de seleções participantes
- Tela de resultados com filtros por fase, seleção e estádio
- Página de torneio com fases e chaveamento
- Página de país com informações detalhadas de cada seleção
- Uso de dados mock ou API local para gerar times, estádios e jogos

## 🚀 Como executar

```bash
npm install
npm run dev
```

Depois acesse `http://localhost:5173`.

## 🔧 Scripts disponíveis

- `npm run dev` - inicia o servidor de desenvolvimento
- `npm run build` - gera o build de produção em `dist/`
- `npm run preview` - pré-visualiza o build gerado localmente
- `npm run lint` - roda o ESLint no projeto
- `npm run format` - formata o código com Prettier

## 📁 Estrutura principal

- `src/` - código fonte da aplicação
- `src/main.tsx` - entrada da aplicação
- `src/routes/` - páginas e rotas do site
- `src/data/` - dados de países, jogos, estádios e bracket
- `src/components/` - componentes UI reutilizáveis
- `src/styles.css` - estilos globais
- `vite.config.ts` - configuração do Vite
- `package.json` - dependências e scripts

## 📝 Observações

- A aplicação é um SPA cliente e não usa SSR.
- Os dados de países e jogos são carregados internamente a partir de `src/data`.
- O build é gerado em `dist/` com arquivos estáticos prontos para deploy.

## 📄 Licença

Licença MIT.
