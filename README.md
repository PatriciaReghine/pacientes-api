# 🩺 Clinic Scheduling API

API REST desenvolvida para gerenciamento de pacientes de uma clínica, utilizando Node.js, Express, Prisma ORM e PostgreSQL.

O projeto foi desenvolvido com foco em boas práticas de arquitetura, organização em camadas e implementação de funcionalidades comuns em sistemas corporativos.

---

## 🚀 Tecnologias

- Node.js
- Express.js
- Prisma ORM
- PostgreSQL
- Zod
- Nodemon

---

## 📂 Arquitetura

O projeto utiliza arquitetura em camadas, separando as responsabilidades da aplicação.

```
src
│
├── config
│   └── prisma.js
│
├── controllers
│
├── services
│
├── routes
│
├── middlewares
│
├── validators
│
├── errors
│
├── app.js
└── server.js
```

Fluxo da aplicação:

```
Request
    ↓
Routes
    ↓
Controllers
    ↓
Services
    ↓
Prisma ORM
    ↓
PostgreSQL
```

---

## 📌 Funcionalidades

### Pacientes

- Cadastro de pacientes
- Listagem de pacientes
- Busca de paciente por ID
- Atualização de cadastro
- Inativação (Soft Delete)

---

### Validações

- Nome obrigatório
- CPF obrigatório
- CPF único
- E-mail válido
- Telefone opcional

---

### Tratamento de erros

A API possui tratamento global de exceções através de middleware, retornando respostas padronizadas para erros de negócio e validação.

---

### Paginação

A listagem suporta paginação.

Exemplo:

```
GET /pacientes?page=1&limit=10
```

Resposta:

```json
{
  "data": [],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 25,
    "totalPages": 3
  }
}
```

---

### Busca por nome

Também é possível pesquisar pacientes por nome.

```
GET /pacientes?nome=pat
```

A busca é realizada de forma parcial e sem diferenciação entre letras maiúsculas e minúsculas.

---

## 📌 Endpoints

| Método | Endpoint | Descrição |
|---------|----------|-----------|
| POST | /pacientes | Cadastrar paciente |
| GET | /pacientes | Listar pacientes |
| GET | /pacientes/:id | Buscar paciente por ID |
| PUT | /pacientes/:id | Atualizar paciente |
| PATCH | /pacientes/:id/inativar | Inativar paciente |

---

## 💻 Como executar

Clone o projeto

```bash
git clone https://github.com/PatriciaReghine/pacientes-api.git
```

Entre na pasta

```bash
cd clinic-scheduling-api
```

Instale as dependências

```bash
npm install
```

Configure o arquivo `.env`

```
DATABASE_URL="postgresql://usuario:senha@localhost:5432/clinic_db"
```

Execute as migrations

```bash
npx prisma migrate dev
```

Inicie a aplicação

```bash
npm run dev
```

Servidor:

```
http://localhost:3000
```

---

## 📖 Conceitos aplicados

Durante o desenvolvimento foram aplicados conceitos importantes para APIs REST, como:

- Arquitetura em camadas
- Separação de responsabilidades
- Validação de dados
- Middleware
- Tratamento global de erros
- Soft Delete
- Paginação
- Busca utilizando filtros
- Organização de projeto
- Prisma ORM
- PostgreSQL

---

## 👩‍💻 Desenvolvido por

**Patrícia Reghine Schimanski**

Graduada em Análise e Desenvolvimento de Sistemas.

GitHub:
https://github.com/PatriciaReghine

LinkedIn:
www.linkedin.com/in/patrícia-reghine
