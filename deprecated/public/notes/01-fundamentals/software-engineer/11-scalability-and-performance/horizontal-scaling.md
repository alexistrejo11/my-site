# Horizontal Scaling

> Add more machines/nodes to handle load — scale out.

## What it is

- Requires shared-nothing or sharded architecture.
- Cheaper long-term at web scale; ops complexity rises.
- See [[Partitioning]] patterns in section 03.

## Why it matters

Understanding **Horizontal Scaling** helps you reason about trade-offs in production data systems — when to apply it, what breaks at scale, and how it connects to neighboring ideas in this section.

## In practice

- Map the concept to tools you use (PostgreSQL, Kafka, Redis, etc.).
- Look for metrics or symptoms that indicate misuse or missing optimization.
- Cross-read the section index: [[00_MOC]].

## Related notes

- [[Vertical_Scaling]]
- [[Load_Balancing]]
- [[Connection_Pooling]]
- [[Caching]]
- [[00_MOC]] — Scalability & Performance
- [[00_Software_Engineer_MOC]] — full glossary roadmap
