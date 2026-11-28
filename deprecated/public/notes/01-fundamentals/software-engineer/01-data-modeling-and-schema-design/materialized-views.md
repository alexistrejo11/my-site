# Materialized Views

> Persisted query results refreshed on a schedule or on change.

## What it is

- Precompute expensive aggregations for fast reads.
- Refresh strategies: on commit, periodic, or incremental.
- Related to [[Denormalization]] and [[Caching]].

## Why it matters

Understanding **Materialized Views** helps you reason about trade-offs in production data systems — when to apply it, what breaks at scale, and how it connects to neighboring ideas in this section.

## In practice

- Map the concept to tools you use (PostgreSQL, Kafka, Redis, etc.).
- Look for metrics or symptoms that indicate misuse or missing optimization.
- Cross-read the section index: [[00_MOC]].

## Related notes

- [[Normalization]]
- [[Denormalization]]
- [[Schema_Evolution]]
- [[Schema_Registry]]
- [[00_MOC]] — Data Modeling & Schema Design
- [[00_Software_Engineer_MOC]] — full glossary roadmap
