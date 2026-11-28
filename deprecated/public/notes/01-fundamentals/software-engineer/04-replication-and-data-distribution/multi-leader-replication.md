# Multi-Leader Replication

> Multiple nodes accept writes — conflicts possible.

## What it is

- Useful for multi-datacenter or offline-first apps.
- Requires conflict resolution (LWW, CRDTs, app merge).
- Harder than single-leader — avoid unless needed.

## Why it matters

Understanding **Multi-Leader Replication** helps you reason about trade-offs in production data systems — when to apply it, what breaks at scale, and how it connects to neighboring ideas in this section.

## In practice

- Map the concept to tools you use (PostgreSQL, Kafka, Redis, etc.).
- Look for metrics or symptoms that indicate misuse or missing optimization.
- Cross-read the section index: [[00_MOC]].

## Related notes

- [[Read_Replicas]]
- [[Leader_Follower_Replication]]
- [[Logical_Replication]]
- [[Physical_Replication]]
- [[00_MOC]] — Replication & Data Distribution
- [[00_Software_Engineer_MOC]] — full glossary roadmap
