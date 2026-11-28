# Caching

> Store frequently accessed data in faster tier (memory, CDN).

## What it is

- Cache-aside, read-through, write-through strategies.
- TTL and invalidation are the hard parts.
- See [[Materialized Views]] for DB-level cache.

## Why it matters

Understanding **Caching** helps you reason about trade-offs in production data systems — when to apply it, what breaks at scale, and how it connects to neighboring ideas in this section.

## In practice

- Map the concept to tools you use (PostgreSQL, Kafka, Redis, etc.).
- Look for metrics or symptoms that indicate misuse or missing optimization.
- Cross-read the section index: [[00_MOC]].

## Related notes

- [[Horizontal_Scaling]]
- [[Vertical_Scaling]]
- [[Load_Balancing]]
- [[Connection_Pooling]]
- [[00_MOC]] — Scalability & Performance
- [[00_Software_Engineer_MOC]] — full glossary roadmap
