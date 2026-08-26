# Clustering

> Physically ordering or grouping related rows on disk or nodes.

## What it is

- Clustered index defines row storage order (SQL Server, MySQL InnoDB PK).
- Improves range scans on cluster key.
- Distinct from **database cluster** (multiple servers).

## Why it matters

Understanding **Clustering** helps you reason about trade-offs in production data systems — when to apply it, what breaks at scale, and how it connects to neighboring ideas in this section.

## In practice

- Map the concept to tools you use (PostgreSQL, Kafka, Redis, etc.).
- Look for metrics or symptoms that indicate misuse or missing optimization.
- Cross-read the section index: [[00_MOC]].

## Related notes

- [[Hash_Partitioning]]
- [[Range_Partitioning]]
- [[Time_Series_Partitioning]]
- [[Consistent_Hashing]]
- [[00_MOC]] — Partitioning, Sharding & Data Distribution
- [[00_Software_Engineer_MOC]] — full glossary roadmap
