# Split-Brain

> Two partitions both believe they are the leader — risk of divergent writes.

## What it is

- Prevent with quorum, fencing tokens, STONITH.
- Use odd member counts and witness nodes.
- Related to [[Failover]] design.

## Why it matters

Understanding **Split-Brain** helps you reason about trade-offs in production data systems — when to apply it, what breaks at scale, and how it connects to neighboring ideas in this section.

## In practice

- Map the concept to tools you use (PostgreSQL, Kafka, Redis, etc.).
- Look for metrics or symptoms that indicate misuse or missing optimization.
- Cross-read the section index: [[00_MOC]].

## Related notes

- [[Consensus]]
- [[Quorum]]
- [[CAP_Theorem]]
- [[BASE]]
- [[00_MOC]] — Distributed Systems Fundamentals
- [[00_Software_Engineer_MOC]] — full glossary roadmap
