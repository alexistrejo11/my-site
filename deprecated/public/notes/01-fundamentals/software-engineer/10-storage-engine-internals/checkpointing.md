# Checkpointing

> Flushing dirty pages to disk so recovery replays less WAL.

## What it is

- Trade-off: frequent checkpoints vs recovery time.
- Background writer processes in PostgreSQL, InnoDB.
- Impacts burst I/O — tune for SSD vs HDD.

## Why it matters

Understanding **Checkpointing** helps you reason about trade-offs in production data systems — when to apply it, what breaks at scale, and how it connects to neighboring ideas in this section.

## In practice

- Map the concept to tools you use (PostgreSQL, Kafka, Redis, etc.).
- Look for metrics or symptoms that indicate misuse or missing optimization.
- Cross-read the section index: [[00_MOC]].

## Related notes

- [[Write_Ahead_Logging]]
- [[Compaction]]
- [[Row_Based_Storage]]
- [[Columnar_Storage]]
- [[00_MOC]] — Storage Engine Internals
- [[00_Software_Engineer_MOC]] — full glossary roadmap
