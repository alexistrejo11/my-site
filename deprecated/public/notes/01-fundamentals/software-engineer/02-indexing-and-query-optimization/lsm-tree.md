# LSM Tree

> Log-Structured Merge tree — write-optimized storage used in Cassandra, RocksDB, LevelDB.

## What it is

- Writes go to memory (memtable) then flush to immutable SSTables.
- [[Compaction]] merges files; reads may check multiple levels.
- Excellent write throughput; read amplification possible.

## Why it matters

Understanding **LSM Tree** helps you reason about trade-offs in production data systems — when to apply it, what breaks at scale, and how it connects to neighboring ideas in this section.

## In practice

- Map the concept to tools you use (PostgreSQL, Kafka, Redis, etc.).
- Look for metrics or symptoms that indicate misuse or missing optimization.
- Cross-read the section index: [[00_MOC]].

## Related notes

- [[Indexing]]
- [[Secondary_Indexes]]
- [[Composite_Index]]
- [[Covering_Index]]
- [[00_MOC]] — Indexing & Query Optimization
- [[00_Software_Engineer_MOC]] — full glossary roadmap
