# Eventual Consistency

> Replicas converge over time if no new writes — no immediate global truth.

## What it is

- Typical in DNS, caches, Dynamo-style stores.
- Applications need conflict handling and version vectors.
- Pair with [[Read Replicas]] awareness.

## Why it matters

Understanding **Eventual Consistency** helps you reason about trade-offs in production data systems — when to apply it, what breaks at scale, and how it connects to neighboring ideas in this section.

## In practice

- Map the concept to tools you use (PostgreSQL, Kafka, Redis, etc.).
- Look for metrics or symptoms that indicate misuse or missing optimization.
- Cross-read the section index: [[00_MOC]].

## Related notes

- [[ACID]]
- [[Strong_Consistency]]
- [[Snapshot_Isolation]]
- [[MVCC]]
- [[00_MOC]] — Consistency Models
- [[00_Software_Engineer_MOC]] — full glossary roadmap
