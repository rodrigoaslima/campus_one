# Campus One

Aplicativo mobile em React Native com Expo para a atividade **App Scholar - Parte 2**.

Agora o projeto possui:

- app mobile com Expo Router
- backend Node.js + Express
- banco SQLite
- APIs REST
- autenticacao JWT com Bearer token
- roles `aluno`, `professor` e `administrador`
- consumo de ViaCEP
- consumo de IBGE Localidades

## Estrutura

```text
campus_one/
  app/                 rotas do Expo Router
  src/                 telas, componentes, contextos e services do app
  backend/             API REST Express + SQLite
```

## Requisitos

Use Node.js `20.19.4` ou superior. Com nvm:

```bash
nvm use 20.19.4
```

## Instalar dependencias

```bash
cd campus_one
npm install --legacy-peer-deps
cd backend
npm install
```

## Inicializar banco SQLite

```bash
cd campus_one/backend
cp .env.example .env
npm run init-db
```

Usuarios de teste:

```text
admin@campus.com / 123456
professor@campus.com / 123456
aluno@campus.com / 123456
```

## Rodar backend

```bash
cd campus_one/backend
npm start
```

API:

```text
http://localhost:3333/api
```

## Rodar app

Em outro terminal:

```bash
cd campus_one
npm start
```

Se estiver testando em celular fisico, mantenha celular e computador na mesma rede. O app tenta descobrir o IP do host pelo Expo. Se precisar forcar a URL da API:

```bash
EXPO_PUBLIC_API_URL=http://SEU_IP:3333/api npm start
```

## Regras de acesso

### Cadastro publico

A tela de cadastro fica aberta para permitir criar o primeiro acesso. O usuario escolhe a role:

- aluno
- professor
- administrador

### Administrador

- gerencia alunos
- gerencia professores
- cria/remove disciplinas
- vincula professor em disciplina
- vincula aluno em disciplina
- bloqueia/desbloqueia acesso de aluno e professor
- consulta boletim por matricula

### Professor

- visualiza apenas disciplinas vinculadas
- adiciona/altera notas das disciplinas vinculadas
- nao apaga notas
- se nao tiver materia vinculada, ve a mensagem:

```text
Nenhuma materia vinculada, procurar a administracao
```

### Aluno

- visualiza apenas suas materias e notas
- nao edita dados academicos
- se nao tiver materia vinculada, ve a mensagem:

```text
Nenhuma materia vinculada, procurar a administracao
```

### Acesso bloqueado

Se aluno ou professor estiver bloqueado, o app mostra:

```text
Acesso bloqueado, procurar a administracao
```

## APIs externas

- ViaCEP: preenchimento automatico de endereco por CEP.
- IBGE Localidades: carregamento de estados e cidades.

## Scripts uteis

```bash
npm run typecheck
npm run backend:init
npm run backend:start
```
