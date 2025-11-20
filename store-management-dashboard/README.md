# Store Management Dashboard

Frontend em Next.js 14 que consome:

- API da loja (`NEXT_PUBLIC_API_BASE_URL`, ex.: http://localhost:8090)
- API de autenticação (`NEXT_PUBLIC_AUTH_BASE_URL`, ex.: http://localhost:8089)

## Pré‑requisitos

- Node 18+ com Corepack (para `pnpm`)
- Docker + Docker Compose (para rodar a versão containerizada)

## Variáveis

| Variável | Uso | Padrão |
| --- | --- | --- |
| `NEXT_PUBLIC_API_BASE_URL` | Base para `/api/**` (filiais/ferramentas/materiais) | `http://localhost:8090` |
| `NEXT_PUBLIC_AUTH_BASE_URL` | Base para `/auth/**` (login) | `http://localhost:8089` |
| `HOST_PORT` | Porta exposta quando usa Docker | `3001` |
| `PORT` | Porta interna do Next | `3000` |

Crie um `.env.local` se quiser sobrescrever esses valores no desenvolvimento local.

## Desenvolvimento local

```bash
cd store-management-dashboard
npx pnpm install
npx pnpm dev --port 3000
```

Abra http://localhost:3000. O comando `pnpm build && pnpm start -p 3000` gera e serve a versão de produção.

## Via Docker

```bash
cd store-management-dashboard
HOST_PORT=8084 \
NEXT_PUBLIC_API_BASE_URL=http://localhost:8090 \
NEXT_PUBLIC_AUTH_BASE_URL=http://localhost:8089 \
docker compose up -d --build
```

O dashboard ficará em http://localhost:8084. Para encerrar: `docker compose down`.

## Fluxo

1. Faça login em `/login` com credenciais criadas via API da loja. O front chama `POST /auth/login` e armazena o JWT.
2. A partir do dashboard é possível gerenciar filiais, ferramentas e materiais; as tabelas usam o token via `Authorization: Bearer ...`.

## Testes Selenium

Para satisfazer o pedido do Selenium, rodar o dashboard e executar o script que cria uma filial temporária e autentica via UI:

```bash
cd store-management-dashboard
HOST_PORT=8084 \
NEXT_PUBLIC_API_BASE_URL=http://localhost:8090 \
NEXT_PUBLIC_AUTH_BASE_URL=http://localhost:8089 \
docker compose up -d --build
npx pnpm approve-builds
npx pnpm selenium:test
```

O teste usa Chrome Headless para preencher o formulário em `/login`, submeter e esperar pelo campo de busca que só aparece no dashboard autenticado; o log no terminal informa sucesso ou falhas.
