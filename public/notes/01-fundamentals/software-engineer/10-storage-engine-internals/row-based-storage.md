# Row-Based Storage

> Store all columns of a row together — OLTP default.

## What it is

- Fast point lookups and small updates.
- Used by PostgreSQL heap, MySQL InnoDB clustered rows.
- Less efficient for analytics scanning few columns.

## Why it matters

Understanding **Row-Based Storage** helps you reason about trade-offs in production data systems — when to apply it, what breaks at scale, and how it connects to neighboring ideas in this section.

## In practice

- Map the concept to tools you use (PostgreSQL, Kafka, Redis, etc.).
- Look for metrics or symptoms that indicate misuse or missing optimization.
- Cross-read the section index: [[00_MOC]].

## Related notes

- [[Write_Ahead_Logging]]
- [[Checkpointing]]
- [[Compaction]]
- [[Columnar_Storage]]
- [[00_MOC]] — Storage Engine Internals
- [[00_Software_Engineer_MOC]] — full glossary roadmap
