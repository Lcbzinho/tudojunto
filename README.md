# TudoJunto

Aplicação Node.js com Docker e PostgreSQL

## Estrutura

- **Node.js + Express**: Aplicação web
- **PostgreSQL**: Banco de dados
- **Docker Compose**: Orquestração dos containers

## Como executar

```bash
# Subir os containers
docker-compose up -d

# Verificar os logs
docker-compose logs -f

# Parar os containers
docker-compose down
```

## Endpoints

- `GET /` - Mensagem de boas-vindas
- `GET /health` - Verifica a conexão com o banco de dados

## Acesso

- Aplicação: http://localhost:3000
- PostgreSQL: localhost:5432
  - Usuário: postgres
  - Senha: postgres
  - Database: tudojunto
