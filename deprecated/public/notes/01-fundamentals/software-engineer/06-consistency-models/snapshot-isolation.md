# Snapshot Isolation

> Each transaction reads from a consistent snapshot as of transaction start.

## What it is

- Prevents dirty and non-repeatable reads in many cases.
- [[Write Skew]] still possible without additional locks.
- Foundation of [[MVCC]] in PostgreSQL, InnoDB.

## Why it matters

Understanding **Snapshot Isolation** helps you reason about trade-offs in production data systems — when to apply it, what breaks at scale, and how it connects to neighboring ideas in this section.

## In practice

- Map the concept to tools you use (PostgreSQL, Kafka, Redis, etc.).
- Look for metrics or symptoms that indicate misuse or missing optimization.
- Cross-read the section index: [[00_MOC]].

## Related notes

- [[ACID]]
- [[Eventual_Consistency]]
- [[Strong_Consistency]]
- [[MVCC]]
- [[00_MOC]] — Consistency Models
- [[00_Software_Engineer_MOC]] — full glossary roadmap
