# GestãoPro — Painel Administrativo Full Stack

Aplicação web Full Stack de gestão de clientes e análise de métricas, desenvolvida com **React, TypeScript e Material UI** no front-end e **Python com FastAPI** no back-end, com autenticação stateless via **JWT**, senhas criptografadas com **bcrypt** e persistência em **SQLite**.

## 🔗 Links da Aplicação

- **Aplicação Online (Vercel):** https://dashboard-gilt-mu-jonjirtos1.vercel.app/
- **Documentação Interativa da API (Swagger / Render):** https://gestaopro-api-ojfu.onrender.com/docs

> **Nota sobre o servidor gratuito:** O back-end está hospedado no plano gratuito do Render, que entra em hibernação após 15 minutos de inatividade. A primeira requisição (login) pode levar cerca de 30 a 50 segundos para acordar o servidor; após isso, a navegação é instantânea.

### Credenciais de Demonstração

- **E-mail:** `admin@gestaopro.com`
- **Senha:** `123456`
  _(Você também pode criar uma nova conta diretamente pela tela de login)._

---

## 📸 Preview

### Tela de Login & Cadastro

![Tela de Login](./public/login.png)

### Dashboard Analítico

![Dashboard](./public/dashboard.png)

### Gestão de Clientes (CRUD)

![Tela de Clientes](./public/cliente.png)

---

## 🚀 Funcionalidades & Arquitetura

- **Autenticação e Segurança:** Login e registro de usuários com validação de e-mail único (`HTTP 409 Conflict`), hash de senhas com `bcrypt` e proteção de rotas via token **JWT** (`Bearer`).
- **Dashboard Dinâmico:** Métricas e gráficos filtráveis por período (`7d`, `30d`, `6m`) consumidos via API protegida.
- **Gestão de Clientes:** Listagem com busca em tempo real e cadastro de novos clientes via modal, com persistência em banco **SQLite** e _seed_ automático de dados iniciais.
- **Arquitetura Desacoplada:** Camada de serviços isolada no front-end (`src/services/api.ts`), rotas privadas com React Router (`<Outlet />`), variáveis de ambiente para segredos (`SECRET_KEY`, `VITE_API_URL`) e configuração dinâmica de **CORS**.
- **Design Responsivo:** Interface adaptada para desktop e dispositivos móveis utilizando componentes do **Material UI (MUI)**.

---

## 🛠️ Tecnologias Utilizadas

**Front-end**

- React + TypeScript
- Vite
- Material UI (MUI)
- React Router DOM

**Back-end**

- Python + FastAPI
- SQLite (`sqlite3`)
- PyJWT & bcrypt
- Pydantic & Uvicorn

---

## 💻 Como rodar localmente

### 1. Clone o repositório

```bash
git clone [https://github.com/gustavociriaco1/Dashboard.git](https://github.com/gustavociriaco1/Dashboard.git)
cd Dashboard
```
