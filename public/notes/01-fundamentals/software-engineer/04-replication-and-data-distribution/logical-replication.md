# Logical Replication

> Replicate row/change events (INSERT/UPDATE/DELETE) at logical level.

## What it is

- Can replicate subset of tables or transform data.
- Used for CDC, upgrades, cross-version replication.
- Contrast [[Physical Replication]] (byte-level).

## Why it matters

Understanding **Logical Replication** helps you reason about trade-offs in production data systems — when to apply it, what breaks at scale, and how it connects to neighboring ideas in this section.

## In practice

- Map the concept to tools you use (PostgreSQL, Kafka, Redis, etc.).
- Look for metrics or symptoms that indicate misuse or missing optimization.
- Cross-read the section index: [[00_MOC]].

## Related notes

- [[Read_Replicas]]
- [[Leader_Follower_Replication]]
- [[Multi_Leader_Replication]]
- [[Physical_Replication]]
- [[00_MOC]] — Replication & Data Distribution
- [[00_Software_Engineer_MOC]] — full glossary roadmap
