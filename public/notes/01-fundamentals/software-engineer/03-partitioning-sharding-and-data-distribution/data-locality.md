# Data Locality

> Keeping compute close to the data it processes to cut network cost.

## What it is

- Spark/Hadoop **data locality** preferences on HDFS blocks.
- Multi-region: replicate reads near users.
- Violations show up as latency and egress bills.

## Why it matters

Understanding **Data Locality** helps you reason about trade-offs in production data systems — when to apply it, what breaks at scale, and how it connects to neighboring ideas in this section.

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
