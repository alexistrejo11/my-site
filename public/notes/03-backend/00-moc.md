# Backend Engineering Master Roadmap

> A curated encyclopedia of backend engineering knowledge — from first principles to production-grade systems.
> Start at `00_Introduction` if you're onboarding. Jump to any pillar if you know what you need.

---

## Gateway — Start Here

| File | Description |
|------|-------------|
| [[01_Welcome_to_the_Machine]] | Client-Server model, HTTP lifecycle, anatomy of a backend server |
| [[02_The_Backend_Glosary]] | Interactive cheat sheet — 60+ terms, each linked to its deep-dive note |
| [[03_History_and_Evolution]] | From CGI scripts to serverless — 30 years of architectural evolution |
| [[04_The_Perfect_API_Design]] | REST, gRPC, GraphQL contracts and HTTP status code reference |

---

## Phase 1 — Frameworks

*Production runtime environments. Pick a framework, learn it deeply.*

| Technology | Description |
|------------|-------------|
| [[00_Spring_MOC]] | Spring Boot — IoC, Data, Web, Security, Testing (enterprise hub) |
| [[00_Django_MOC]] | Django web framework (Python) — batteries-included |
| [[00_FastAPI_MOC]] | FastAPI — high-performance async APIs |

---

## Phase 2 — Architecture Patterns

*How to organize code and systems for long-term maintainability.*

| Note | Description |
|------|-------------|
| [[01_Monoliths_vs_Microservices]] | Decision framework, tradeoffs, and Conway's Law |
| [[02_Modular_Monoliths]] | Internal module boundaries — the pragmatic middle ground |
| [[03_Clean_Architecture]] | Dependency rules, layer responsibilities, testability |
| `Design_Patterns/` | GoF and modern patterns: Factory, Strategy, Observer, Proxy |
| `System_Design/` | Scalability, availability, consistency tradeoffs |
| `Business_Logic/` | Domain modeling, invariants, aggregate roots |
| `Execution_Patterns/` | Thread pools, reactive, virtual threads |
| `Middleware/` | Cross-cutting concerns, filter chains, interceptors |
| `Proxying_Load_Balancing/` | Nginx, API gateways, load balancing algorithms |
| `Error_Handling/` | Resilience patterns: circuit breaker, retry, fallback |

---

## Phase 3 — Communication Patterns

*How services talk to each other — synchronously and asynchronously.*

| Note | Description |
|------|-------------|
| [[01_Sync_vs_Async]] | Blocking vs non-blocking models, CompletableFuture, Virtual Threads |
| [[02_gRPC_Deep_Dive]] | Protobuf encoding, HTTP/2 framing, streaming modes |
| [[03_Serialization_Protocols]] | JSON vs Protobuf vs Avro — performance and schema evolution |
| `Protocols_And_Backend/http_in_backend/` | HTTP deep dive: headers, keep-alive, chunked transfer |
| `Routing/` | URL routing strategies, path parameters, query params |
| `Inner_Outer_Communication/` | Internal vs external service communication patterns |

---

## Phase 4 — Databases & Caching

*Every system's persistence layer — choosing the right store for the job.*

| Hub | Description |
|-----|-------------|
| [[00_Database_MOC]] | Full learning path — foundations, SQL vs NoSQL, access layers, deep dives |

### Highlights
| Note | Description |
|------|-------------|
| [[04_Interacting_With_Data]] | Raw SQL vs sqlc vs ORMs — abstraction tradeoffs |
| [[02_SQL_vs_NoSQL]] | Relational vs document models — ACID vs BASE |
| [[01_Redis_As_A_Cache]] | Redis single-threaded architecture and caching patterns |
| [[PostgreSQL]] · [[Redis]] · [[MongoDB]] | Technology hubs |

---

## Phase 5 — Messaging & Events

*Asynchronous communication at scale — event-driven architectures.*

### Foundations
| Topic | Description |
|-------|-------------|
| `01_Foundations/` | Message brokers vs log brokers, delivery guarantees, at-least-once vs exactly-once |

### Technology Deep Dives
| Technology | Notes |
|------------|-------|
| [[01_What_is_Kafka]] | Kafka fundamentals — topics, partitions, offsets |
| [[02_Core_Concepts]] | Producers, consumers, brokers |
| [[03_Producers_Consumers]] | Producer/consumer configuration and patterns |
| [[04_Topics_Partitions_Offsets]] | Partition strategy and offset management |
| [[05_Brokers_Clusters]] | Cluster topology and replication |
| [[01_Replication_and_Acks]] | Replication factor, ISR, acks |
| [[02_Consumer_Groups]] | Parallel consumption and rebalancing |
| [[03_Partition_Rebalancing]] | Rebalancing protocols |
| [[04_Zookeeper_KRaft]] | Coordination: ZooKeeper vs KRaft |
| [[05_Log_Compaction]] | Log compaction and retention |
| [[01_Message_Ordering_Guarantees]] | Ordering within partitions |
| [[02_Idempotent_Producers]] | Exactly-once producer semantics |
| [[03_Transactions]] | Kafka transactions |
| [[04_Dead_Letter_Queues]] | DLQ patterns for error handling |
| [[05_Schema_Registry_Avro]] | Schema Registry and Avro encoding |
| `03_RabbitMQ/` | AMQP broker — exchanges, queues, routing keys |

---

## Phase 6 — Observability & Security

*Making systems debuggable, measurable, and protected.*

| Note | Description |
|------|-------------|
| [[01_The_Three_Pillars]] | Metrics (Prometheus), Logs (Loki), Traces (Jaeger) — full stack |
| [[02_Authentication_AuthZ]] | JWT, OAuth2, RBAC, session management |
| [[03_Rate_Limiting_CORS]] | Token bucket, sliding window, CORS preflight |
| `Security/` | Spring Security filter chain deep dive |
| `Monitoring/` | SLO/SLA definitions, alerting strategies |

---

## Progress

| Phase | Pillar | Status |
|-------|--------|--------|
| Gateway | Introduction & Glossary | ✅ Published |
| 1 | Spring Boot Framework | 📝 In Progress |
| 1 | Django Framework | 📝 In Progress |
| 1 | FastAPI / Gin Go | 🔲 Planned |
| 2 | Architecture Patterns | 📝 In Progress |
| 3 | Communication Patterns | 📝 In Progress |
| 4 | PostgreSQL | 📝 In Progress |
| 4 | Redis | 📝 In Progress |
| 4 | MongoDB | 📝 In Progress |
| 4 | DB Foundations | 🔲 Planned |
| 5 | Kafka | 📝 In Progress |
| 5 | RabbitMQ | 🔲 Planned |
| 6 | Observability | ✅ Published |
| 6 | Auth & Security | ✅ Published |
