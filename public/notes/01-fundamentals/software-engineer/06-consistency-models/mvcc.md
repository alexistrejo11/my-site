# MVCC

> Multi-Version Concurrency Control — keep old row versions for concurrent readers.

## What it is

- Readers don't block writers; writers don't block readers.
- Vacuum/ compaction reclaims old versions.
- Transaction ID visibility rules define what each txn sees.

## Why it matters

Understanding **MVCC** helps you reason about trade-offs in production data systems — when to apply it, what breaks at scale, and how it connects to neighboring ideas in this section.

## In practice

- Map the concept to tools you use (PostgreSQL, Kafka, Redis, etc.).
- Look for metrics or symptoms that indicate misuse or missing optimization.
- Cross-read the section index: [[00_MOC]].

## Related notes

- [[ACID]]
- [[Eventual_Consistency]]
- [[Strong_Consistency]]
- [[Snapshot_Isolation]]
- [[00_MOC]] — Consistency Models
- [[00_Software_Engineer_MOC]] — full glossary roadmap
