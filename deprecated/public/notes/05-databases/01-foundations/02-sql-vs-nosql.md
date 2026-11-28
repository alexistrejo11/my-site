# SQL vs NoSQL

> There is no universal winner—only fit for your consistency, scale, and query patterns.

## Quick Comparison

| Characteristic | SQL (Relational) | NoSQL |
| -------------- | ---------------- | ----- |
| **Schema** | Fixed, declared upfront | Flexible, often schema-on-read |
| **Scaling** | Vertical (bigger machine) | Horizontal (more nodes) |
| **Relations** | JOINs across normalized tables | Embedding / denormalization in documents |
| **Consistency** | **ACID** (strict transactions) | Often **BASE** (eventual consistency) |

## ACID vs BASE

| | ACID | BASE |
|---|------|------|
| **Stands for** | Atomicity, Consistency, Isolation, Durability | Basically Available, Soft state, Eventual consistency |
| **Typical engines** | PostgreSQL, MySQL | Cassandra, DynamoDB, some MongoDB deployments |
| **Best when** | Financial ledgers, inventory, strong invariants | High write throughput, geo-distribution, tolerance for stale reads |

## Related Notes

- [[04_Interacting_With_Data]] — how you access the database once you pick a model
- [[01_Postgres_Architecture]] — relational deep dive
- [[01_Mongo_Architecture]] — document store deep dive
- [[00_Database_MOC]]
