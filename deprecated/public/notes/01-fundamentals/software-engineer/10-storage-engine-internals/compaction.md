# Compaction

> Merging SSTables or reclaiming space in LSM and append-only stores.

## What it is

- Reduces read amplification in [[LSM Tree]].
- Can cause temporary I/O spikes — schedule off-peak.
- Tombstones removed during merge.

## Why it matters

Understanding **Compaction** helps you reason about trade-offs in production data systems — when to apply it, what breaks at scale, and how it connects to neighboring ideas in this section.

## In practice

- Map the concept to tools you use (PostgreSQL, Kafka, Redis, etc.).
- Look for metrics or symptoms that indicate misuse or missing optimization.
- Cross-read the section index: [[00_MOC]].

## Related notes

- [[Write_Ahead_Logging]]
- [[Checkpointing]]
- [[Row_Based_Storage]]
- [[Columnar_Storage]]
- [[00_MOC]] — Storage Engine Internals
- [[00_Software_Engineer_MOC]] — full glossary roadmap
