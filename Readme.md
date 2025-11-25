# 🏗️ Clean Architecture Orders API

> Production-ready Orders Management API built with Clean Architecture, Domain-Driven Design, and Event-Driven Architecture principles.

[![TypeScript](https://img.shields.io/badge/TypeScript-5.5-blue?logo=typescript)](https://www.typescriptlang.org/)
[![Node.js](https://img.shields.io/badge/Node.js-20+-green?logo=node.js)](https://nodejs.org/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-15+-blue?logo=postgresql)](https://www.postgresql.org/)
[![Fastify](https://img.shields.io/badge/Fastify-4.28-black?logo=fastify)](https://www.fastify.io/)

## 📋 Table of Contents

- [Overview](#-overview)
- [Architecture](#-architecture)
- [Tech Stack](#-tech-stack)
- [Features](#-features)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [API Endpoints](#-api-endpoints)
- [Database Schema](#-database-schema)
- [Design Patterns](#-design-patterns)
- [Development](#-development)

---

## 🎯 Overview

This project demonstrates a **production-ready** implementation of Clean Architecture principles for an order management system. It showcases best practices in software design, including Domain-Driven Design (DDD), Hexagonal Architecture, and Event-Driven Architecture with the Transactional Outbox Pattern.

**Key Highlights:**
- ✨ Clean Architecture with clear separation of concerns
- 🎯 Domain-Driven Design with rich domain models
- 🔄 Event-Driven Architecture with Outbox Pattern
- 🗄️ PostgreSQL for data persistence
- 📦 TypeScript for type safety
- ⚡ Fastify for high-performance HTTP
- 🧪 Comprehensive testing strategy

---

## 🏛️ Architecture

The application follows **Clean Architecture** (also known as Hexagonal Architecture or Ports & Adapters):

```
┌─────────────────────────────────────────────────────────┐
│                     Infrastructure                      │
│  ┌──────────────────────────────────────────────────┐   │
│  │              Application Layer                   │   │
│  │  ┌────────────────────────────────────────────┐  │   │
│  │  │           Domain Layer                     │  │   │
│  │  │  • Entities (Order)                        │  │   │
│  │  │  • Value Objects (SKU, Money, Quantity)    │  │   │
│  │  │  • Domain Events                           │  │   │
│  │  │  • Business Rules                          │  │   │
│  │  └────────────────────────────────────────────┘  │   │
│  │  • Use Cases (CreateOrder, AddItemToOrder)       │   │
│  │  • Ports (Interfaces)                            │   │
│  │  • DTOs                                          │   │
│  └──────────────────────────────────────────────────┘   │
│  • HTTP Controllers (Fastify)                           │
│  • Repositories (PostgreSQL / In-Memory)                │
│  • Event Bus (Outbox Pattern)                           │
│  • Database Migrations                                  │
└─────────────────────────────────────────────────────────┘
```

**Layers:**
- **Domain**: Core business logic, entities, value objects
- **Application**: Use cases, business workflows, ports
- **Infrastructure**: External dependencies, frameworks, databases

---

## 🛠️ Tech Stack

| Category | Technology |
|----------|-----------|
| **Language** | TypeScript 5.5 |
| **Runtime** | Node.js 20+ |
| **Framework** | Fastify 4.28 |
| **Database** | PostgreSQL 15+ |
| **ORM** | Native pg driver |
| **Testing** | Vitest |
| **Logging** | Pino |
| **Process Manager** | tsx (development) |

---

## ✨ Features

### 🎯 Core Features
- ✅ Create orders with unique SKU identifiers
- ✅ Add multiple items to orders
- ✅ Automatic price calculation
- ✅ Multi-currency support
- ✅ Event-driven architecture

### 🔧 Technical Features
- ✅ **Clean Architecture** with dependency inversion
- ✅ **Domain-Driven Design** with rich domain models
- ✅ **Transactional Outbox Pattern** for reliable event publishing
- ✅ **Repository Pattern** with multiple implementations (PostgreSQL, In-Memory)
- ✅ **Database Migrations** for schema versioning
- ✅ **Structured Logging** with Pino
- ✅ **Type Safety** with TypeScript
- ✅ **Error Handling** with Result pattern
- ✅ **Graceful Shutdown** handling

---

## 📁 Project Structure

```
clean-orders/
├── src/
│   ├── domain/                      # 🎯 Domain Layer
│   │   ├── entities/                # Business entities
│   │   │   └── Order.ts
│   │   ├── value-objects/           # Immutable value objects
│   │   │   ├── SKU.ts
│   │   │   ├── Money.ts
│   │   │   ├── Quantity.ts
│   │   │   ├── Currency.ts
│   │   │   └── OrderItem.ts
│   │   ├── events/                  # Domain events
│   │   │   ├── DomainEvent.ts
│   │   │   ├── OrderCreated.ts
│   │   │   └── ItemAddedToOrder.ts
│   │   └── errors/                  # Domain errors
│   │
│   ├── application/                 # 📋 Application Layer
│   │   ├── use-cases/               # Business workflows
│   │   │   ├── CreateOrder.ts
│   │   │   └── AddItemToOrder.ts
│   │   ├── ports/                   # Interfaces (contracts)
│   │   │   ├── OrderRepository.ts
│   │   │   ├── PricingService.ts
│   │   │   ├── EventBus.ts
│   │   │   ├── Logger.ts
│   │   │   └── ServerDependencies.ts
│   │   ├── dto/                     # Data Transfer Objects
│   │   │   ├── CreateOrderDTO.ts
│   │   │   └── AddItemToOrderDTO.ts
│   │   └── errors.ts                # Application errors
│   │
│   ├── infrastructure/              # 🔧 Infrastructure Layer
│   │   ├── http/                    # HTTP adapter (Fastify)
│   │   │   ├── Server.ts
│   │   │   ├── StaticPricingService.ts
│   │   │   └── controllers/
│   │   │       └── OrderControllers.ts
│   │   ├── persistence/             # Data persistence
│   │   │   ├── in-memory/
│   │   │   │   └── InMemoryOrderRepository.ts
│   │   │   └── postgres/
│   │   │       └── PostgresOrderRepository.ts
│   │   ├── messaging/               # Event handling
│   │   │   ├── NoopEventBus.ts
│   │   │   ├── OutboxEventBus.ts
│   │   │   └── OutboxDispatcher.ts
│   │   ├── logging/
│   │   │   └── PinoLogger.ts
│   │   └── database/
│   │       └── DatabaseFactory.ts
│   │
│   ├── composition/                 # 🎭 Dependency Injection
│   │   ├── container.ts             # Composition Root
│   │   └── config.ts                # Configuration
│   │
│   ├── shared/                      # 🔄 Shared utilities
│   │   └── Result.ts                # Result pattern
│   │
│   └── main.ts                      # 🚀 Application entry point
│
├── db/
│   └── migrations/                  # Database migrations
│       └── 001_init.sql
│
├── scripts/
│   └── migrate.ts                   # Migration runner
│
├── tests/                           # 🧪 Tests
│
├── .env.example                     # Environment template
├── .gitignore
├── package.json
├── tsconfig.json
└── vitest.config.ts
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js 20+
- PostgreSQL 15+
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/clean-architecture-orders-api.git
   cd clean-architecture-orders-api
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` with your configuration:
   ```env
   NODE_ENV=development
   PORT=3000
   DATABASE_TYPE=postgres
   DATABASE_URL=postgresql://user:password@localhost:5432/orders
   LOG_LEVEL=info
   ```

4. **Start PostgreSQL**
   ```bash
   # Using Docker
   npm run db:up
   
   # Or start your local PostgreSQL instance
   ```

5. **Run database migrations**
   ```bash
   npm run db:migrate
   ```

6. **Start the application**
   ```bash
   npm run dev
   ```

The API will be available at `http://localhost:3000`

### Quick Test

```bash
# Health check
curl http://localhost:3000/health

# Create an order
curl -X POST http://localhost:3000/orders \
  -H "Content-Type: application/json" \
  -d '{"orderSku": "ORDER-001"}'

# Add an item
curl -X POST http://localhost:3000/orders/ORDER-001/items \
  -H "Content-Type: application/json" \
  -d '{"productSku": "LAPTOP-001", "quantity": 2}'
```

---

## 📡 API Endpoints

### Health Check
```http
GET /health
```
Returns the health status of the application.

**Response:**
```json
{
  "status": "ok",
  "timestamp": "2025-11-25T12:00:00.000Z"
}
```

### Create Order
```http
POST /orders
Content-Type: application/json

{
  "orderSku": "ORDER-123"
}
```

**Response:**
```json
{
  "message": "Order created successfully"
}
```

### Add Item to Order
```http
POST /orders/:orderSku/items
Content-Type: application/json

{
  "productSku": "LAPTOP-001",
  "quantity": 2
}
```

**Response:**
```json
{
  "message": "¡Item added successfully!"
}
```

---

## 🗄️ Database Schema

### Orders Table
```sql
CREATE TABLE orders (
    id UUID PRIMARY KEY,
    customer_id UUID NOT NULL UNIQUE,
    status VARCHAR(50) NOT NULL DEFAULT 'pending',
    total_amount DECIMAL(10,2) NOT NULL DEFAULT 0.00,
    currency VARCHAR(3) NOT NULL DEFAULT 'EUR',
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);
```

### Order Items Table
```sql
CREATE TABLE order_items (
    id UUID PRIMARY KEY,
    order_id UUID NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
    sku VARCHAR(100) NOT NULL,
    quantity INTEGER NOT NULL CHECK (quantity > 0),
    unit_price DECIMAL(10,2) NOT NULL CHECK (unit_price >= 0),
    total_price DECIMAL(10,2) NOT NULL CHECK (total_price >= 0),
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);
```

### Outbox Table (Event Sourcing)
```sql
CREATE TABLE outbox (
    id UUID PRIMARY KEY,
    aggregate_id UUID NOT NULL,
    aggregate_type VARCHAR(100) NOT NULL,
    event_type VARCHAR(100) NOT NULL,
    event_data JSONB NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
    published_at TIMESTAMP WITH TIME ZONE
);
```

---

## 🎨 Design Patterns

### 1. **Clean Architecture**
Separation of concerns with dependency inversion principle.

### 2. **Domain-Driven Design**
- **Entities**: `Order` with identity and lifecycle
- **Value Objects**: `SKU`, `Money`, `Quantity` (immutable)
- **Domain Events**: `OrderCreated`, `ItemAddedToOrder`
- **Aggregates**: `Order` as aggregate root

### 3. **Repository Pattern**
Abstract data access with multiple implementations:
- `InMemoryOrderRepository` for testing
- `PostgresOrderRepository` for production

### 4. **Transactional Outbox Pattern**
Ensures reliable event publishing:
1. Events saved in `outbox` table within same transaction
2. Background worker (`OutboxDispatcher`) publishes events
3. Guarantees at-least-once delivery

### 5. **Dependency Injection**
Composition root in `container.ts` manages all dependencies.

### 6. **Result Pattern**
Type-safe error handling without exceptions:
```typescript
type Result<T, E> = { success: true; value: T } | { success: false; error: E }
```

---

## 🧪 Development

### Available Scripts

```bash
# Development
npm run dev              # Start dev server with hot reload

# Database
npm run db:up            # Start PostgreSQL with Docker
npm run db:down          # Stop PostgreSQL
npm run db:migrate       # Run database migrations

# Background Workers
npm run worker:outbox    # Start outbox event dispatcher

# Testing
npm test                 # Run tests
npm run test:watch       # Run tests in watch mode

# Build
npm run build            # Build for production
npm start                # Start production server
```

### Running with In-Memory Database

For development/testing without PostgreSQL:
```env
DATABASE_TYPE=memory
```

### Running the Outbox Dispatcher

The outbox dispatcher processes domain events:
```bash
npm run worker:outbox
```

It runs every 5 seconds, processing unpublished events from the `outbox` table.

---

## 📝 License

MIT

---

## 👨‍💻 Author

**Daniel Martin Quesada**

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

---

## 📚 Learning Resources

This project demonstrates:
- Clean Architecture by Robert C. Martin
- Domain-Driven Design by Eric Evans
- Hexagonal Architecture by Alistair Cockburn
- Transactional Outbox Pattern
- SOLID Principles
- Type-Safe Error Handling

---

Made with ❤️ and TypeScript
