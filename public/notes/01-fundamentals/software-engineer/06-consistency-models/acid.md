# ACID

> Atomicity, Consistency, Isolation, Durability — transactional guarantees in RDBMS.

## What it is

- **Atomicity**: all or nothing. **Durability**: committed survives crash.
- **Isolation** levels define anomaly tolerance — see [[Transaction Anomalies]].
- Gold standard for OLTP; harder across services.

## Why it matters

Understanding **ACID** helps you reason about trade-offs in production data systems — when to apply it, what breaks at scale, and how it connects to neighboring ideas in this section.

## In practice

- Map the concept to tools you use (PostgreSQL, Kafka, Redis, etc.).
- Look for metrics or symptoms that indicate misuse or missing optimization.
- Cross-read the section index: [[00_MOC]].

## Related notes

- [[Eventual_Consistency]]
- [[Strong_Consistency]]
- [[Snapshot_Isolation]]
- [[MVCC]]
- [[00_MOC]] — Consistency Models
- [[00_Software_Engineer_MOC]] — full glossary roadmap
