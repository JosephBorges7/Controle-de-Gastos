# Controle de Gastos

Sistema web para controle financeiro pessoal, com cadastro de pessoas e suas transações (receitas e despesas), exibindo saldos individuais e totais consolidados.

---

## 📋 Regras de Negócio

| Regra | Descrição |
|---|---|
| **Restrição de idade** | Pessoas **menores de 18 anos** só podem cadastrar **despesas**. Tentativas de registrar uma receita para um menor resultam em erro. |
| **Valor positivo** | O valor de qualquer transação deve ser maior ou igual a zero. |
| **Idade positiva** | A idade de uma pessoa não pode ser negativa. |
| **Deleção em cascata** | Ao deletar uma pessoa, **todas as suas transações** são automaticamente removidas do banco de dados. |
| **Saldo por pessoa** | O saldo individual é calculado como `Receitas - Despesas`. |
| **Saldo geral** | O saldo líquido geral é a soma de todos os saldos individuais. |

---

## 🏗️ Como foi construído

O projeto é dividido em duas aplicações independentes: **Backend** (API) e **Frontend** (SPA).

```
ControleGastos/
├── backend/   → API REST em .NET
└── frontend/  → Interface em React + TypeScript
```

### Backend — .NET 10 + SQLite

| Camada | Tecnologia | Descrição |
|---|---|---|
| API | ASP.NET Core | Controllers REST com validações |
| ORM | Entity Framework Core | Mapeamento de entidades e migrations |
| Banco | SQLite | Banco de dados em arquivo local (`.db`) |
| Docs | Swagger/OpenAPI | Interface para testar a API manualmente |

**Estrutura de pastas:**
```
backend/ControleGastos.API/
├── Controllers/       → Endpoints da API (Pessoas, Transações, Totais)
├── DTOs/              → Objetos de transferência de dados
├── Data/              → AppDbContext (configuração do EF Core)
├── Models/            → Entidades: Pessoa, Transacao, TipoTransacao (enum)
├── Program.cs         → Configuração da aplicação
└── appsettings.json   → Configurações (CORS, conexão)
```

**Endpoints disponíveis:**

| Método | Rota | Descrição |
|---|---|---|
| `GET` | `/api/pessoas` | Lista todas as pessoas |
| `POST` | `/api/pessoas` | Cria uma pessoa |
| `DELETE` | `/api/pessoas/{id}` | Remove uma pessoa e suas transações |
| `GET` | `/api/transacoes` | Lista todas as transações |
| `POST` | `/api/transacoes` | Cria uma transação (com validação de idade) |
| `GET` | `/api/totais` | Retorna saldos individuais e totais consolidados |

---

### Frontend — React + TypeScript + Vite

| Camada | Tecnologia | Descrição |
|---|---|---|
| Framework | React 19 | Componentes e estado local |
| Linguagem | TypeScript | Tipagem estática completa |
| Build | Vite | Servidor de desenvolvimento e bundler |
| Roteamento | React Router DOM | Navegação entre páginas |
| Ícones | Lucide React | Ícones vetoriais |
| Estilo | CSS Vanilla | Sem frameworks — controle total do design |

**Estrutura de pastas:**
```
frontend/src/
├── pages/         → Telas: Dashboard, Pessoas, Transacoes
├── styles/        → Arquivos CSS separados por contexto
├── types/         → Interfaces TypeScript (Pessoa, Transacao, etc.)
├── utils/         → Utilitários (formatBRL)
├── api.ts         → Funções de comunicação com o Backend
└── App.tsx        → Roteamento e layout principal
```

---

## ⚙️ Pré-requisitos

Antes de rodar o projeto, certifique-se de ter instalado:

- [.NET 10 SDK](https://dotnet.microsoft.com/download)
- [Node.js 20+](https://nodejs.org/) (inclui o npm)

---

## 🚀 Como executar

O projeto precisa de dois terminais rodando simultaneamente: um para o backend e outro para o frontend.

### 1. Backend (API)

```bash
# Entre na pasta da API
cd backend/ControleGastos.API

# Restaure as dependências (só necessário na primeira vez)
dotnet restore

# Inicie o servidor
dotnet run
```

A API estará disponível em: **`http://localhost:5204`**

A documentação Swagger pode ser acessada em: **`http://localhost:5204/swagger`**

> O banco de dados SQLite (`ControleGastos.db`) é criado automaticamente na primeira execução. Nenhuma migração manual é necessária.

---

### 2. Frontend (Interface)

Abra um **segundo terminal** e execute:

```bash
# Entre na pasta do frontend
cd frontend

# Instale as dependências (só necessário na primeira vez)
npm install

# Inicie o servidor de desenvolvimento
npm run dev
```

A interface estará disponível em: **`http://localhost:5173`**

> Se a porta `5173` já estiver em uso, o Vite usará automaticamente a próxima disponível (e.g., `5174`). Nesse caso, adicione a nova porta ao arquivo `backend/ControleGastos.API/appsettings.json` na chave `AllowedOrigins`.

---

## 🔧 Configuração

### Variável de ambiente do Frontend

A URL da API é configurada via variável de ambiente no arquivo `frontend/.env`:

```env
VITE_API_URL=http://localhost:5204/api
```

Altere esse valor caso o backend esteja rodando em outra porta ou servidor.

### CORS do Backend

As origens permitidas são configuradas no `backend/ControleGastos.API/appsettings.json`:

```json
"AllowedOrigins": [
  "http://localhost:5173",
  "http://localhost:5174",
  "http://localhost:3000"
]
```

Adicione ou remova entradas conforme necessário, sem precisar alterar o código.

---

## 🧪 Testando a Regra de Negócio Principal

Para verificar que a validação de idade está funcionando:

1. Acesse **Pessoas** e cadastre uma pessoa com idade inferior a 18 anos.
2. Acesse **Transações** e tente cadastrar uma **Receita** para essa pessoa.
3. O sistema deverá exibir a mensagem de erro: *"Menores de 18 anos apenas podem cadastrar despesas."*
4. Cadastrar uma **Despesa** para a mesma pessoa deve funcionar normalmente.
