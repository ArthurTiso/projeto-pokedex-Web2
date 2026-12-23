# Pokédex

Aplicação web full stack para cadastrar pokémons, organizá-los por região e montar times de até 6 integrantes.
Projeto desenvolvido para a disciplina de **Desenvolvimento Web 2**.

![Tela da coleção de pokémons](docs/screenshots/colecao.png)

## Funcionalidades

- Cadastro e login de usuários, com senha armazenada em hash (bcrypt)
- CRUD de pokémons, com tipo, medidas, status e região
- Coleção pessoal: marque quais pokémons você tem e veja os status deles
- CRUD de times, cada um com 1 a 6 pokémons
- CRUD de regiões, com os pokémons de cada uma
- Consulta de áreas por geração (Kanto e Johto)
- Modo convidado: testa tudo com dados de demonstração na memória do navegador, sem criar conta nem gravar nada
- Modo claro e escuro, seguindo o sistema até o usuário escolher

## Tecnologias

| Camada | Ferramentas |
| --- | --- |
| Front-end | React 18, React Router 6, Vite 5, CSS |
| Back-end | Node.js, Express 5, Zod, bcryptjs |
| Banco de dados | PostgreSQL com Prisma ORM |

## Como rodar

Pré-requisito: [Node.js](https://nodejs.org/) 20 ou superior e um banco PostgreSQL. Use dois terminais, ambos partindo da raiz do projeto.

Para criar um PostgreSQL local com [Docker](https://www.docker.com/):

```bash
docker run --name pokedex-db -e POSTGRES_PASSWORD=postgres -e POSTGRES_DB=pokedex -p 5432:5432 -d postgres:17
```

Se usar outro banco, ajuste `DATABASE_URL` no `.env` do back-end.

**1. Back-end** (http://localhost:3000/api)

```bash
cd pokedex-backend
npm install
cp .env.example .env
npm run setup
npm run dev
```

O `npm run setup` cria as tabelas e insere dados de demonstração.

**2. Front-end** (http://localhost:5173)

```bash
cd pokedex-frontend
npm install
npm run dev
```

**3. Acesse** http://localhost:5173 e entre com o usuário de demonstração, ou crie sua conta:

| Email | Senha |
| --- | --- |
| `ash@pokedex.com` | `pikachu` |

Se a API estiver em outro endereço, copie `pokedex-frontend/.env.example` para `.env` e ajuste `VITE_API_URL`.

## Deploy na Vercel

O `vercel.json` publica os dois serviços em um único projeto: o back-end em `/api` e o front-end no restante do domínio.

1. Crie um banco PostgreSQL hospedado e defina `DATABASE_URL` nas variáveis de ambiente do projeto na Vercel. Se o provedor oferecer uma URL com pool de conexões, use-a aqui.
2. Crie as tabelas e os dados de demonstração a partir da sua máquina, com a `DATABASE_URL` de conexão direta (sem pool) no `.env` do back-end: `npm run setup`.
3. Faça o deploy. As migrations não rodam no build; a cada nova migration, execute `npx prisma migrate deploy` antes.

## Telas

| Início | Login |
| --- | --- |
| ![Início](docs/screenshots/home.png) | ![Login](docs/screenshots/login.png) |

| Times | Criar time |
| --- | --- |
| ![Lista de times](docs/screenshots/times.png) | ![Criação de time](docs/screenshots/criar-time.png) |

| Detalhes do time | Editar pokémon |
| --- | --- |
| ![Detalhes do time](docs/screenshots/time.png) | ![Edição de pokémon](docs/screenshots/editar-pokemon.png) |

| Regiões | Mapas |
| --- | --- |
| ![Regiões](docs/screenshots/regioes.png) | ![Mapas](docs/screenshots/mapas.png) |

| Modo escuro | Modo convidado |
| --- | --- |
| ![Coleção no modo escuro](docs/screenshots/modo-escuro.png) | ![Coleção como convidado](docs/screenshots/convidado.png) |

<details>
<summary>Versão para celular</summary>

<img src="docs/screenshots/mobile.png" alt="Coleção no celular" width="300">

</details>

## Estrutura

```
├── docs/screenshots/        # imagens deste README
├── pokedex-backend/
│   ├── prisma/              # schema, migrations e seed
│   └── src/
│       ├── controllers/     # regras de cada recurso
│       ├── lib/             # instância do Prisma
│       ├── middlewares/     # log, validação e tratamento de erros
│       ├── routers/         # rotas
│       ├── validations/     # schemas Zod
│       └── server.js
└── pokedex-frontend/
    └── src/
        ├── components/      # componentes reutilizáveis
        ├── contexts/        # autenticação
        ├── pages/           # telas
        ├── services/        # chamadas à API
        └── styles/
```

## API

Todas as rotas abaixo ficam sob o prefixo `/api` (ex.: `/api/pokemons`).

| Método | Rota | Descrição |
| --- | --- | --- |
| POST | `/auth/signup` | Cria um usuário (`name`, `email`, `password`) |
| POST | `/auth/login` | Valida email e senha |
| GET, POST | `/pokemons` | Lista ou cria pokémons |
| GET, PUT, DELETE | `/pokemons/:id` | Busca, atualiza ou remove um pokémon |
| GET, POST | `/teams` | Lista ou cria times; aceita o filtro `?userId=1` |
| GET, PUT, DELETE | `/teams/:id` | Busca, atualiza ou remove um time |
| GET, POST | `/regions` | Lista ou cria regiões |
| GET, PUT, DELETE | `/regions/:id` | Busca, atualiza ou remove uma região |

Exemplo de corpo para criar um time:

```json
{ "name": "Time Kanto", "userId": 1, "pokemonIds": [1, 2, 3] }
```

Erros retornam `{ "message": ... }` com status 400 (dados inválidos), 401 (login inválido), 404 (não encontrado) ou 409 (registro duplicado).

## Limitações conhecidas

- O login não gera token: as telas são protegidas no front-end, mas as rotas da API são abertas. Antes de publicar na internet, seria preciso autenticar as rotas (por exemplo, com JWT).
- A coleção pessoal fica salva no navegador (`localStorage`), não no banco.
- As imagens dos mapas ainda não foram adicionadas; basta colocá-las em `pokedex-frontend/public/images/maps/` como `kanto.png` e `johto.png`.
