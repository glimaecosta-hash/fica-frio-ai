# Fica Frio aí — Refrigeração Comercial e Industrial

Landing page institucional desenvolvida para a **Fica Frio aí**, empresa especializada em manutenção de refrigeradores, montagem de câmaras frias e manutenção preventiva para comércios e indústrias.

## Visão Geral

O projeto é uma aplicação single-page responsiva com navegação suave por âncoras, apresentação dos diferenciais da empresa, vitrine detalhada de serviços com layout alternado e botão de contato direto para orçamento via WhatsApp.

## Tecnologias Utilizadas

- **[React 19](https://react.dev/)** — construção da interface em componentes reutilizáveis.
- **[Vite 8](https://vite.dev/)** — bundler e servidor de desenvolvimento com HMR.
- **[Tailwind CSS v4](https://tailwindcss.com/)** (`@tailwindcss/vite`) — estilização utilitária responsiva.
- **[Lucide React](https://lucide.dev/)** — biblioteca de ícones SVG.
- **[ESLint](https://eslint.org/)** — padronização e verificação de qualidade de código.

## Estrutura do Projeto

```text
fica-frio-ai/
├── public/                     # Arquivos estáticos públicos (ícones/favicon)
├── src/
│   ├── assets/                 # Imagens utilizadas no Hero e nos serviços
│   │   ├── foto_1.jpg          # Imagem de fundo da seção Hero
│   │   ├── foto_2.jpg          # Serviço 01 - Manutenção de Refrigeradores
│   │   ├── foto_3.jpg          # Serviço 02 - Montagem de Câmara Fria
│   │   └── foto_4.jpg          # Serviço 03 - Manutenção Preventiva
│   ├── components/
│   │   ├── Navbar.jsx          # Cabeçalho fixo com logo e links de navegação
│   │   ├── Hero.jsx            # Seção principal com imagem de fundo e CTA
│   │   ├── About.jsx           # Seção institucional e diferenciais (#about)
│   │   ├── Services.jsx        # Listagem dinâmica de serviços (#services)
│   │   ├── ServiceItem.jsx     # Card/bloco individual de cada serviço
│   │   ├── CtaWhatsapp.jsx     # Chamada para ação com link direto do WhatsApp (#contact)
│   │   └── Footer.jsx          # Rodapé institucional
│   ├── data/
│   │   └── servicesData.js     # Dados estruturados dos serviços exibidos na página
│   ├── App.jsx                 # Composição principal das seções da página
│   ├── index.css               # Importação do Tailwind CSS e rolagem suave
│   └── main.jsx                # Ponto de entrada da aplicação React
├── index.html                  # Documento HTML raiz (título e metadados)
├── vite.config.js              # Configuração do Vite + React + Tailwind
├── eslint.config.js            # Regras do ESLint
└── package.json                # Dependências e scripts NPM
```

## Seções e Navegação

A página utiliza rolagem suave (`scroll-behavior: smooth` em `src/index.css`) conectada às seguintes âncoras:

| Seção | Componente | Âncora | Descrição |
| --- | --- | --- | --- |
| Início | `Hero.jsx` | `#` | Apresentação principal com imagem de fundo e botão para serviços |
| A Empresa | `About.jsx` | `#about` | Descrição da empresa e 3 pilares de atendimento |
| Serviços | `Services.jsx` | `#services` | Lista detalhada dos serviços carregados de `servicesData.js` |
| Contato | `CtaWhatsapp.jsx` | `#contact` | Bloco de conversão com redirecionamento para o WhatsApp |
| Rodapé | `Footer.jsx` | — | Nome da empresa e resumo de atuação |

## Como Executar Localmente

### Pré-requisitos

- [Node.js](https://nodejs.org/) (versão 18 ou superior recomendada)
- `npm` (instalado junto com o Node.js)

### Passo a passo

1. Acesse a pasta do projeto:

   ```bash
   cd fica-frio-ai
   ```

2. Instale as dependências:

   ```bash
   npm install
   ```

3. Inicie o servidor de desenvolvimento:

   ```bash
   npm run dev
   ```

4. Abra o endereço exibido no terminal (por padrão, `http://localhost:5173`).

## Scripts Disponíveis

| Comando | Descrição |
| --- | --- |
| `npm run dev` | Inicia o servidor local de desenvolvimento com recarregamento automático |
| `npm run build` | Gera a versão otimizada para produção na pasta `dist/` |
| `npm run preview` | Sobe um servidor local para pré-visualizar o build de produção |
| `npm run lint` | Executa o ESLint para identificar problemas de código |

## Como Personalizar

- **Adicionar ou editar serviços:** altere o array `servicesData` em `src/data/servicesData.js`. A propriedade `reverse` controla se a imagem aparece à esquerda (`false`) ou à direita (`true`).
- **Trocar fotos:** substitua os arquivos em `src/assets/` (`foto_1.jpg` a `foto_4.jpg`) ou atualize os caminhos importados em `src/components/Hero.jsx` e `src/data/servicesData.js`.
- **Alterar número ou mensagem do WhatsApp:** edite as constantes `phoneNumber` (com DDI + DDD, apenas números) e `defaultMessage` em `src/components/CtaWhatsapp.jsx`.
