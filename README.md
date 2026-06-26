# ATV 2 Frontend - CRUD de Filmes

## Tecnologias

- Next.js
- React
- TypeScript
- CSS Modules

## Requisitos

- Node.js instalado
- npm instalado
- Backend rodando em `http://localhost:3001`

## Configuração

Instale as dependências:

```bash
npm install
```

Crie um arquivo `.env` na raiz do projeto e coloque:

```env
NEXT_PUBLIC_API_URL=http://localhost:3001
```

## Como Rodar

Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

Abra o app no navegador:

```txt
http://localhost:3000
```

## Funcionalidades

- Listar filmes vindos do backend
- Criar um novo filme
- Mostrar imagem, título e nota do filme
- Editar um filme
- Excluir um filme

## Páginas Principais

- `/` - lista de filmes
- `/movies/create` - formulário de criação de filme
- `/movies/[id]/edit` - formulário de edição de filme

## Dupla

Thaís de Souza e Gustavo Raponi.
