# Portal de Inteligencia Fiscal - SEFAZ-MT (Prototipo)

Aplicacao frontend de alto desempenho para visualizacao de inteligencia fiscal, desenvolvida em Next.js com foco em UI/UX premium, responsividade mobile-first e integracao de Business Intelligence via Power BI.

## Badges

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=nextdotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![Power BI](https://img.shields.io/badge/Power_BI-Embedded-F2C811?logo=powerbi&logoColor=111111)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=111111)

## Visao Geral 🧭

Este projeto e um prototipo de Dashboard Governamental para a SEFAZ-MT, construido com abordagem **Mobile-First** e foco em acessibilidade, legibilidade e experiencia de uso em ambientes operacionais e executivos.

A identidade visual segue diretrizes do manual do Governo de Mato Grosso, incluindo a cor institucional **Pantone 2758C** (`#11184B`, `gov-blue`), aplicando consistencia de marca em componentes, navegacao e estados visuais.

## Features Principais ✨

- Integracao com Power BI (Iframe responsivo com locale `pt-BR`).
- UI responsiva Mobile-First (Bottom Bar no celular e Sidebar no desktop).
- Animacoes de alta performance (stagger entry) com GSAP.
- Fundo 3D leve e imersivo com Three.js (`@react-three/fiber`).
- Componentizacao de UI de bloqueio (Mock de rotas e RBAC para DGA-8+).
- Banner de conformidade (Disclaimer LGPD).

## Arquitetura e Dados 🏛️

Para fins de demonstracao do frontend, os dados dos cards de metricas sao fixos (hardcoded) e o painel utiliza um link publico do Power BI (Publish to Web).

Mesmo assim, a arquitetura foi planejada para evolucao segura, com suporte futuro a:

- Integracao com **Power BI REST API**.
- Consumo de **APIs governamentais privadas**.
- Aplicacao de **Row-Level Security (RLS)** e politicas de autorizacao por perfil.

## Como Rodar Localmente 🚀

1. Instale as dependencias:

```bash
npm install
```

2. Inicie o ambiente de desenvolvimento:

```bash
npm run dev
```

3. Acesse no navegador:

```text
http://localhost:3000
```

## Observacoes 📌

- Projeto orientado a prototipacao de alto nivel para validacao de produto.
- Estrutura pronta para evolucao incremental de seguranca, autenticacao e governanca de dados.
- Experiencia visual otimizada para desktop operacional e consumo mobile.

## ⚖️ Licença e Direitos de Uso

Este projeto é um protótipo educacional e de portfólio desenvolvido exclusivamente para fins de demonstração técnica.

O código-fonte estrutural (React, Next.js, animações) é de minha autoria intelectual.

As marcas, logotipos (brasão) e identidade visual pertencem exclusivamente ao Governo do Estado de Mato Grosso.

Este repositório não possui uma licença open-source. O uso, cópia ou distribuição de recursos governamentais aqui presentes por terceiros não é autorizado.
