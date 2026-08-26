# BASE

> Basically Available, Soft state, Eventually consistent — pragmatic alternative to ACID at scale.

## What it is

- Embrace temporary inconsistency with reconciliation.
- Common in large AP caches and NoSQL.
- Application must handle intermediate states.

## Why it matters

Understanding **BASE** helps you reason about trade-offs in production data systems — when to apply it, what breaks at scale, and how it connects to neighboring ideas in this section.

## In practice

- Map the concept to tools you use (PostgreSQL, Kafka, Redis, etc.).
- Look for metrics or symptoms that indicate misuse or missing optimization.
- Cross-read the section index: [[00_MOC]].

## Related notes

- [[Consensus]]
- [[Quorum]]
- [[CAP_Theorem]]
- [[Split_Brain]]
- [[00_MOC]] — Distributed Systems Fundamentals
- [[00_Software_Engineer_MOC]] — full glossary roadmap
