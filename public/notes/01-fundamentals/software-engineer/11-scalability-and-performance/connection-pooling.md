# Connection Pooling

> Reuse DB connections instead of opening per request.

## What it is

- Avoids TCP + auth handshake overhead.
- Size pool to DB max_connections and app threads.
- PgBouncer, HikariCP, RDS Proxy patterns.

## Why it matters

Understanding **Connection Pooling** helps you reason about trade-offs in production data systems — when to apply it, what breaks at scale, and how it connects to neighboring ideas in this section.

## In practice

- Map the concept to tools you use (PostgreSQL, Kafka, Redis, etc.).
- Look for metrics or symptoms that indicate misuse or missing optimization.
- Cross-read the section index: [[00_MOC]].

## Related notes

- [[Horizontal_Scaling]]
- [[Vertical_Scaling]]
- [[Load_Balancing]]
- [[Caching]]
- [[00_MOC]] — Scalability & Performance
- [[00_Software_Engineer_MOC]] — full glossary roadmap
