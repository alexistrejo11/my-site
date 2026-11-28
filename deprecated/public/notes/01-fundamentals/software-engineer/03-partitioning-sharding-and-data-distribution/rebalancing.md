# Rebalancing

> Moving partitions or hash ranges between nodes to equalize load.

## What it is

- Triggered by added capacity or detected skew.
- Must avoid serving stale routes during migration.
- Often incremental with dual-read/dual-write phases.

## Why it matters

Understanding **Rebalancing** helps you reason about trade-offs in production data systems — when to apply it, what breaks at scale, and how it connects to neighboring ideas in this section.

## In practice

- Map the concept to tools you use (PostgreSQL, Kafka, Redis, etc.).
- Look for metrics or symptoms that indicate misuse or missing optimization.
- Cross-read the section index: [[00_MOC]].

## Related notes

- [[Clustering]]
- [[Hash_Partitioning]]
- [[Range_Partitioning]]
- [[Time_Series_Partitioning]]
- [[00_MOC]] — Partitioning, Sharding & Data Distribution
- [[00_Software_Engineer_MOC]] — full glossary roadmap
