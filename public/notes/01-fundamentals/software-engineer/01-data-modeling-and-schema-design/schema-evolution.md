# Schema Evolution

> Changing database schema over time without breaking running applications.

## What it is

- Prefer **expand → migrate → contract** (additive changes first).
- Version APIs and events alongside schema changes.
- Tools: Flyway, Liquibase, Alembic; in events use [[Schema Registry]].

## Why it matters

Understanding **Schema Evolution** helps you reason about trade-offs in production data systems — when to apply it, what breaks at scale, and how it connects to neighboring ideas in this section.

## In practice

- Map the concept to tools you use (PostgreSQL, Kafka, Redis, etc.).
- Look for metrics or symptoms that indicate misuse or missing optimization.
- Cross-read the section index: [[00_MOC]].

## Related notes

- [[Normalization]]
- [[Denormalization]]
- [[Schema_Registry]]
- [[Materialized_Views]]
- [[00_MOC]] — Data Modeling & Schema Design
- [[00_Software_Engineer_MOC]] — full glossary roadmap
