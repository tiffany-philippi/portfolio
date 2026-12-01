# Portfolio

Site de portfólio pessoal.

## Stack

- [Next.js](https://nextjs.org) 16 (App Router) + TypeScript
- [Tailwind CSS](https://tailwindcss.com) v4: os tokens de design ficam em `src/styles/theme.css`
- [Sanity](https://www.sanity.io) como CMS headless, com o Studio embutido em `/studio`
- ESLint

## Rodando localmente

Pré-requisito: Node.js 20.9 ou mais novo.

```bash
# 1. Instalar as dependências
npm install

# 2. Criar o arquivo de variáveis e preencher com os dados do Sanity
cp .env.example .env.local

# 3. Subir o servidor de desenvolvimento
npm run dev
```

- Site: http://localhost:3000
- Sanity Studio: http://localhost:3000/studio

### Variáveis de ambiente

| Variável                         | Descrição                                      |
| -------------------------------- | ---------------------------------------------- |
| `NEXT_PUBLIC_SANITY_PROJECT_ID`  | ID do projeto no Sanity (sanity.io/manage)     |
| `NEXT_PUBLIC_SANITY_DATASET`     | Nome do dataset, normalmente `production`      |
| `NEXT_PUBLIC_SANITY_API_VERSION` | Versão da API em formato de data (opcional)    |

## Scripts

| Comando         | O que faz                              |
| --------------- | -------------------------------------- |
| `npm run dev`   | Servidor de desenvolvimento            |
| `npm run build` | Build de produção                      |
| `npm run start` | Roda o build de produção               |
| `npm run lint`  | Verifica o código com o ESLint         |

## Estrutura

```
src/
├── app/                 # rotas (App Router)
│   ├── page.tsx         # home
│   └── studio/          # Sanity Studio em /studio
├── components/
│   ├── layout/          # Header, Footer
│   └── sections/        # Hero, Tools, SelectedWork, About, Experience, Contact
├── sanity/
│   ├── schemaTypes/     # schemas do CMS (ex.: project)
│   └── lib/             # client e consultas (getProjects)
└── styles/              # tokens de design (theme.css) e fontes (fonts.ts)
```
