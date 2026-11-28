# Columnar Storage

> Store each column contiguously — analytics optimized.

## What it is

- Better compression and vectorized scans.
- Examples: Parquet, ClickHouse, BigQuery column files.
- Slow for single-row updates — batch loads instead.

## Why it matters

Understanding **Columnar Storage** helps you reason about trade-offs in production data systems — when to apply it, what breaks at scale, and how it connects to neighboring ideas in this section.

## In practice

- Map the concept to tools you use (PostgreSQL, Kafka, Redis, etc.).
- Look for metrics or symptoms that indicate misuse or missing optimization.
- Cross-read the section index: [[00_MOC]].

## Related notes

- [[Write_Ahead_Logging]]
- [[Checkpointing]]
- [[Compaction]]
- [[Row_Based_Storage]]
- [[00_MOC]] — Storage Engine Internals
- [[00_Software_Engineer_MOC]] — full glossary roadmap
