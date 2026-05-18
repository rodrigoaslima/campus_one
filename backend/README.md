# Campus One Backend

API REST em Node.js + Express para a Parte 2 do App Scholar.

## Stack

- Node.js
- Express
- SQLite
- JWT com Bearer token

## Setup

```bash
cd campus_one/backend
npm install
cp .env.example .env
npm run init-db
npm start
```

A API roda por padrao em:

```text
http://localhost:3333/api
```

## Usuarios de teste

Criados por `npm run init-db`:

```text
admin@campus.com / 123456
professor@campus.com / 123456
aluno@campus.com / 123456
```

## Rotas publicas

- `GET /api/health`
- `POST /api/auth/register`
- `POST /api/login`

## Rotas com token

Enviar:

```text
Authorization: Bearer <token>
```

### Administrador

- `GET /api/usuarios`
- `PATCH /api/usuarios/:id/acesso`
- `DELETE /api/usuarios/:id`
- `GET /api/alunos`
- `POST /api/alunos`
- `PUT /api/alunos/:id`
- `DELETE /api/alunos/:id`
- `GET /api/professores`
- `POST /api/professores`
- `PUT /api/professores/:id`
- `DELETE /api/professores/:id`
- `POST /api/disciplinas`
- `PUT /api/disciplinas/:id`
- `DELETE /api/disciplinas/:id`
- `PUT /api/disciplinas/:disciplinaId/professor`
- `POST /api/disciplinas/:disciplinaId/alunos`

### Professor

- `GET /api/professor/disciplinas`
- `GET /api/professor/disciplinas/:disciplinaId/alunos`
- `POST /api/professor/notas`
- `PUT /api/professor/notas`

### Aluno

- `GET /api/aluno/materias`
- `GET /api/aluno/notas`
- `GET /api/boletim/:matricula`

## Modelagem

O banco usa uma tabela central `usuarios` para autenticar e controlar `role`, com tabelas de perfil para `alunos`, `professores` e `administradores`. Os vinculos academicos ficam em `disciplinas`, `aluno_disciplinas` e `notas`.
