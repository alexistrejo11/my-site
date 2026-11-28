# Database & Persistence Knowledge Hub

> Welcome to storage and persistence. This module takes you from the physical and logical principles behind database engines to advanced production tuning strategies.

---

## Curated Learning Roadmap

### 1. Foundations First

| Note | Focus |
|------|--------|
| [[01_What_is_a_DB_History]] | Where modern engines came from and why they exist |
| [[02_SQL_vs_NoSQL]] | Relational vs document/key-value—when each model fits |
| [[04_Interacting_With_Data]] | Raw SQL vs sqlc vs ORMs—the abstraction tradeoff |

### 2. Technology Deep Dives

| Track | Note | Focus |
|-------|------|--------|
| **Relational** | [[01_Postgres_Architecture]] | PostgreSQL internals, indexes, transactions |
| **Document** | [[01_Mongo_Architecture]] | Flexible schemas, aggregation, scaling patterns |
| **Caching** | [[01_Redis_As_A_Cache]] | In-memory speed, event loop, cache-aside patterns |

### 3. Quick Links (Technology Hubs)

| System | Hub note |
|--------|----------|
| PostgreSQL | [[PostgreSQL]] |
| Redis | [[Redis]] |
| MongoDB | [[MongoDB]] |

---

## Key Concepts (Cheat Sheet)

| Term | Definition |
|------|------------|
| **DBMS** | Software that manages the database (PostgreSQL, MongoDB, Redis, etc.) |
| **Schema** | Logical structure of stored data |
| **Transaction** | Unit of work that satisfies ACID properties (in relational systems) |
| **Query** | Request for data (SQL, driver API, ORM method) |
| **Index** | Structure that accelerates lookups at the cost of write overhead |

---

## Progress

| Area | Status |
|------|--------|
| Foundations | 📝 In progress |
| PostgreSQL deep dive | 🔲 Planned |
| MongoDB deep dive | 🔲 Planned |
| Redis / caching | ✅ Published ([[01_Redis_As_A_Cache]]) |
| Data access patterns | ✅ Published ([[04_Interacting_With_Data]]) |
