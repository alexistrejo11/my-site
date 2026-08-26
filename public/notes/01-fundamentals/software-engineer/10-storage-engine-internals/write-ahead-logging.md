# Write-Ahead Logging

> WAL — log changes before applying to data pages for crash recovery.

## What it is

- Durability: commit when log is fsync'd.
- Replay log on restart to restore consistent state.
- Also used for [[Physical Replication]] streaming.

## Why it matters

Understanding **Write-Ahead Logging** helps you reason about trade-offs in production data systems — when to apply it, what breaks at scale, and how it connects to neighboring ideas in this section.

## In practice

- Map the concept to tools you use (PostgreSQL, Kafka, Redis, etc.).
- Look for metrics or symptoms that indicate misuse or missing optimization.
- Cross-read the section index: [[00_MOC]].

## Related notes

- [[Checkpointing]]
- [[Compaction]]
- [[Row_Based_Storage]]
- [[Columnar_Storage]]
- [[00_MOC]] — Storage Engine Internals
- [[00_Software_Engineer_MOC]] — full glossary roadmap
