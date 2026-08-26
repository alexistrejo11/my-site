# Lock Escalation

> Engine upgrades many row locks to table lock to save memory.

## What it is

- Can suddenly block unrelated rows — throughput cliff.
- Batch updates may trigger escalation on SQL Server.
- Tune lock granularity or partition tables.

## Why it matters

Understanding **Lock Escalation** helps you reason about trade-offs in production data systems — when to apply it, what breaks at scale, and how it connects to neighboring ideas in this section.

## In practice

- Map the concept to tools you use (PostgreSQL, Kafka, Redis, etc.).
- Look for metrics or symptoms that indicate misuse or missing optimization.
- Cross-read the section index: [[00_MOC]].

## Related notes

- [[Deadlock]]
- [[Optimistic_Locking]]
- [[Pessimistic_Locking]]
- [[00_MOC]] — Concurrency Control & Locking
- [[00_Software_Engineer_MOC]] — full glossary roadmap
