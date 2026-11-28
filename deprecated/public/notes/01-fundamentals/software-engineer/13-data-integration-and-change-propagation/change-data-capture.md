# Change Data Capture

> CDC — stream database changes to downstream systems in real time.

## What it is

- Read transaction log ([[Logical Replication]], Debezium).
- Powers search indexes, caches, [[Data Warehouse]] sync.
- Ordering and schema changes need care.

## Why it matters

Understanding **Change Data Capture** helps you reason about trade-offs in production data systems — when to apply it, what breaks at scale, and how it connects to neighboring ideas in this section.

## In practice

- Map the concept to tools you use (PostgreSQL, Kafka, Redis, etc.).
- Look for metrics or symptoms that indicate misuse or missing optimization.
- Cross-read the section index: [[00_MOC]].

## Related notes

- [[Data_Migration]]
- [[Idempotency]]
- [[Exactly_Once_Semantics]]
- [[00_MOC]] — Data Integration & Change Propagation
- [[00_Software_Engineer_MOC]] — full glossary roadmap
