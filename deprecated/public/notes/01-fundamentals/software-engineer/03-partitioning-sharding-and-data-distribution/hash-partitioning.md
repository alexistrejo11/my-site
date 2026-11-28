# Hash Partitioning

> Assign rows to partitions via hash(partition_key) mod N.

## What it is

- Spreads load evenly when key is high-cardinality.
- Range queries across keys hit **all** partitions.
- Changing N requires [[Rebalancing]] / [[Resharding]].

## Why it matters

Understanding **Hash Partitioning** helps you reason about trade-offs in production data systems — when to apply it, what breaks at scale, and how it connects to neighboring ideas in this section.

## In practice

- Map the concept to tools you use (PostgreSQL, Kafka, Redis, etc.).
- Look for metrics or symptoms that indicate misuse or missing optimization.
- Cross-read the section index: [[00_MOC]].

## Related notes

- [[Clustering]]
- [[Range_Partitioning]]
- [[Time_Series_Partitioning]]
- [[Consistent_Hashing]]
- [[00_MOC]] — Partitioning, Sharding & Data Distribution
- [[00_Software_Engineer_MOC]] — full glossary roadmap
