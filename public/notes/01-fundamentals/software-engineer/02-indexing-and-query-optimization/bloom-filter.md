# Bloom Filter

> Probabilistic structure: quickly tells you a key is **definitely not** present.

## What it is

- No false negatives; possible false positives (then verify).
- Used in [[LSM Tree]] SSTables and distributed joins.
- Space-efficient membership tests.

## Why it matters

Understanding **Bloom Filter** helps you reason about trade-offs in production data systems — when to apply it, what breaks at scale, and how it connects to neighboring ideas in this section.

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
