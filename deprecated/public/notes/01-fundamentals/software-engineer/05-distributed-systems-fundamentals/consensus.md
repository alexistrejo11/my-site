# Consensus

> Agreement among nodes on a single value or log order despite failures.

## What it is

- Algorithms: Raft, Paxos, Zab (ZooKeeper).
- Required for leader election and replicated state machines.
- Cannot tolerate f failures with < 2f+1 nodes in sync replication.

## Why it matters

Understanding **Consensus** helps you reason about trade-offs in production data systems — when to apply it, what breaks at scale, and how it connects to neighboring ideas in this section.

## In practice

- Map the concept to tools you use (PostgreSQL, Kafka, Redis, etc.).
- Look for metrics or symptoms that indicate misuse or missing optimization.
- Cross-read the section index: [[00_MOC]].

## Related notes

- [[Quorum]]
- [[CAP_Theorem]]
- [[BASE]]
- [[Split_Brain]]
- [[00_MOC]] — Distributed Systems Fundamentals
- [[00_Software_Engineer_MOC]] — full glossary roadmap
