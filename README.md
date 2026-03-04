# QTIME API --- Sistema de Agendamento de Quadras

O **QTIME API** é o back-end do sistema de agendamento de quadras
desenvolvido para a Euro Futebol Society.

A API é responsável por toda a regra de negócio do sistema, incluindo
autenticação, controle de disponibilidade, reservas, fila de espera,
pagamentos e painel administrativo.

Este projeto foi reestruturado como uma aplicação profissional
independente, com foco em escalabilidade, organização e boas práticas de
engenharia de software.

------------------------------------------------------------------------

## 🚀 Tecnologias Utilizadas

-   Node.js
-   TypeScript
-   Express
-   Prisma ORM
-   PostgreSQL
-   Jest (testes automatizados)
-   Docker
-   Integração com Mercado Pago

------------------------------------------------------------------------

## 🏗️ Arquitetura

A API foi estruturada seguindo princípios de:

-   Separação de responsabilidades
-   Camada de serviços (Service Layer)
-   Camada de controllers
-   Camada de acesso a dados (Prisma)
-   Middlewares para autenticação e validação
-   Organização modular por domínio

### Estrutura base

    src/
     ├── controllers/
     ├── services/
     ├── repositories/
     ├── middlewares/
     ├── routes/
     ├── config/
     ├── utils/
     └── server.ts

------------------------------------------------------------------------

## 🔐 Funcionalidades

### 👤 Autenticação

-   Cadastro de usuário
-   Login com email e senha
-   Login com Google OAuth
-   Geração de JWT
-   Controle de acesso por perfil (cliente/admin)

### 📅 Agendamento

-   Visualização de horários disponíveis
-   Criação de reservas
-   Validação de conflitos de horário
-   Pagamento antecipado de 50%
-   Cancelamento com regras configuráveis

### ⏳ Fila de Espera

-   Entrada automática em fila
-   Promoção automática em caso de cancelamento
-   Notificação ao cliente

### 💳 Pagamentos

-   Integração com Mercado Pago
-   Pagamento via Pix e Cartão
-   Webhooks para confirmação automática
-   Registro de transações no banco

### 📊 Painel Administrativo

-   Criação manual de reservas
-   Cancelamento administrativo
-   Estatísticas financeiras
-   Controle de preços por quadra
-   Configuração de regras de cancelamento

------------------------------------------------------------------------

## 🗄️ Banco de Dados

Modelagem realizada com Prisma ORM utilizando MySQL.

Principais entidades:

-   User
-   Court
-   CourtSchedule
-   CourtPrice
-   MonthlyPlan
-   Reservation
-   Payment
-   Waitlist
-   CourtBlock

Migrações versionadas com Prisma Migrate.

------------------------------------------------------------------------

## 🧪 Testes

Testes automatizados utilizando:

-   Jest
-   Testes unitários
-   Testes de integração
-   Mock do Prisma para isolamento da regra de negócio

Executar:

    npm test

------------------------------------------------------------------------

## 🐳 Executando com Docker

    docker-compose up -d

A aplicação ficará disponível em:

    http://localhost:3000

------------------------------------------------------------------------

## ⚙️ Configuração do Ambiente

1️⃣ Clone o repositório

    git clone https://github.com/joaovardenski/euro-sports-back.git

2️⃣ Instale as dependências

    npm install

3️⃣ Configure o arquivo `.env`

    DATABASE_URL="mysql://user:password@localhost:3306/qtime"
    JWT_SECRET="your_secret"

4️⃣ Execute as migrações

    npx prisma migrate dev

5️⃣ Inicie o servidor

    npm run dev

------------------------------------------------------------------------

## 📈 Objetivos do Projeto

-   Criar uma API robusta e escalável
-   Aplicar boas práticas de arquitetura
-   Implementar testes automatizados
-   Preparar a aplicação para produção real
-   Servir como base para evolução futura

------------------------------------------------------------------------

## 👨‍💻 Autores

João Victor Vardenski de Andrade \ Yuri Madureira Gouveia \
Engenharia de Software - UEPG \
Fullstack Developers

------------------------------------------------------------------------

## 📄 Licença

Projeto privado para fins comerciais e evolução contínua.
