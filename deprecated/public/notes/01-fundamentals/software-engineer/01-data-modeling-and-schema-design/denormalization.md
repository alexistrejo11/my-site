# Denormalization

> Intentionally duplicating data to speed reads at the cost of write complexity.

## What it is

- Copy columns or embed documents to avoid expensive joins.
- Common in read-heavy analytics, caches, and NoSQL document models.
- Trade-off: faster reads vs harder consistency on updates.

## Why it matters

Understanding **Denormalization** helps you reason about trade-offs in production data systems — when to apply it, what breaks at scale, and how it connects to neighboring ideas in this section.

## In practice

- Map the concept to tools you use (PostgreSQL, Kafka, Redis, etc.).
- Look for metrics or symptoms that indicate misuse or missing optimization.
- Cross-read the section index: [[00_MOC]].

## Related notes

- [[Normalization]]
- [[Schema_Evolution]]
- [[Schema_Registry]]
- [[Materialized_Views]]
- [[00_MOC]] — Data Modeling & Schema Design
- [[00_Software_Engineer_MOC]] — full glossary roadmap
