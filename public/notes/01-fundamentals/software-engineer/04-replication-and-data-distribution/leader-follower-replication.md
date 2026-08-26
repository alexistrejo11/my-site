# Leader-Follower Replication

> Single leader accepts writes; followers replicate the log.

## What it is

- Also called primary-replica or master-slave.
- Failover promotes a follower — see [[Failover]].
- Simple model; leader is write bottleneck.

## Why it matters

Understanding **Leader-Follower Replication** helps you reason about trade-offs in production data systems — when to apply it, what breaks at scale, and how it connects to neighboring ideas in this section.

## In practice

- Map the concept to tools you use (PostgreSQL, Kafka, Redis, etc.).
- Look for metrics or symptoms that indicate misuse or missing optimization.
- Cross-read the section index: [[00_MOC]].

## Related notes

- [[Read_Replicas]]
- [[Multi_Leader_Replication]]
- [[Logical_Replication]]
- [[Physical_Replication]]
- [[00_MOC]] — Replication & Data Distribution
- [[00_Software_Engineer_MOC]] — full glossary roadmap
