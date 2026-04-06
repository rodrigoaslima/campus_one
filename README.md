# Campus One

Aplicativo mobile desenvolvido em React Native com Expo para a atividade avaliativa da disciplina **Programação para Dispositivos Móveis I**.

O projeto corresponde à **Parte 1** do enunciado, com foco em **interface mobile (UI/UX)**, navegação, formulários, experiência do usuário e uso de hooks, sem necessidade de integração com banco de dados nesta etapa.

## Objetivo

Construir um aplicativo de gerenciamento acadêmico para instituição de ensino superior tecnológica, contemplando:

- autenticação de usuário
- dashboard principal
- cadastro de alunos
- cadastro de professores
- cadastro de disciplinas
- consulta de boletim

## Tecnologias Utilizadas

- React Native
- Expo
- TypeScript
- Expo Router
- Styled Components
- Hooks do React (`useState`, `useEffect`, `useContext`)

## Estrutura do Projeto

```text
app/
src/
  components/
  context/
  hooks/
  screens/
  services/
  styles/
  types/
```

## Funcionalidades Implementadas

### 1. Tela de Login

- campo de login ou email
- campo de senha
- validação de preenchimento
- mensagem de erro
- login com redirecionamento para a tela principal

### 2. Dashboard

- acesso aos módulos principais
- navegação para:
  - cadastro de alunos
  - cadastro de professores
  - cadastro de disciplinas
  - consulta de boletim

### 3. Cadastro de Alunos

Campos implementados:

- Nome
- Matrícula
- Curso
- Email
- Telefone
- CEP
- Endereço
- Cidade
- Estado

### 4. Cadastro de Professores

Campos implementados:

- Nome
- Titulação
- Área de atuação
- Tempo de docência
- Email

### 5. Cadastro de Disciplinas

Campos implementados:

- Nome da disciplina
- Carga horária
- Professor responsável
- Curso
- Semestre

### 6. Visualização de Boletim

Exibição com dados simulados contendo:

- disciplina
- nota 1
- nota 2
- média
- situação

## Hooks Utilizados

- `useState` para formulários, estados de tela e controle de dados temporários
- `useEffect` para inicialização e carregamento de dados simulados
- `useContext` para autenticação e armazenamento temporário dos cadastros

## Identidade Visual

O layout foi refinado com base no manual institucional do **Centro Paula Souza / Fatec**, utilizando apenas:

- paleta de cores inspirada na identidade visual
- tipografia alinhada à proposta institucional
- estilo visual mais corporativo e organizado

Sem uso de logotipos ou imagens institucionais.

## Execução do Projeto

Recomendação de ambiente:

- Node.js `20.19.6`

Comandos:

```powershell
nvm use 20.19.6
cd c:\Users\Administrador\Documents\Faculdade\dispositivo-moveis\projeto\campus-one
C:\nvm4w\nodejs\npx.cmd expo start --clear --port 8082
```

## Observações

- Nesta etapa, os dados são simulados e armazenados temporariamente.
- O projeto foi estruturado para facilitar evolução futura com API REST e banco de dados.
- A navegação foi implementada com **Expo Router**, solução de rotas do ecossistema Expo.

## Autor

Projeto acadêmico desenvolvido para fins de avaliação da disciplina.
