# Range Partitioning

> Split data by contiguous key ranges (dates, IDs).

## What it is

- Efficient for time-series and archival (drop old partitions).
- Risk of [[Hot Partition]] if latest range gets all writes.
- Pair with monitoring for [[Data Skew]].

## Why it matters

Understanding **Range Partitioning** helps you reason about trade-offs in production data systems — when to apply it, what breaks at scale, and how it connects to neighboring ideas in this section.

## In practice

- Map the concept to tools you use (PostgreSQL, Kafka, Redis, etc.).
- Look for metrics or symptoms that indicate misuse or missing optimization.
- Cross-read the section index: [[00_MOC]].

## Related notes

- [[Clustering]]
- [[Hash_Partitioning]]
- [[Time_Series_Partitioning]]
- [[Consistent_Hashing]]
- [[00_MOC]] — Partitioning, Sharding & Data Distribution
- [[00_Software_Engineer_MOC]] — full glossary roadmap
