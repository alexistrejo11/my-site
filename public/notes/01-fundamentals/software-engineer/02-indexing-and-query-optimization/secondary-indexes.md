# Secondary Indexes

> Indexes on non-primary-key columns for alternate lookup paths.

## What it is

- Each secondary index points to primary key or row location.
- Updates must maintain all indexes on a row change.
- Covering indexes avoid table lookups — see [[Covering Index]].

## Why it matters

Understanding **Secondary Indexes** helps you reason about trade-offs in production data systems — when to apply it, what breaks at scale, and how it connects to neighboring ideas in this section.

## In practice

- Map the concept to tools you use (PostgreSQL, Kafka, Redis, etc.).
- Look for metrics or symptoms that indicate misuse or missing optimization.
- Cross-read the section index: [[00_MOC]].

## Related notes

- [[Indexing]]
- [[Composite_Index]]
- [[Covering_Index]]
- [[Bloom_Filter]]
- [[00_MOC]] — Indexing & Query Optimization
- [[00_Software_Engineer_MOC]] — full glossary roadmap
