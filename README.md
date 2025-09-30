# Trabalho Prático 01: E-commerce Básico com Vue.js e Node.js

## Autores

* 196672 - Arthur Chagas Dronov da Cruz
* 195430 - Luiz Antonio Araújo da Silva

## Tecnologias Utilizadas

#### **Back-end**
* **Node.js:** Ambiente de execução JavaScript.
* **Express.js:** Framework para criação da API.
* **MongoDB:** Banco de dados NoSQL para armazenamento dos produtos.
* **Mongoose:** ODM para modelagem dos dados do MongoDB.
* **CORS:** Middleware para permitir requisições de origens diferentes.
* **Dotenv:** Para gerenciamento de variáveis de ambiente.

#### **Front-end**
* **Vue.js 3:** Framework progressivo para a construção da interface.
* **Vite:** Ferramenta de build e servidor de desenvolvimento.
* **Vue Router:** Para gerenciamento de rotas da SPA.
* **Axios:** Cliente HTTP para realizar as chamadas à API.
* **CSS:** Estilização com variáveis globais e estilos "scoped".

### CONFIGURAÇÂO BACKEND
$ cd backend $

$ npm install $

# Crie um arquivo .env na raiz da pasta 'backend'
# e adicione a sua string de conexão do MongoDB

# Crie um arquivo chamado `.env` e adicione a seguinte linha, substituindo pelo seu link de conexão:

MONGO_URI=mongodb+srv://...

$ node app/index.js $

### CONFIGURAÇÂO FRONTEND

# Em um novo terminal, navegue até a pasta do frontend
$ cd frontend/trabalho-frontend $

$ npm install $

# Crie um arquivo .env na raiz da pasta 'trabalho-frontend'
# para configurar a URL da sua API local

VITE_BASE_URL=http://localhost:3000

# Ou coloque a URL da onde receberá a API backend

$ npm run dev $