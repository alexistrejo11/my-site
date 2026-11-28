# Physical Replication

> Copy WAL/storage pages block-by-block to standby.

## What it is

- Standby is byte-identical copy — fast, simple.
- Typically entire database cluster replica.
- PostgreSQL streaming replication is physical.

## Why it matters

Understanding **Physical Replication** helps you reason about trade-offs in production data systems — when to apply it, what breaks at scale, and how it connects to neighboring ideas in this section.

## In practice

- Map the concept to tools you use (PostgreSQL, Kafka, Redis, etc.).
- Look for metrics or symptoms that indicate misuse or missing optimization.
- Cross-read the section index: [[00_MOC]].

## Related notes

- [[Read_Replicas]]
- [[Leader_Follower_Replication]]
- [[Multi_Leader_Replication]]
- [[Logical_Replication]]
- [[00_MOC]] — Replication & Data Distribution
- [[00_Software_Engineer_MOC]] — full glossary roadmap
